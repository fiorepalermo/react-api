import { useState } from 'react';
import { fetchData } from '../services/api';

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState('EUR');
  const [to, setTo] = useState('USD');
  const [rate, setRate] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const convert = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchData(`https://api.frankfurter.dev/v1/latest?from=${from}&to=${to}`);
      setRate(data.rates[to]);
      setResult(amount * data.rates[to]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Currency Converter</h1>
      <div>
        <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          <option value="EUR">EUR</option>
        </select>
        <span> to </span>
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          <option value="USD">USD</option>
        </select>
      </div>
      <button onClick={convert} disabled={loading}>
        {loading ? 'Loading...' : 'Convert'}
      </button>
      {result !== null && <p>Result: {result.toFixed(2)} {to}</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </div>
  );
}
