const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_DIR = process.env.DATA_DIR || '/app/data';
const DATA_FILE = path.join(DATA_DIR, 'patients.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to read patients data
const readPatients = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Helper function to write patients data
const writePatients = (patients) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(patients, null, 2));
};

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'TMS Backend is running' });
});

// Get all patients
app.get('/api/patients', (req, res) => {
  const patients = readPatients();
  res.json(patients);
});

// Get patient by ID
app.get('/api/patients/:id', (req, res) => {
  const patients = readPatients();
  const patient = patients.find(p => p.id === parseInt(req.params.id));
  if (patient) {
    res.json(patient);
  } else {
    res.status(404).json({ error: 'Patient not found' });
  }
});

// Create new patient
app.post('/api/patients', (req, res) => {
  const patients = readPatients();
  const newPatient = {
    id: patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  patients.push(newPatient);
  writePatients(patients);
  res.status(201).json(newPatient);
});

// Update patient
app.put('/api/patients/:id', (req, res) => {
  const patients = readPatients();
  const index = patients.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    patients[index] = { ...patients[index], ...req.body, updatedAt: new Date().toISOString() };
    writePatients(patients);
    res.json(patients[index]);
  } else {
    res.status(404).json({ error: 'Patient not found' });
  }
});

// Delete patient
app.delete('/api/patients/:id', (req, res) => {
  const patients = readPatients();
  const filteredPatients = patients.filter(p => p.id !== parseInt(req.params.id));
  if (filteredPatients.length < patients.length) {
    writePatients(filteredPatients);
    res.json({ message: 'Patient deleted successfully' });
  } else {
    res.status(404).json({ error: 'Patient not found' });
  }
});

app.listen(PORT, () => {
  console.log(`TMS Backend server running on port ${PORT}`);
  console.log(`Data directory: ${DATA_DIR}`);
});

