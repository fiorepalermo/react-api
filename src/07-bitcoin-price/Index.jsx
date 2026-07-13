import { useState } from 'react';
import { fetchData } from '../services/api';

export default function BitcoinPrice() {
  const [amount, setAmount] = useState(1);
  const [currency, setCurrency] = useState('usd');
  const [price, setPrice] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getPrice = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchData('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,eur');
      setPrice(data.bitcoin[currency]);
      setResult(amount * data.bitcoin[currency]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Bitcoin Price</h1>
      <div>
        <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
        </select>
      </div>
      <button onClick={getPrice} disabled={loading}>
        {loading ? 'Loading...' : 'Get Price'}
      </button>
      {price && <p>1 BTC = {price} {currency.toUpperCase()}</p>}
      {result !== null && <p>Value: {result.toFixed(2)} {currency.toUpperCase()}</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </div>
  );
}
