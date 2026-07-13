import { useState } from 'react';
import { fetchData } from '../services/api';

export default function DogImage() {
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getDog = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchData('https://dog.ceo/api/breeds/image/random');
      setImage(data.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Random Dog Image</h1>
      <button onClick={getDog} disabled={loading}>
        {loading ? 'Loading...' : 'Get Dog'}
      </button>
      {image && <img src={image} alt="Random dog" />}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </div>
  );
}
