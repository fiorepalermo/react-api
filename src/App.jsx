import { useState } from 'react';
import IpFetcher from './01-ip-fetcher/Index';
import YesNo from './02-yes-no/Index';
import DogImage from './03-dog-image/Index';
import RandomUser from './04-random-user/Index';
import PostsList from './05-posts-list/Index';
import CurrencyConverter from './06-currency-converter/Index';
import BitcoinPrice from './07-bitcoin-price/Index';

const exercises = [
  { id: 'ip', name: 'IP Fetcher', component: <IpFetcher /> },
  { id: 'yesno', name: 'Yes or No', component: <YesNo /> },
  { id: 'dog', name: 'Dog Image', component: <DogImage /> },
  { id: 'user', name: 'Random User', component: <RandomUser /> },
  { id: 'posts', name: 'Posts List', component: <PostsList /> },
  { id: 'currency', name: 'Currency Converter', component: <CurrencyConverter /> },
  { id: 'bitcoin', name: 'Bitcoin Price', component: <BitcoinPrice /> },
];

export default function App() {
  const [current, setCurrent] = useState(null);

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>React API Exercises</h1>
      {!current ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
          {exercises.map(ex => (
            <button key={ex.id} onClick={() => setCurrent(ex.id)} style={{ padding: '20px', fontSize: '16px' }}>
              {ex.name}
            </button>
          ))}
        </div>
      ) : (
        <div>
          <button onClick={() => setCurrent(null)} style={{ marginBottom: '20px', padding: '10px 20px' }}>
            Back to Menu
          </button>
          {exercises.find(e => e.id === current)?.component}
        </div>
      )}
    </div>
  );
}
