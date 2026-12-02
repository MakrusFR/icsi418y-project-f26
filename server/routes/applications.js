const express = require('express');
const router = express.Router();

const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');
const authenticate = require('../middleware/authenticate');

// Route for submitting an application
router.post('/', authenticate, async (req, res) => {
    try {
        const db = getDB();
        const applications = db.collection("applications");
        const jobs = db.collection("jobs");

        const { jobId } = req.body;

        const studentId = new ObjectId(req.user.userId);

        // Validate the user role
        if(req.user.role !== "student") {
            return res.status(403).json({
                message: "Only a student can apply for jobs"
            });
        }

        // Validate the job ID
        if (!ObjectId.isValid(jobId)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }
        
        // Find the job in the database and validate it
        const job = await jobs.findOne({
            _id: new ObjectId(jobId)
        });
        if(!job) {
            return res.status(400).json({
                message: "Job not found"
            });
        }

        const existing = await applications.findOne({
            studentId,
            jobId: new ObjectId(jobId)
        });

        if(existing) {
            return res.status(409).json({
                message: "An application for this position already exists"
            });
        }

        const result = await applications.insertOne({
            studentId,
            jobId: new ObjectId(jobId),
            appliedAt: new Date(),
            status: "Pending review"
        });


        // Application insertion goes here

        return res.status(200).json({
            message: "Application submitted successfully",
            applicationId: result.insertedId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }

});

// Route for viewing submitted applications
router.get('/', authenticate, async (req, res) => {
    try{
        const db = getDB();
        const applications = db.collection('applications');

        if(req.user.role !== "student") {
            return res.status(403).json({
                message: "Only students can view their applications"
            });
        }

        const studentId = new ObjectId(req.user.userId);

        const results = await applications.aggregate([
            {
                $match: {
                    studentId: studentId
                }
            },
            {
                $lookup: {
                    from: "jobs",
                    localField: "jobId",
                    foreignField: "_id",
                    as: "job"
                }
            },
            {
                $unwind: {
                    path: "$job",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $sort: {
                    appliedAt: -1
                }
            }
        ]).toArray();

        return res.status(200).json({
            applications: results
        });

    } catch(error) {
        console.error("Get applications error");
        return res.status(500).json({
            message: "Server error"
        });
    }
});

// Route for withdrawing an application
router.patch('/:id/withdraw', authenticate, async (req, res) => {
    try {
        const db = getDB();
        const applications = db.collection("applications");

        // Validate the role of the user that the request is coming from
        if(req.user.role !== "student") {
            return res.status(403).json({
                message: "Only students can withdraw an application"
            });
        }


        // Validate application ID
        const applicationId = req.params.id;

        if(!ObjectId.isValid(applicationId)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        const studentId = new ObjectId(req.user.userId);
        const appId = new ObjectId(applicationId);

        // Locate corresponding application
        const applciation = await applications.findOne({
            _id: appId,
            studentId: studentId
        });

        if(!applications) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        await applications.updateOne(
            {
                _id: appId,
                studentId: studentId,
                status: "Pending review"
            },
            {
                $set: {
                    status: "Withdrawn",
                    withdrawnAt: new Date()
                }
            }
        );

        return res.status(200).json({
            message: "Application successfully withdrawn",
            applicationId: applicationId,
            status: "Withdrawn"
        });

    } catch(error) {
        console.error("Withdrawn application error: ", error);
        return res.status(500).json({
            message: "Server error"
        });
    }
});
module.exports = router;