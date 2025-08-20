import React, { useState } from 'react';
import ProductForm from '../components/ProductForm';

const Admin = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (password === 'srbtadmin') {
      setAuthenticated(true);
    } else {
      alert('Incorrect Password');
    }
  };

  if (!authenticated) {
    return (
      <div className="p-8 max-w-md mx-auto">
        <h2 className="text-xl font-semibold mb-4">Admin Login</h2>
        <input
          type="password"
          placeholder="Enter Admin Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded mb-4"
        />
        <button onClick={handleLogin} className="bg-amber-600 text-white px-4 py-2 rounded">
          Login
        </button>
      </div>
    );
  }

  return <ProductForm />;
};

export default Admin;
