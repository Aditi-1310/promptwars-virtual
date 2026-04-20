import { useEffect, useState } from 'react';
import { DoorOpen, ArrowRightCircle } from 'lucide-react';
import type { Gate } from '../types';

export default function GatesPage() {
  const [gates, setGates] = useState<Gate[]>([]);

  useEffect(() => {
    const fetchGates = async () => {
      try {
        const res = await fetch('/api/gates');
        const data = await res.json();
        setGates(data);
      } catch (e) {
        console.error(e);
      }
    };
    fetchGates();
    const interval = setInterval(fetchGates, 5000);
    return () => clearInterval(interval);
  }, []);

  const sortedGates = [...gates].sort((a, b) => a.estimatedWait - b.estimatedWait);
  const bestGate = sortedGates[0];

  return (
    <div className="animate-fade">
      <h1 className="page-title"><DoorOpen className="nav-icon" /> Gate Management</h1>
      
      {bestGate && (
        <div className="glass-panel" style={{marginBottom: '1.5rem', borderLeft: '4px solid var(--success)'}}>
          <h3 style={{marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem'}}>BEST ENTRY GATE SUGGESTION</h3>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <span style={{fontSize:'1.2rem', fontWeight:'bold', color:'var(--success)'}}>{bestGate.name}</span>
            <span style={{display:'flex', alignItems:'center', gap:'0.5rem', fontWeight:'bold'}}>
              {bestGate.estimatedWait}m <ArrowRightCircle size={18} />
            </span>
          </div>
        </div>
      )}

      <h3 style={{marginBottom:'1rem'}}>All Gates Status ({gates.length} total)</h3>
      <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
        {sortedGates.map(gate => (
          <div key={gate.id} className="glass-panel" style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'1rem'}}>
            <div>
              <div style={{fontWeight:'bold'}}>{gate.name}</div>
              <div style={{fontSize:'0.85rem', color:'var(--text-muted)'}}>Status: {gate.status.toUpperCase()}</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{
                fontSize:'1.2rem', 
                fontWeight:'bold', 
                color: gate.congestion > 80 ? 'var(--danger)' : gate.congestion > 50 ? 'var(--warning)' : 'var(--success)'
              }}>
                {gate.congestion}% Full
              </div>
              <div style={{fontSize:'0.8rem', color:'var(--text-muted)'}}>{gate.estimatedWait} min wait</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
