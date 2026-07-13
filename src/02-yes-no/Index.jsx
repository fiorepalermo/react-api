import { useState } from 'react';
import { fetchData } from '../services/api';

export default function YesNo() {
  const [answer, setAnswer] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getAnswer = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchData('https://yesno.wtf/api');
      setAnswer(data.answer);
      setImage(data.image);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Yes or No?</h1>
      <button onClick={getAnswer} disabled={loading}>
        {loading ? 'Loading...' : 'Get Answer'}
      </button>
      {answer && <p>Answer: {answer}</p>}
      {image && <img src={image} alt={answer} />}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </div>
  );
}
