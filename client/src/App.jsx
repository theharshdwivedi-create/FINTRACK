import { useEffect, useState } from 'react';
import api from './api/axios';

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/health')
      .then((res) => setHealth(res.data.data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="bg-white rounded-xl shadow p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-slate-900">FinTrack</h1>
        <p className="text-slate-500 mb-6">Setup check</p>

        {error && <p className="text-red-600">Cannot reach server: {error}</p>}
        {!health && !error && <p className="text-slate-500">Checking...</p>}
        {health && (
          <ul className="space-y-1 text-slate-700">
            <li>API status: <b>{health.status}</b></li>
            <li>Database: <b>{health.database}</b></li>
            <li>Uptime: <b>{health.uptimeSeconds}s</b></li>
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;