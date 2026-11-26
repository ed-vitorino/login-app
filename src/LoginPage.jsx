import { useState } from 'react';

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (username.trim() === '') return;
    onLogin(username.trim());
  }


  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Sign In</h1>

        <label>
          username
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button type="submit">Log in</button>
      </form>
    </div>
  );
}

export default LoginPage;