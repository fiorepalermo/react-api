import { useState } from 'react';
import { fetchData } from '../services/api';

export default function RandomUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getUser = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchData('https://randomuser.me/api/');
      setUser(data.results[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Random User</h1>
      <button onClick={getUser} disabled={loading}>
        {loading ? 'Loading...' : 'Get User'}
      </button>
      {user && (
        <div>
          <img src={user.picture.large} alt="User" />
          <p>Name: {user.name.first} {user.name.last}</p>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
        </div>
      )}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </div>
  );
}
