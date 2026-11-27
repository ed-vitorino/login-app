import { useState } from 'react';

function LoginPage({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'setup'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (username.trim() === '') return;
    setError('');

    try {
      const res = await fetch('http://localhost:3001/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json();

      if (data.needsSetup) {
        setMode('setup');
        setError('');
        return;
      }

      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }

      onLogin(data.username);
    } catch (err) {
      setError('Could not reach server');
      console.error(err);
    }
  }

  async function handleSetupSubmit(e) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');

    try {
      const res = await fetch('http://localhost:3001/api/setup-root', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: newPassword, confirm: confirmPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Setup failed');
        return;
      }

      onLogin(data.username);
    } catch (err) {
      setError('Could not reach server');
      console.error(err);
    }
  }

  return (
    <div className="login-container">
      <form
        className="login-card"
        onSubmit={mode === 'login' ? handleSubmit : handleSetupSubmit}
      >
        <h1>{mode === 'login' ? 'Sign in' : 'Set root password'}</h1>

        {mode === 'login' && (
          <>
            <label>
              Username
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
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
          </>
        )}

        {mode === 'setup' && (
          <>
            <p className="login-hint">
              First run detected. Choose a password for the root account.
            </p>
            <label>
              New password
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                autoFocus
              />
            </label>
            <label>
              Confirm password
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </label>
          </>
        )}

        {error && <p className="login-error">{error}</p>}

        <button type="submit">
          {mode === 'login' ? 'Log in' : 'Set password & log in'}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;