import { useState, useEffect } from 'react';
import './Dashboard.css';

function Dashboard({ user }) {
  const [favourites, setFavourites] = useState([]);
  const [propertyId, setPropertyId] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Fetch favourites on mount
  useEffect(() => {
    fetchFavourites();
  }, []);

  const fetchFavourites = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/favourites', {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setFavourites(data.propertyIds);
      }
    } catch (error) {
      console.error('Failed to fetch favourites:', error);
    } finally {
      setLoading(false);
    }
  };

  const addFavourite = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!propertyId.trim()) {
      setMessage({ type: 'error', text: 'Please enter a property ID.' });
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/favourites', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ propertyId: propertyId.trim() }),
      });

      const data = await response.json();

      if (response.ok) {
        setFavourites((prev) => [...prev, propertyId.trim()]);
        setPropertyId('');
        setMessage({ type: 'success', text: data.message });
      } else {
        setMessage({ type: 'error', text: data.error });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add favourite.' });
    }
  };

  const removeFavourite = async (propertyId) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/favourites/${propertyId}`,
        {
          method: 'DELETE',
          credentials: 'include',
        }
      );

      const data = await response.json();

      if (response.ok) {
        setFavourites((prev) => prev.filter((id) => id !== propertyId));
        setMessage({ type: 'success', text: data.message });
      } else {
        setMessage({ type: 'error', text: data.error });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to remove favourite.' });
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1 className="dashboard-title">My Favourites</h1>
        <p className="dashboard-subtitle">
          Welcome, <strong>{user.name}</strong> ({user.email})
        </p>

        {/* Message Display */}
        {message.text && (
          <div className={`message ${message.type}`}>{message.text}</div>
        )}

        {/* Add Favourite Form */}
        <form onSubmit={addFavourite} className="add-form">
          <div className="form-row">
            <input
              type="text"
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
              placeholder="Enter property ID (e.g., prop_123)"
              className="input-field"
            />
            <button type="submit" className="add-button">
              Add to Favourites
            </button>
          </div>
        </form>

        {/* Favourites List */}
        <div className="favourites-section">
          <h2 className="section-title">
            Your Favourites ({favourites.length})
          </h2>

          {loading ? (
            <p className="loading">Loading favourites...</p>
          ) : favourites.length === 0 ? (
            <p className="empty-state">
              No favourites yet. Add a property ID above to get started!
            </p>
          ) : (
            <ul className="favourites-list">
              {favourites.map((id) => (
                <li key={id} className="favourite-item">
                  <span className="property-id">{id}</span>
                  <button
                    onClick={() => removeFavourite(id)}
                    className="remove-button"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
