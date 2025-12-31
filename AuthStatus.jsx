import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function AuthStatus() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
  });

  useEffect(() => {
    const onStorage = () => setUser(JSON.parse(localStorage.getItem('user')));
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    window.location.reload();
  };

  if (!user) return <div className="ml-auto">Not signed in</div>;

  return (
    <div className="ml-auto flex items-center gap-3">
      <span className="text-sm">{user.name}</span>
      <button type="button" onClick={logout} className="bg-red-500 text-white px-2 py-1 rounded text-sm">Logout</button>
    </div>
  );
}