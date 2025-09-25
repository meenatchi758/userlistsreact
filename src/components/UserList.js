import React, { useEffect, useState } from 'react';
import { Spinner, ListGroup, Alert } from 'react-bootstrap';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load user data.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading-wrapper">
        <Spinner animation="border" role="status" variant="primary" />
        <p className="loading-text mt-3">Loading users...</p>
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  return (
    <ListGroup>
      {users.map((user) => (
        <ListGroup.Item key={user.id}>{user.name}</ListGroup.Item>
      ))}
    </ListGroup>
  );
};

export default UserList;
