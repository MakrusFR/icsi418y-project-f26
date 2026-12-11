import { useState } from 'react';

function CreateListing({
    createListing,
    updateListing,
    editingListing,
    cancelEdit
}) {
    const [name, setName] = useState(
        editingListing?.name || ''
    );

    const [description, setDescription] = useState(
        editingListing?.description || ''
    );

    const [category, setCategory] = useState(
        editingListing?.category || ''
    );

    const [location, setLocation] = useState(
        editingListing?.location || ''
    );

    const [status, setStatus] = useState(
        editingListing?.status || 'Inactive'
    );

    const handleSubmit = async (event) => {
        event.preventDefault();

        const listing = {
            name,
            description,
            category,
            location,
            status
        };

        let success;

        if (editingListing) {
            success = await updateListing(
                editingListing._id,
                listing
            );
        } else {
            success = await createListing(listing);
        }

        if (success) {
            setName('');
            setDescription('');
            setCategory('');
            setLocation('');
            setStatus('Inactive');
        }
    };

    return (
        <section className="section">
            <h2>
                {editingListing
                    ? 'Edit Listing'
                    : 'Create Listing'}
            </h2>

            <form onSubmit={handleSubmit}>
                <label>Listing Name</label>

                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <label>Description</label>

                <textarea
                    value={description}
                    onChange={(e) =>
                        setDescription(e.target.value)
                    }
                    required
                />

                <label>Category</label>

                <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />

                <label>Location</label>

                <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                />

                <label>Status</label>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Inactive">Inactive</option>
                    <option value="Active">Active</option>
                </select>

                <button type="submit">
                    {editingListing
                        ? 'Save Changes'
                        : 'Create Listing'}
                </button>

                {editingListing && (
                    <button
                        type="button"
                        onClick={cancelEdit}
                    >
                        Cancel
                    </button>
                )}
            </form>
        </section>
    );
}

export default CreateListing;