import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
  e.preventDefault();
  try {
    await axios.post('https://back-end-0fin.onrender.com/register', { username, password });
    alert('Register success, please login');
    navigate('/login');
  } catch (err) {
    alert(err.response?.data?.error || 'Something went wrong');
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100  dark:bg-zinc-600">
      <div className="bg-white dark:bg-zinc-900 shadow-xl rounded-lg p-8 w-[350px]">
        <h2 className="text-2xl font-bold text-center mb-6 dark:text-white">Register</h2>
        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-300 dark:text-white "
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-300 dark:text-white"
          />
          <button
            type="submit"
            className="w-full py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-md transition-colors"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm mt-4 dark:text-gray-300">
          มีบัญชีอยู่แล้ว?{' '}
          <Link to="/login" className="text-sky-500 hover:underline">
            เข้าสู่ระบบ
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
