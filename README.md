# Travel Management System (TMS)

A full-stack application with React + Vite frontend and Node.js backend, deployed using Docker with volume persistence for patient data.

## Project Structure

```
.
├── frontend/          # React + Vite frontend application
├── backend/           # Node.js Express backend
├── docker-compose.yml # Docker Compose configuration
└── README.md
```

## Features

- **Frontend**: React with Vite for fast development and optimized builds
- **Backend**: Node.js Express API server
- **Data Persistence**: Docker volumes to retain patient data
- **Dockerized**: Both frontend and backend containerized
- **Patient Management**: CRUD operations for patient data

## Prerequisites

- Docker and Docker Compose installed
- Node.js 18+ (for local development)

## Deployment with Docker

### 1. Build and Start Containers

```bash
docker-compose up -d --build
```

This will:
- Build the frontend React app and serve it with Nginx on port 80
- Build the backend Node.js server on port 5000
- Create a Docker volume `patient-data` to persist patient data

### 2. Access the Application

- **Frontend**: http://localhost
- **Backend API**: http://localhost:5001/api (Note: Port 5001 is used externally, but 5000 inside Docker)

### 3. Verify Backend Health

```bash
curl http://localhost:5001/api/health
```

### 4. Stop Containers

```bash
docker-compose down
```

### 5. Stop and Remove Volumes (⚠️ This will delete patient data)

```bash
docker-compose down -v
```

## Data Persistence

Patient data is stored in a Docker volume named `patient-data`. This ensures that:
- Data persists even when containers are stopped
- Data survives container recreation
- Data is stored at `/app/data/patients.json` inside the backend container

To view the volume:
```bash
docker volume inspect cicd-lab_patient-data
```

## Local Development (Without Docker)

### Backend

```bash
cd backend
npm install
npm start
```

Backend will run on http://localhost:5000 (or 5001 if 5000 is in use)

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on http://localhost:5173

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create new patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

## Docker Commands Reference

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose stop

# Remove containers
docker-compose down

# Remove containers and volumes
docker-compose down -v

# Rebuild and restart
docker-compose up -d --build
```

## Environment Variables

### Backend
- `PORT`: Server port (default: 5000)
- `DATA_DIR`: Data directory path (default: /app/data)

### Frontend
- `VITE_API_URL`: Backend API URL (default: http://localhost:5000/api)

## Notes

- Patient data is stored in JSON format in the Docker volume
- The frontend is built and served using Nginx in production
- CORS is enabled on the backend to allow frontend requests
- The application uses a bridge network for container communication

