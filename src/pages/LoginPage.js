import React from 'react';
import Login from './Login';

export default function LoginPage({ setToken }) {
  return (
    <div style={{ maxWidth: 400, margin: '40px auto' }}>
      <h2>Login Page</h2>
      <Login setToken={setToken} />
    </div>
  );
}
