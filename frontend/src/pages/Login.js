import React from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const handleLogin = (role) => {
    const user = role === 'STUDENT' 
      ? { id: '1', username: 'student1', role: 'STUDENT' }
      : { id: '3', username: 'dhobi1', role: 'DHOBI' };
    
    localStorage.setItem('token', 'mock-token');
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('userId', user.id);
    localStorage.setItem('username', user.username);
    navigate(role === 'STUDENT' ? '/student/dashboard' : '/dhobi/dashboard');
  };

  return (
    <div style={{ maxWidth: '500px', margin: '100px auto', padding: '40px', textAlign: 'center', background: '#f5f5f5', borderRadius: '10px' }}>
      <h1 style={{ marginBottom: '30px', color: '#333' }}>Hostel Laundry Management</h1>
      <h2 style={{ marginBottom: '30px', color: '#666' }}>Select Login Type</h2>
      
      <button 
        onClick={() => handleLogin('STUDENT')}
        style={{ 
          width: '100%', 
          padding: '15px', 
          margin: '10px 0',
          background: '#007bff', 
          color: 'white', 
          border: 'none',
          borderRadius: '5px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        Login as Student
      </button>
      
      <button 
        onClick={() => handleLogin('DHOBI')}
        style={{ 
          width: '100%', 
          padding: '15px', 
          margin: '10px 0',
          background: '#28a745', 
          color: 'white', 
          border: 'none',
          borderRadius: '5px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        Login as Dhobi
      </button>

      <p style={{ marginTop: '30px', color: '#666', fontSize: '14px' }}>
        Demo Mode - No backend required
      </p>
    </div>
  );
}

export default Login;
