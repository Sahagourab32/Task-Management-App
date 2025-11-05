import React, { useEffect, useState } from 'react';
import { api } from '../api';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', dueDate: '', status: 'pending' });
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load tasks');
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, form);
      } else {
        await api.post('/tasks', form);
      }
      setForm({ title: '', description: '', dueDate: '', status: 'pending' });
      setEditingId(null);
      load();
    } catch (err) {
      setError(err?.response?.data?.message || 'Save failed');
    }
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setForm({
      title: task.title,
      description: task.description || '',
      dueDate: task.dueDate ? task.dueDate.substring(0, 10) : '',
      status: task.status,
    });
  };

  const remove = async (id) => {
    await api.delete(`/tasks/${id}`);
    load();
  };

  return (
    <div>
      <div className="card">
        <h2>{editingId ? 'Update Task' : 'Create Task'}</h2>
        <form onSubmit={submit} className="form-grid">
          <input placeholder="Task title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input placeholder="Due date" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <textarea placeholder="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          {error && <div className="error">{error}</div>}
          <div className="row">
            <button type="submit">{editingId ? 'Update' : 'Add'} Task</button>
            {editingId && <button type="button" className="secondary" onClick={() => { setEditingId(null); setForm({ title: '', description: '', dueDate: '', status: 'pending' }); }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="grid">
        {tasks.map((t) => (
          <div className="card" key={t.id}>
            <div className="task-head">
              <div className={`badge ${t.status}`}>{t.status.replace('_', ' ')}</div>
              <div className="muted">{t.dueDate ? new Date(t.dueDate).toLocaleDateString() : 'No due date'}</div>
            </div>
            <h3>{t.title}</h3>
            {t.description && <p>{t.description}</p>}
            <div className="row">
              <button className="secondary" onClick={() => startEdit(t)}>Edit</button>
              <button className="danger" onClick={() => remove(t.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


