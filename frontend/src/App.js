import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', studentId: '', department: '', email: '' });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios.get('http://localhost:5000/api/students')
      .then(res => setStudents(res.data))
      .catch(err => console.log(err));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/students', form)
      .then(() => {
        alert("Student Added!");
        setForm({ name: '', studentId: '', department: '', email: '' });
        fetchStudents();
      })
      .catch(err => alert("Error: " + err.response.data.error));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Smart Campus Management</h1>
      <div style={{ display: 'flex', gap: '50px' }}>
        <div style={{ flex: 1, border: '1px solid #ccc', padding: '20px' }}>
          <h2>Register Student</h2>
          <form onSubmit={handleSubmit}>
            <input style={{ display: 'block', margin: '10px 0' }} placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            <input style={{ display: 'block', margin: '10px 0' }} placeholder="Student ID" value={form.studentId} onChange={e => setForm({...form, studentId: e.target.value})} required />
            <input style={{ display: 'block', margin: '10px 0' }} placeholder="Department" value={form.department} onChange={e => setForm({...form, department: e.target.value})} required />
            <input style={{ display: 'block', margin: '10px 0' }} placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            <button type="submit">Add Student</button>
          </form>
        </div>
        <div style={{ flex: 1 }}>
          <h2>Directory</h2>
          {students.map(s => (
            <div key={s._id} style={{ background: '#f4f4f4', padding: '10px', marginBottom: '10px' }}>
              <strong>{s.name} ({s.studentId})</strong><br/>
              {s.department} | {s.email}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;