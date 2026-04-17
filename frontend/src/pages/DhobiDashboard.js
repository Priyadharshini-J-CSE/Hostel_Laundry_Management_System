import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDhobiLaundryRequests, updateLaundryStatus, getDhobiLostItems, respondToLostItem } from '../services/mockApi';

function DhobiDashboard() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [lostItems, setLostItems] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [requestsRes, itemsRes] = await Promise.all([
      getDhobiLaundryRequests(),
      getDhobiLostItems()
    ]);
    setRequests(requestsRes.data);
    setLostItems(itemsRes.data);
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await updateLaundryStatus(id, { status });
      loadData();
      alert(`Status updated to ${status}`);
    } catch (error) {
      alert('Update failed');
    }
  };

  const handleRespondToLostItem = async (id, status, response) => {
    try {
      await respondToLostItem(id, { status, response });
      loadData();
      alert('Response submitted');
    } catch (error) {
      alert('Response failed');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Dhobi Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>
      
      <section style={{ marginBottom: '40px' }}>
        <h2>Laundry Requests</h2>
        {requests.length === 0 ? (
          <p style={{ color: '#666', fontStyle: 'italic' }}>No requests available</p>
        ) : (
          requests.map((req) => (
            <div key={req._id} style={{ border: '2px solid #ddd', padding: '20px', marginBottom: '20px', borderRadius: '8px', background: 'white' }}>
              <div style={{ marginBottom: '15px' }}>
                <p><strong>Student:</strong> {req.studentName}</p>
                <p><strong>Description:</strong> {req.description}</p>
                <p><strong>Status:</strong> <span style={{ color: req.status === 'PENDING' ? 'orange' : req.status === 'ACCEPTED' ? 'green' : 'blue', fontWeight: 'bold' }}>{req.status}</span></p>
                {req.currentStage && <p><strong>Current Stage:</strong> {req.currentStage}</p>}
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {req.status === 'PENDING' && (
                  <>
                    <button onClick={() => handleUpdateStatus(req._id, 'ACCEPTED')} style={{ padding: '8px 16px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                      Accept
                    </button>
                    <button onClick={() => handleUpdateStatus(req._id, 'REJECTED')} style={{ padding: '8px 16px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                      Reject
                    </button>
                  </>
                )}
                {req.status === 'ACCEPTED' && (
                  <>
                    <button onClick={() => handleUpdateStatus(req._id, 'COLLECTED')} style={{ padding: '8px 16px', background: '#17a2b8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                      Collected
                    </button>
                  </>
                )}
                {req.status === 'COLLECTED' && (
                  <button onClick={() => handleUpdateStatus(req._id, 'WASHING')} style={{ padding: '8px 16px', background: '#17a2b8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Washing
                  </button>
                )}
                {req.status === 'WASHING' && (
                  <button onClick={() => handleUpdateStatus(req._id, 'IRONING')} style={{ padding: '8px 16px', background: '#17a2b8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Ironing
                  </button>
                )}
                {req.status === 'IRONING' && (
                  <button onClick={() => handleUpdateStatus(req._id, 'READY_TO_PICK')} style={{ padding: '8px 16px', background: '#ffc107', color: 'black', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Ready to Pick
                  </button>
                )}
                {req.status === 'READY_TO_PICK' && (
                  <button onClick={() => handleUpdateStatus(req._id, 'DELIVERED')} style={{ padding: '8px 16px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Delivered
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </section>

      <section>
        <h2>Lost Items Reports</h2>
        {lostItems.length === 0 ? (
          <p style={{ color: '#666', fontStyle: 'italic' }}>No lost items reported</p>
        ) : (
          lostItems.map((item) => (
            <div key={item._id} style={{ border: '2px solid #ddd', padding: '20px', marginBottom: '20px', borderRadius: '8px', background: 'white' }}>
              <p><strong>Reported by:</strong> {item.reportedBy?.username}</p>
              <p><strong>Description:</strong> {item.itemDescription}</p>
              <p><strong>Type:</strong> {item.type}</p>
              <p><strong>Status:</strong> <span style={{ color: item.status === 'REPORTED' ? 'orange' : item.status === 'FOUND' ? 'green' : 'red', fontWeight: 'bold' }}>{item.status}</span></p>
              {item.response && <p><strong>Response:</strong> {item.response}</p>}
              {item.status === 'REPORTED' && (
                <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                  <button onClick={() => handleRespondToLostItem(item._id, 'FOUND', 'Item has been found and kept safely')} style={{ padding: '8px 16px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Mark as Found
                  </button>
                  <button onClick={() => handleRespondToLostItem(item._id, 'NOT_FOUND', 'Item not found after thorough search')} style={{ padding: '8px 16px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Mark as Not Found
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default DhobiDashboard;
