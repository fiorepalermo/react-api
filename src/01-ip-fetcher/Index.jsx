import { useState } from 'react';
import { fetchData } from '../services/api';

export default function IpFetcher() {
  const [ip, setIp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getIp = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchData('https://api.ipify.org/?format=json');
      setIp(data.ip);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>IP Fetcher</h1>
      <button onClick={getIp} disabled={loading}>
        {loading ? 'Loading...' : 'Get IP'}
      </button>
      {ip && <p>Your IP: {ip}</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </div>
  );
}
