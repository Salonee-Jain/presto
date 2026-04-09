import { useState } from 'react';
import axios from 'axios';
import { API_BASE } from '../config';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Link,
  CircularProgress,
} from '@mui/material';
import AuthLayout from '../components/AuthLayout';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const response = await axios.post(
        `${API_BASE}/admin/auth/login`,
        { email, password },
        {
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        }
      );

      if (response.status === 200) {
        setSuccess('Login successful! Redirecting…');
        const token = response.data.token;
        sessionStorage.setItem('token', token);
        if (onLogin) await onLogin();
        setTimeout(() => navigate('/dashboard'), 500);
      }
    } catch (err) {
      setError('Login failed. Please check your credentials.');
      setSuccess(null);
      console.error('Login failed', err.response ? err.response.data : err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Log in"
      subtitle="Use your email and password to open your dashboard."
    >
      {error && (
        <Alert severity="error" onClose={() => setError(null)} sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          fullWidth
          required
          margin="normal"
          variant="outlined"
        />
        <TextField
          label="Password"
          type="password"
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
          required
          margin="normal"
          variant="outlined"
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          size="large"
          disabled={submitting}
          sx={{ mt: 2 }}
        >
          {submitting ? <CircularProgress size={22} color="inherit" /> : 'Log in'}
        </Button>
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
        Don&apos;t have an account?{' '}
        <Link component={RouterLink} to="/register" underline="hover" fontWeight={600}>
          Register
        </Link>
      </Typography>
      <Typography variant="body2" sx={{ mt: 1.5, textAlign: 'center' }}>
        <Link component={RouterLink} to="/" color="text.secondary" underline="hover">
          ← Back to home
        </Link>
      </Typography>
    </AuthLayout>
  );
}

export default Login;
