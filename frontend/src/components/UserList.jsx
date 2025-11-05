import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserList = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await axios.get(process.env.REACT_APP_API_URL);
    setUsers(res.data);
  };

  useEffect(() => { loadUsers(); }, []);

  const handleDelete = async (id) => {
    await axios.delete(`${process.env.REACT_APP_API_URL}/${id}`);
    loadUsers();
  };

  return (
    <div>
      <h2>Users</h2>
      {users.map((u) => (
        <div key={u.id}>
          {u.name} - {u.email} ({u.age}) <button onClick={() => handleDelete(u.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default UserList;
