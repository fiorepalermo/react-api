import { useState, useEffect } from 'react';
import { fetchData } from '../services/api';

export default function PostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchData('https://jsonplaceholder.typicode.com/posts');
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Posts List</h1>
      <button onClick={getPosts} disabled={loading}>
        {loading ? 'Loading...' : 'Get Posts'}
      </button>
      {posts.length > 0 && (
        <ul>
          {posts.map(post => (
            <li key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </div>
  );
}
