import { useState, useEffect } from 'react';
import CreateListing from './components/CreateListing';
import ListingManagement from './components/ListingManagement';
import './App.css';

const API_URL = 'http://localhost:9000/api';

function App() {
    const [listings, setListings] = useState([]);
    const [editingListing, setEditingListing] = useState(null);
    const [message, setMessage] = useState('');

    // Retrieve listings from the database
    const fetchListings = async () => {
        try {
            const response = await fetch(`${API_URL}/listings`);

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setListings(data);
        } catch (error) {
            setMessage(error.message);
        }
    };

    useEffect(() => {
        fetchListings();
    }, []);

    // Create a listing
    const createListing = async (listing) => {
        try {
            const response = await fetch(`${API_URL}/listings`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(listing)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMessage(data.message);
            await fetchListings();

            return true;
        } catch (error) {
            setMessage(error.message);
            return false;
        }
    };

    // Update an existing listing
    const updateListing = async (id, listing) => {
        try {
            const response = await fetch(
                `${API_URL}/listings/${id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(listing)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMessage(data.message);
            setEditingListing(null);

            await fetchListings();

            return true;
        } catch (error) {
            setMessage(error.message);
            return false;
        }
    };

    // Delete a listing
    const deleteListing = async (id) => {
        if (!window.confirm('Delete this listing?')) {
            return;
        }

        try {
            const response = await fetch(
                `${API_URL}/listings/${id}`,
                {
                    method: 'DELETE'
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            if (editingListing?._id === id) {
                setEditingListing(null);
            }

            setMessage(data.message);

            await fetchListings();
        } catch (error) {
            setMessage(error.message);
        }
    };

    // Activate or deactivate a listing
    const toggleListingStatus = async (listing) => {
        const newStatus =
            listing.status === 'Active'
                ? 'Inactive'
                : 'Active';

        await updateListing(listing._id, {
            ...listing,
            status: newStatus
        });
    };

    return (
        <div className="app">
            <header>
                <h1>FootPrint</h1>
                <p>Business Listing Management</p>
            </header>

            {message && (
                <p className="message">{message}</p>
            )}

            <CreateListing
                key={editingListing?._id || 'new'}
                createListing={createListing}
                updateListing={updateListing}
                editingListing={editingListing}
                cancelEdit={() => setEditingListing(null)}
            />

            <ListingManagement
                listings={listings}
                editListing={setEditingListing}
                deleteListing={deleteListing}
                toggleListingStatus={toggleListingStatus}
            />
        </div>
    );
}

export default App;