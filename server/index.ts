import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3001;

// Simulation state
let systemStats = {
  cpu: 25,
  memory: 40,
  peopleCount: 12,
  activeAlerts: 0,
  camerasOnline: 8,
  detections: 1240
};

const labels = ['Fire', 'Overcrowding', 'Motion', 'Intrusion'];
let alertStats = [12, 5, 45, 8];

const generateData = () => {
  // Simulate system health
  systemStats.cpu = Math.max(10, Math.min(95, systemStats.cpu + (Math.random() * 10 - 5)));
  systemStats.memory = Math.max(20, Math.min(90, systemStats.memory + (Math.random() * 6 - 3)));
  
  // Simulate people detection
  systemStats.peopleCount = Math.max(0, Math.min(50, Math.round(systemStats.peopleCount + (Math.random() * 4 - 2))));
  systemStats.detections += Math.floor(Math.random() * 5);

  // Random Fire Alert (very rare)
  const fireAlert = Math.random() > 0.98;
  const overcrowding = systemStats.peopleCount > 40;

  const alerts = [];
  if (fireAlert) {
    alerts.push({
      id: Date.now() + Math.random(),
      type: 'FIRE',
      priority: 'CRITICAL',
      message: 'Fire detected in Zone B!',
      timestamp: new Date().toLocaleTimeString()
    });
    alertStats[0]++;
  }
  
  if (overcrowding) {
    alerts.push({
      id: Date.now() + Math.random(),
      type: 'OVERCROWDING',
      priority: 'HIGH',
      message: 'Zone A is reaching capacity!',
      timestamp: new Date().toLocaleTimeString()
    });
    alertStats[1]++;
  }

  return {
    systemStats,
    alerts,
    alertStats: labels.map((label, index) => ({ name: label, value: alertStats[index] })),
    timestamp: new Date().toISOString()
  };
};

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Send initial data
  socket.emit('data-update', generateData());

  const interval = setInterval(() => {
    socket.emit('data-update', generateData());
  }, 3000);

  socket.on('toggle-simulation', (enabled: boolean) => {
    console.log('Simulation toggled:', enabled);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
    clearInterval(interval);
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
