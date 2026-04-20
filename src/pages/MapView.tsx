import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Map as MapIcon, RefreshCw, Coffee, Droplets } from 'lucide-react';
import type { Section, Gate } from '../types';

export default function MapView() {
  const [sections, setSections] = useState<Section[]>([]);
  const [gates, setGates] = useState<Gate[]>([]);
  const [spinning, setSpinning] = useState(false);

  const fetchData = async () => {
    try {
      setSpinning(true);
      const [denRes, gateRes] = await Promise.all([
        fetch('/api/density'),
        fetch('/api/gates')
      ]);
      setSections(await denRes.json());
      setGates(await gateRes.json());
      setTimeout(() => setSpinning(false), 500);
    } catch (e) {
      console.error(e);
      setSpinning(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const getDensityColor = (density: number) => {
    if (density > 80) return 'rgba(255, 42, 95, 0.8)'; // Red
    if (density > 50) return 'rgba(255, 183, 77, 0.8)'; // Yellow
    return 'rgba(0, 230, 118, 0.8)'; // Green
  };

  const getSection = (nameSegment: string) => {
    return sections.find((s) => s.name.includes(nameSegment));
  };

  const getGate = (id: string) => {
    return gates.find((g) => g.id === id);
  };

  const renderSectionNode = (name: string, style: CSSProperties = {}) => {
    const sec = getSection(name);
    if (!sec) return <div style={{...style, background: '#222'}} />;
    return (
      <div className="map-section wankhede-node" style={{...style, backgroundColor: getDensityColor(sec.density)}}>
        <div style={{fontWeight:'bold', fontSize:'0.8rem'}}>{name}</div>
        <div style={{fontSize:'0.65rem', opacity:0.9}}>{sec.density}% Full</div>
      </div>
    );
  };

  const renderGateNode = (id: string, style: CSSProperties = {}) => {
    const g = getGate(id);
    if (!g) return <div style={{...style}} />;
    return (
      <div className="wankhede-gate" style={{...style}}>
        {g.name.split(' (')[0]}
        <div style={{fontSize:'0.55rem', color: g.congestion > 80 ? 'var(--danger)' : 'var(--success)'}}>{g.estimatedWait}m wait</div>
      </div>
    );
  };

  const renderFacility = (Icon: React.ElementType, name: string, style: CSSProperties = {}) => {
    return (
      <div className="wankhede-facility" style={{...style}}>
        <Icon size={16} />
      </div>
    );
  };

  return (
    <div className="animate-fade">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1 className="page-title"><MapIcon className="nav-icon" /> Wankhede Map</h1>
        <RefreshCw onClick={fetchData} className={spinning ? "spin" : ""} style={{cursor:'pointer', color:'var(--text-muted)'}} />
      </div>
      
      <div className="glass-panel" style={{padding: '0.5rem', marginBottom: '1.5rem'}}>
        <div className="wankhede-map">
          {renderGateNode('g-1', { gridArea: 'g1' })}
          {renderFacility(Coffee, "Snacks North", { gridArea: 'f1'})}
          {renderSectionNode('North', { gridArea: 'north' })}
          {renderGateNode('g-2', { gridArea: 'g2' })}
          
          {renderFacility(Droplets, "Restroom N", { gridArea: 'w1'})}
          {renderSectionNode('West', { gridArea: 'west' })}
          <div className="wankhede-pitch" style={{gridArea: 'pitch'}}>Pitch</div>
          {renderSectionNode('East', { gridArea: 'east' })}
          {renderFacility(Coffee, "Mumbai Chaat", { gridArea: 'f2'})}
          
          {renderGateNode('g-4', { gridArea: 'g4' })}
          {renderFacility(Coffee, "Beverages", { gridArea: 'f3'})}
          {renderSectionNode('South', { gridArea: 'south' })}
          {renderGateNode('g-3', { gridArea: 'g3' })}
          {renderFacility(Droplets, "Restroom E", { gridArea: 'w2'})}
          
          {renderFacility(Droplets, "Restroom S", { gridArea: 'w3'})}
          {renderSectionNode('VIP', { gridArea: 'vip' })}
        </div>
        
        <div style={{display:'flex', justifyContent:'space-between', marginTop:'1.5rem', fontSize:'0.75rem', color:'var(--text-muted)', padding:'0 0.5rem'}}>
          <span style={{display:'flex', alignItems:'center', gap:'4px'}}><div style={{width:10,height:10,background:'rgba(0, 230, 118, 0.8)',borderRadius:'50%'}}></div> <span className="hide-mob">Clear</span></span>
          <span style={{display:'flex', alignItems:'center', gap:'4px'}}><div style={{width:10,height:10,background:'rgba(255, 183, 77, 0.8)',borderRadius:'50%'}}></div> <span className="hide-mob">Moderate</span></span>
          <span style={{display:'flex', alignItems:'center', gap:'4px'}}><div style={{width:10,height:10,background:'rgba(255, 42, 95, 0.8)',borderRadius:'50%'}}></div> <span className="hide-mob">Crowded</span></span>
        </div>
      </div>

      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        
        .wankhede-map {
          display: grid;
          grid-template-areas:
            "g1 f1 north north g2 f2"
            "w1 west pitch pitch east w2"
            "w1 west pitch pitch east w2"
            "g4 f3 south south g3 w3"
            ". . vip vip . .";
          gap: 4px;
          height: 320px;
        }
        .wankhede-node {
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          text-shadow: 0 1px 3px rgba(0,0,0,0.8);
          transition: background-color 0.5s ease;
          text-align: center;
        }
        .wankhede-pitch {
          background: #4caf50;
          border-radius: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.7);
          font-weight: bold;
          border: 2px dashed rgba(255,255,255,0.3);
        }
        .wankhede-gate {
          background: rgba(0,0,0,0.5);
          border: 1px solid var(--accent-neon-blue);
          border-radius: 6px;
          color: var(--text-main);
          font-size: 0.70rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }
        .wankhede-facility {
          background: rgba(157, 0, 255, 0.2);
          border: 1px solid rgba(157, 0, 255, 0.5);
          border-radius: 50%;
          color: var(--accent-neon-purple);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        @media (max-width: 400px) {
           .hide-mob { display: none; }
        }
      `}</style>
    </div>
  );
}
