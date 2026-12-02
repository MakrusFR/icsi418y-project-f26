require('dotenv').config();

const { connectDB, getDB } = require('./config/db');



const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const applicationRoutes = require('./routes/applications');

const app = express();

app.use(cors({origin: 'http://localhost:5173'}));

app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);


app.get('/api/health', (req, res) => {
    res.json({ message: 'Server is running' });
});

const PORT = process.env.PORT || 9000;

async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();