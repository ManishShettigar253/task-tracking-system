/* eslint-disable max-lines-per-function */
/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable jsx-a11y/anchor-is-valid */
import { View, ViewOff } from '@carbon/icons-react';
import { Button, TextInput } from 'carbon-components-react';
import { useState } from 'react';

import { registerUser } from '../api/authApi';

interface SignupProps {
  onLogin: (token: string) => void;
  onSwitchToLogin: () => void;
}

const Signup: React.FC<SignupProps> = ({ onLogin, onSwitchToLogin }) => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>(''); // New state for confirm password
  const [showPassword, setShowPassword] = useState<boolean>(false); // Toggle for password visibility
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false); // Toggle for confirm password visibility
  const [error, setError] = useState<string | null>(null);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      const token = await registerUser(username, password);
      onLogin(token);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Registration Failed');
      console.error(error);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={signupBoxStyle}>
        <h2 style={titleStyle}>Create an IBM TTS Account</h2>
        {error && <p style={errorTextStyle}>{error}</p>}
        <form onSubmit={handleSubmit} style={formStyle}>
          <TextInput
            labelText="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            id="signup-username"
            style={inputStyle}
          />
          <div style={{ position: 'relative' }}>
            <TextInput
              labelText="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              id="signup-password"
              style={{ ...inputStyle, paddingRight: '40px' }}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              style={iconButtonStyle}
              aria-label={showPassword ? 'Hide password' : 'Show password'}>
              {showPassword ? <ViewOff size={20} /> : <View size={20} />}
            </button>
          </div>
          <div style={{ position: 'relative' }}>
            <TextInput
              labelText="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              id="signup-confirm-password"
              style={{ ...inputStyle, paddingRight: '40px' }}
            />
            <button
              type="button"
              onClick={toggleConfirmPasswordVisibility}
              style={iconButtonStyle}
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}>
              {showConfirmPassword ? <ViewOff size={20} /> : <View size={20} />}
            </button>
          </div>
          <Button type="submit" style={buttonStyle}>
            Sign Up
          </Button>
        </form>
        <p style={helpTextStyle}>
          Already have an account?{' '}
          <a href="#" onClick={onSwitchToLogin} style={linkStyle}>
            Login here.
          </a>
        </p>
      </div>
    </div>
  );
};

// Style objects
const containerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  backgroundColor: '#f4f4f4',
};

const signupBoxStyle: React.CSSProperties = {
  backgroundColor: '#ffffff',
  padding: '40px',
  borderRadius: '8px',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  maxWidth: '400px',
  width: '100%',
  textAlign: 'center' as const,
};

const titleStyle: React.CSSProperties = {
  fontSize: '24px',
  marginBottom: '20px',
  color: '#000',
};

const errorTextStyle: React.CSSProperties = {
  color: 'red',
  marginBottom: '10px',
};

const formStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column' as const,
};

const inputStyle: React.CSSProperties = {
  marginBottom: '20px',
};

const buttonStyle: React.CSSProperties = {
  backgroundColor: '#0f62fe',
  color: '#ffffff',
  width: '100%',
};

const helpTextStyle: React.CSSProperties = {
  marginTop: '20px',
  color: '#000',
};

const linkStyle: React.CSSProperties = {
  color: '#0f62fe',
  textDecoration: 'none',
  fontWeight: 'bold',
};

const iconButtonStyle: React.CSSProperties = {
  position: 'absolute',
  top: '50%',
  right: '10px',
  transform: 'translateY(-50%)',
  backgroundColor: 'transparent',
  border: 'none',
  cursor: 'pointer',
  color: 'black',
};

export default Signup;
