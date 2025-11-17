import { useState, useEffect } from 'react'
import './App.css'

// Use /api when running in Docker (nginx proxy), otherwise use full URL for local dev
const API_URL = import.meta.env.VITE_API_URL || (window.location.hostname === 'localhost' ? 'http://localhost:5000/api' : '/api')

function App() {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    condition: '',
    travelDate: ''
  })
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    try {
      const response = await fetch(`${API_URL}/patients`)
      const data = await response.json()
      setPatients(data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching patients:', error)
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const url = editingId 
        ? `${API_URL}/patients/${editingId}`
        : `${API_URL}/patients`
      const method = editingId ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        fetchPatients()
        setFormData({ name: '', age: '', condition: '', travelDate: '' })
        setEditingId(null)
      }
    } catch (error) {
      console.error('Error saving patient:', error)
    }
  }

  const handleEdit = (patient) => {
    setFormData({
      name: patient.name || '',
      age: patient.age || '',
      condition: patient.condition || '',
      travelDate: patient.travelDate || ''
    })
    setEditingId(patient.id)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      try {
        const response = await fetch(`${API_URL}/patients/${id}`, {
          method: 'DELETE',
        })
        if (response.ok) {
          fetchPatients()
        }
      } catch (error) {
        console.error('Error deleting patient:', error)
      }
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Travel Management System</h1>
        <p>Patient Data Management</p>
      </header>

      <div className="container">
        <div className="form-section">
          <h2>{editingId ? 'Edit Patient' : 'Add New Patient'}</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Patient Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Age"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Medical Condition"
              value={formData.condition}
              onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
              required
            />
            <input
              type="date"
              placeholder="Travel Date"
              value={formData.travelDate}
              onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
              required
            />
            <button type="submit">{editingId ? 'Update' : 'Add'} Patient</button>
            {editingId && (
              <button type="button" onClick={() => {
                setFormData({ name: '', age: '', condition: '', travelDate: '' })
                setEditingId(null)
              }}>
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="patients-section">
          <h2>Patients List ({patients.length})</h2>
          {loading ? (
            <p>Loading...</p>
          ) : patients.length === 0 ? (
            <p>No patients found. Add a new patient to get started.</p>
          ) : (
            <div className="patients-grid">
              {patients.map((patient) => (
                <div key={patient.id} className="patient-card">
                  <h3>{patient.name}</h3>
                  <p><strong>Age:</strong> {patient.age}</p>
                  <p><strong>Condition:</strong> {patient.condition}</p>
                  <p><strong>Travel Date:</strong> {patient.travelDate}</p>
                  <div className="actions">
                    <button onClick={() => handleEdit(patient)}>Edit</button>
                    <button onClick={() => handleDelete(patient.id)} className="delete">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
