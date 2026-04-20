import { useEffect, useState } from 'react';
import { Activity, Clock, Users, Droplets, Coffee } from 'lucide-react';
import type { QueueItem, Section, Alert } from '../types';

export default function Home() {
  const [stats, setStats] = useState({ queueAvg: 0, highestDensity: 0 });
  const [latestAlert, setLatestAlert] = useState<Alert | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [queuesRes, densityRes, alertsRes] = await Promise.all([
          fetch('/api/queues'),
          fetch('/api/density'),
          fetch('/api/alerts')
        ]);
        
        const queues: QueueItem[] = await queuesRes.json();
        const density: Section[] = await densityRes.json();
        const alerts: Alert[] = await alertsRes.json();

        const queueAvg = Math.round(queues.reduce((acc, q) => acc + q.waitTime, 0) / queues.length);
        const highestDensity = Math.max(...density.map((d) => d.density));
        
        setStats({ queueAvg, highestDensity });
        if (alerts.length > 0) setLatestAlert(alerts[0]);
      } catch (e) {
        console.error('Failed to fetch stats', e);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="animate-fade">
      <h1 className="page-title"><Activity className="nav-icon" /> Live Overview</h1>
      
      {latestAlert && (
        <div className="glass-panel" style={{marginBottom: '1.5rem', borderLeft: `4px solid var(--${latestAlert.type === 'warning' ? 'warning' : 'accent-neon-blue'})`}}>
          <h3 style={{marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem'}}>LATEST ALERT</h3>
          <p>{latestAlert.text}</p>
        </div>
      )}

      <div className="stat-grid">
        <div className="glass-panel stat-card">
          <Clock size={20} color="var(--accent-neon-purple)" />
          <div className="stat-value">{stats.queueAvg || '--'} <span style={{fontSize:'1rem', color:'var(--text-muted)'}}>min</span></div>
          <div className="stat-label">Avg Wait Time</div>
        </div>
        <div className="glass-panel stat-card">
          <Users size={20} color="var(--success)" />
          <div className="stat-value">{stats.highestDensity || '--'}%</div>
          <div className="stat-label">Max Density</div>
        </div>
      </div>
      
      <div className="glass-panel">
        <h2 style={{marginBottom: '1rem', fontSize:'1.2rem'}}>Quick Actions</h2>
        <div style={{display:'flex', gap:'1rem', flexDirection:'column'}}>
          <button className="btn btn-primary"><Droplets size={16}/> Find Nearest Restroom</button>
          <button className="btn"><Coffee size={16}/> Order Food to Seat</button>
        </div>
      </div>
    </div>
  );
}
