import React from 'react';
import UserList from './components/UserList';

function App() {
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>📡 User List (Fetched from API)</h1>
      <UserList />
    </div>
  );
}

export default App;

