function ListingManagement({
    listings,
    editListing,
    deleteListing,
    toggleListingStatus
}) {
    return (
        <section className="section">
            <h2>Manage Listings</h2>

            {listings.length === 0 ? (
                <p>No listings available.</p>
            ) : (
                <div className="listing-container">
                    {listings.map((listing) => (
                        <div
                            className="listing-card"
                            key={listing._id}
                        >
                            <h3>{listing.name}</h3>

                            <p>{listing.description}</p>

                            <p>
                                <strong>Category: </strong>
                                {listing.category}
                            </p>

                            <p>
                                <strong>Location: </strong>
                                {listing.location}
                            </p>

                            <p>
                                <strong>Status: </strong>

                                <span
                                    className={
                                        listing.status === 'Active'
                                            ? 'active'
                                            : 'inactive'
                                    }
                                >
                                    {listing.status}
                                </span>
                            </p>

                            <div className="listing-buttons">
                                <button
                                    onClick={() =>
                                        editListing(listing)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        toggleListingStatus(listing)
                                    }
                                >
                                    {listing.status === 'Active'
                                        ? 'Deactivate'
                                        : 'Activate'}
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() =>
                                        deleteListing(listing._id)
                                    }
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default ListingManagement;