import { useState } from 'react';
import LoginPage from './LoginPage';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  return <div>Logged in as {user}</div>;
}

export default App;