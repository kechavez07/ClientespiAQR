import { useState } from 'react';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { login } from '../store/slices/authSlice';

export const useAuthController = () => {
  const dispatch = useAppDispatch();
  const [username, setUsername] = useState('MONSTER');
  const [password, setPassword] = useState('MONSTER9');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (username === 'MONSTER' && password === 'MONSTER9') {
      setError('');
      dispatch(login({ username }));
    } else {
      setError('Credenciales incorrectas');
    }
  };

  return {
    username,
    setUsername,
    password,
    setPassword,
    error,
    handleLogin
  };
};