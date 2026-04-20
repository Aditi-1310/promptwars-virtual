import { useEffect, useState } from 'react';
import { Bell, Info, AlertTriangle } from 'lucide-react';
import type { Alert } from '../types';

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await fetch('/api/alerts');
        setAlerts(await res.json());
      } catch (e) {
        console.error(e);
      }
    };
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 5000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="animate-fade">
      <h1 className="page-title"><Bell className="nav-icon" /> Event Alerts</h1>
      
      {alerts.length === 0 ? (
        <p style={{color:'var(--text-muted)', textAlign:'center', marginTop:'3rem'}}>No active alerts</p>
      ) : (
        <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
          {alerts.map(alert => (
            <div key={alert.id} className="glass-panel" style={{borderLeft: `4px solid var(--${alert.type === 'warning' ? 'warning' : 'accent-neon-blue'})`}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.5rem'}}>
                <div style={{display:'flex', alignItems:'center', gap:'8px', color: alert.type === 'warning' ? 'var(--warning)' : 'var(--accent-neon-blue)'}}>
                  {alert.type === 'warning' ? <AlertTriangle size={18} /> : <Info size={18} />}
                  <span style={{fontWeight:'bold', textTransform:'uppercase', fontSize:'0.85rem'}}>{alert.type}</span>
                </div>
                <span style={{fontSize:'0.8rem', color:'var(--text-muted)'}}>{formatTime(alert.timestamp)}</span>
              </div>
              <p style={{lineHeight:'1.5'}}>{alert.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
