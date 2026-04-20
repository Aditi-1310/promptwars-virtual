import { useEffect, useState } from 'react';
import { Settings, Send } from 'lucide-react';
import type { Section, Gate } from '../types';

export default function AdminDashboard() {
  const [sections, setSections] = useState<Section[]>([]);
  const [gates, setGates] = useState<Gate[]>([]);
  const [alertText, setAlertText] = useState('');
  const [alertType, setAlertType] = useState<'info'|'warning'>('info');

  const fetchData = async () => {
    try {
      const [denRes, gateRes] = await Promise.all([
        fetch('/api/density'),
        fetch('/api/gates')
      ]);
      setSections(await denRes.json());
      setGates(await gateRes.json());
    } catch(e) {
      console.error(e);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const sendAlert = async () => {
    if (!alertText.trim()) return;
    try {
      await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: alertText, type: alertType })
      });
      setAlertText('');
      alert("Alert sent globally!");
    } catch (e) {
      console.error(e);
    }
  };

  const updateDensity = async (id: string, newDensity: number) => {
    try {
      await fetch(`/api/density/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ density: newDensity })
      });
      fetchData(); // refresh
    } catch (e) {
      console.error(e);
    }
  };

  const updateGateCongestion = async (id: string, newCongestion: number) => {
    try {
      await fetch(`/api/gates/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ congestion: newCongestion })
      });
      fetchData(); // refresh
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="animate-fade">
      <h1 className="page-title"><Settings className="nav-icon" /> Admin Control</h1>
      
      <div className="glass-panel" style={{marginBottom: '1.5rem'}}>
        <h3 style={{marginBottom:'1rem'}}>Broadcast Alert</h3>
        <textarea 
          placeholder="Type an announcement..." 
          value={alertText}
          onChange={(e) => setAlertText(e.target.value)}
          rows={3}
        />
        <div style={{display:'flex', gap:'1rem', alignItems:'center'}}>
          <select value={alertType} onChange={(e) => setAlertType(e.target.value as 'info'|'warning')}>
            <option value="info">Info</option>
            <option value="warning">Warning / Delay</option>
          </select>
          <button className="btn btn-primary" onClick={sendAlert} style={{flex: 1}}>
            <Send size={16} /> Send Alert
          </button>
        </div>
      </div>

      <div className="glass-panel" style={{marginBottom: '1.5rem'}}>
        <h3 style={{marginBottom:'1rem'}}>Wankhede Stands Density</h3>
        {sections.map(sec => (
          <div key={sec.id} className="list-item" style={{flexDirection: 'column', alignItems: 'flex-start', gap: '0.5rem'}}>
            <div style={{display:'flex', justifyContent:'space-between', width:'100%'}}>
              <span style={{fontWeight:'bold'}}>{sec.name} ({sec.density}%)</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={sec.density}
              onChange={(e) => updateDensity(sec.id, parseInt(e.target.value))}
              style={{accentColor: 'var(--accent-neon-blue)'}}
            />
          </div>
        ))}
      </div>

      <div className="glass-panel">
        <h3 style={{marginBottom:'1rem'}}>Gate Congestion Simulation</h3>
        {gates.map(gate => (
          <div key={gate.id} className="list-item" style={{flexDirection: 'column', alignItems: 'flex-start', gap: '0.5rem'}}>
            <div style={{display:'flex', justifyContent:'space-between', width:'100%'}}>
              <span style={{fontWeight:'bold'}}>{gate.name} ({gate.congestion}%)</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={gate.congestion}
              onChange={(e) => updateGateCongestion(gate.id, parseInt(e.target.value))}
              style={{accentColor: 'var(--success)'}}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
