import { useState } from 'react';
import { Navigation, MapPin } from 'lucide-react';
import type { SmartPath } from '../types';

export default function NavigationPage() {
  const [target, setTarget] = useState('South Stand');
  const [path, setPath] = useState<SmartPath | null>(null);
  const [loading, setLoading] = useState(false);

  const calculatePath = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/navigation/${encodeURIComponent(target)}`);
      const data = await res.json();
      setPath(data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div className="animate-fade">
      <h1 className="page-title"><Navigation className="nav-icon" /> Smart Navigation</h1>
      <p style={{color:'var(--text-muted)', marginBottom:'1.5rem'}}>
        Find the fastest and least crowded routes to your destination in Wankhede.
      </p>
      
      <div className="glass-panel" style={{marginBottom: '1.5rem'}}>
        <h3 style={{marginBottom:'1rem'}}>Select Destination</h3>
        <select value={target} onChange={(e) => setTarget(e.target.value)}>
          <optgroup label="Stands">
            <option value="North Stand">North Stand</option>
            <option value="South Stand">South Stand</option>
            <option value="East Stand">East Stand</option>
            <option value="West Stand">West Stand</option>
            <option value="VIP Pavilion">VIP Pavilion</option>
          </optgroup>
          <optgroup label="Food Courts">
            <option value="Wankhede Snacks (North)">Wankhede Snacks (North)</option>
            <option value="Mumbai Chaat (East)">Mumbai Chaat (East)</option>
            <option value="Beverages (West)">Beverages (West)</option>
          </optgroup>
          <optgroup label="Washrooms">
            <option value="Restroom North">Restroom North</option>
            <option value="Restroom South">Restroom South</option>
            <option value="Restroom East">Restroom East</option>
          </optgroup>
        </select>
        
        <button className="btn btn-primary" onClick={calculatePath} disabled={loading} style={{width:'100%'}}>
          {loading ? 'Calculating...' : 'Get Directions'}
        </button>
      </div>

      {path && (
        <div className="glass-panel" style={{borderLeft: '4px solid var(--accent-neon-blue)'}}>
          <h3 style={{marginBottom:'1rem', display:'flex', alignItems:'center', gap:'0.5rem'}}>
            <MapPin size={20} color="var(--accent-neon-blue)" /> Suggested Route
          </h3>
          <div style={{display:'flex', flexDirection:'column', gap:'0.8rem'}}>
            <div style={{fontSize:'1.1rem'}}><span style={{color:'var(--text-muted)'}}>To:</span> <strong style={{color:'var(--accent-neon-purple)'}}>{path.destination}</strong></div>
            <div style={{fontSize:'1.1rem'}}><span style={{color:'var(--text-muted)'}}>Time:</span> <strong>{path.estimatedTime} mins</strong> walking via <span style={{color:'var(--success)'}}>{path.viaGate}</span></div>
            <div style={{padding:'1rem', background:'rgba(0,0,0,0.3)', borderRadius:'8px', border:'1px dashed var(--accent-neon-blue)'}}>
              <p>{path.routeText}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
