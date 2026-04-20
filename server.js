import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// In-memory simulated data state
let stadiumSections = [
  { id: 'sec-north', name: 'North Stand', density: 85, trend: 'increasing' },
  { id: 'sec-south', name: 'South Stand', density: 40, trend: 'stable' },
  { id: 'sec-east', name: 'East Stand', density: 25, trend: 'decreasing' },
  { id: 'sec-west', name: 'West Stand', density: 95, trend: 'increasing' },
  { id: 'sec-vip', name: 'VIP Pavilion', density: 15, trend: 'stable' }
];

let queues = [
  { id: 'q-food1', name: 'Wankhede Snacks (North)', type: 'food', waitTime: 15 },
  { id: 'q-food2', name: 'Mumbai Chaat (East)', type: 'food', waitTime: 45 },
  { id: 'q-food3', name: 'Beverages (West)', type: 'food', waitTime: 8 },
  { id: 'q-restroom1', name: 'Restroom North', type: 'washroom', waitTime: 12 },
  { id: 'q-restroom2', name: 'Restroom South', type: 'washroom', waitTime: 2 },
  { id: 'q-restroom3', name: 'Restroom East', type: 'washroom', waitTime: 25 }
];

let gates = [
  { id: 'g-1', name: 'Gate 1 (Vinoo Mankad)', congestion: 80, status: 'open', estimatedWait: 25 },
  { id: 'g-2', name: 'Gate 2 (Polly Umrigar)', congestion: 40, status: 'open', estimatedWait: 10 },
  { id: 'g-3', name: 'Gate 3 (Sunil Gavaskar)', congestion: 95, status: 'open', estimatedWait: 45 },
  { id: 'g-4', name: 'Gate 4 (VCA)', congestion: 15, status: 'open', estimatedWait: 3 }
];

let alerts = [
  { id: 1, text: 'Wankhede authorities request using Gate 4 for fastest entry.', type: 'info', timestamp: new Date().toISOString() },
  { id: 2, text: 'Match delayed by 15 minutes due to light rain.', type: 'warning', timestamp: new Date(Date.now() - 3600000).toISOString() }
];

// --- Endpoints ---

app.get('/api/density', (req, res) => res.json(stadiumSections));
app.get('/api/queues', (req, res) => res.json(queues));
app.get('/api/gates', (req, res) => res.json(gates));
app.get('/api/alerts', (req, res) => res.json(alerts));

app.post('/api/density/:id', (req, res) => {
  const { id } = req.params;
  const { density } = req.body;
  const section = stadiumSections.find(s => s.id === id);
  if (section) {
    if (density !== undefined) section.density = density;
    section.trend = Math.random() > 0.5 ? 'increasing' : 'stable';
    res.json({ success: true, section });
  } else {
    res.status(404).json({ error: 'Section not found' });
  }
});

app.post('/api/gates/:id', (req, res) => {
  const { id } = req.params;
  const { congestion, estimatedWait } = req.body;
  const gate = gates.find(g => g.id === id);
  if (gate) {
    if (congestion !== undefined) gate.congestion = congestion;
    if (estimatedWait !== undefined) gate.estimatedWait = estimatedWait;
    res.json({ success: true, gate });
  } else {
    res.status(404).json({ error: 'Gate not found' });
  }
});

app.post('/api/alerts', (req, res) => {
  const { text, type } = req.body;
  const newAlert = {
    id: Date.now(),
    text,
    type: type || 'info',
    timestamp: new Date().toISOString()
  };
  alerts.unshift(newAlert);
  res.json({ success: true, alert: newAlert });
});

app.get('/api/navigation/:target', (req, res) => {
  const { target } = req.params;
  // A pseudo dynamic routing calculation based on current gate congestion
  const bestGate = gates.reduce((prev, curr) => (prev.congestion < curr.congestion ? prev : curr));
  const calcTime = bestGate.estimatedWait + Math.floor(Math.random() * 5) + 2; 

  const path = {
    id: Date.now().toString(),
    destination: target,
    routeText: `Enter via ${bestGate.name}, take Passage B.`,
    estimatedTime: calcTime,
    viaGate: bestGate.name
  };
  res.json(path);
});

// Basic simulation loop to auto-fluctuate data
setInterval(() => {
  stadiumSections.forEach(sec => {
    const shift = Math.floor(Math.random() * 10) - 5; 
    sec.density = Math.max(0, Math.min(100, sec.density + shift));
    sec.trend = shift > 0 ? 'increasing' : (shift < 0 ? 'decreasing' : 'stable');
  });

  queues.forEach(q => {
    const shift = Math.floor(Math.random() * 6) - 3; 
    q.waitTime = Math.max(0, Math.min(60, q.waitTime + shift));
  });

  gates.forEach(g => {
    const shift = Math.floor(Math.random() * 10) - 5;
    g.congestion = Math.max(0, Math.min(100, g.congestion + shift));
    g.estimatedWait = Math.floor(g.congestion * 0.4); // rough ratio
  });
}, 5000); 

app.listen(port, () => {
  console.log(`Backend API running on http://localhost:${port}`);
});
