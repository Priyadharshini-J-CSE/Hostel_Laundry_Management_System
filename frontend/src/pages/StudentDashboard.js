import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStones, bookStone, getMachines, bookMachine, createLaundryRequest, getLaundryRequests } from '../services/mockApi';

function StudentDashboard() {
  const navigate = useNavigate();
  const [stones, setStones] = useState([]);
  const [machines, setMachines] = useState([]);
  const [requests, setRequests] = useState([]);
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [stonesRes, machinesRes, requestsRes] = await Promise.all([
      getStones(),
      getMachines(),
      getLaundryRequests()
    ]);
    setStones(stonesRes.data);
    setMachines(machinesRes.data);
    setRequests(requestsRes.data);
  };

  const handleBookStone = async (id) => {
    try {
      await bookStone(id);
      loadData();
      alert('Stone booked successfully!');
    } catch (error) {
      alert('Booking failed');
    }
  };

  const handleBookMachine = async (id) => {
    try {
      await bookMachine(id);
      loadData();
      alert('Machine booked successfully!');
    } catch (error) {
      alert('Booking failed');
    }
  };

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    if (!description.trim()) {
      alert('Please enter description');
      return;
    }
    try {
      await createLaundryRequest({ description });
      setDescription('');
      loadData();
      alert('Request created successfully!');
    } catch (error) {
      alert('Request failed');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Student Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>
      
      <section style={{ marginBottom: '40px' }}>
        <h2>Washing Stones</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
          {stones.map((stone) => (
            <div key={stone._id} style={{ border: '2px solid #ddd', padding: '20px', borderRadius: '8px', textAlign: 'center', background: stone.available ? '#f0f8ff' : '#ffe0e0' }}>
              <h3 style={{ margin: '0 0 10px 0' }}>{stone.stoneNumber}</h3>
              <p style={{ margin: '10px 0', fontWeight: 'bold', color: stone.available ? 'green' : 'red' }}>
                {stone.available ? '✓ Available' : '✗ Booked'}
              </p>
              {stone.available && (
                <button onClick={() => handleBookStone(stone._id)} style={{ padding: '8px 16px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                  Book Now
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>Washing Machines</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
          {machines.map((machine) => (
            <div key={machine._id} style={{ border: '2px solid #ddd', padding: '20px', borderRadius: '8px', textAlign: 'center', background: machine.available ? '#f0f8ff' : '#ffe0e0' }}>
              <h3 style={{ margin: '0 0 10px 0' }}>{machine.machineNumber}</h3>
              <p style={{ margin: '10px 0', fontWeight: 'bold', color: machine.available ? 'green' : 'red' }}>
                {machine.available ? '✓ Available' : '✗ Booked'}
              </p>
              {machine.available && (
                <button onClick={() => handleBookMachine(machine._id)} style={{ padding: '8px 16px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                  Book Now
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '40px', background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
        <h2>Request Laundry Service</h2>
        <form onSubmit={handleCreateRequest}>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your laundry needs (e.g., 5 shirts, 3 pants to wash and iron)"
            style={{ width: '100%', padding: '15px', minHeight: '100px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '14px' }}
          />
          <button type="submit" style={{ marginTop: '10px', padding: '12px 30px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }}>
            Submit Request
          </button>
        </form>
      </section>

      <section>
        <h2>My Laundry Requests</h2>
        {requests.length === 0 ? (
          <p style={{ color: '#666', fontStyle: 'italic' }}>No requests yet</p>
        ) : (
          requests.map((req) => (
            <div key={req._id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '15px', borderRadius: '8px', background: 'white' }}>
              <p><strong>Description:</strong> {req.description}</p>
              <p><strong>Status:</strong> <span style={{ color: req.status === 'PENDING' ? 'orange' : req.status === 'ACCEPTED' ? 'green' : 'blue', fontWeight: 'bold' }}>{req.status}</span></p>
              {req.currentStage && <p><strong>Current Stage:</strong> {req.currentStage}</p>}
              <p style={{ fontSize: '12px', color: '#666' }}>{new Date(req.createdAt).toLocaleString()}</p>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default StudentDashboard;
