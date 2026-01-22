/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable max-lines-per-function */
import { View, ViewOff } from '@carbon/icons-react';
import { Button, TextInput } from 'carbon-components-react';
import { useState } from 'react';

import { loginUser } from '../api/authApi';
interface LoginProps {
  onLogin: (token: string) => void; // Prop to handle login
  onSwitchToSignup: () => void; // Prop to switch to Signup
}

const Login: React.FC<LoginProps> = ({ onLogin, onSwitchToSignup }) => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      if (username && password) {
        const token = await loginUser(username, password);
        onLogin(token);
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      setError('Incorrect Username or Password');
      console.error(error);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={loginBoxStyle}>
        <h2 style={titleStyle}>Log in to IBM TTS</h2>
        {error && <p style={errorTextStyle}>{error}</p>}
        <form onSubmit={handleSubmit} style={formStyle}>
          <TextInput
            labelText="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            id="username"
            style={inputStyle}
          />
          <div style={{ position: 'relative' }}>
            <TextInput
              labelText="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              id="password"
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
          <Button type="submit" style={buttonStyle}>
            Login
          </Button>
        </form>
        <p style={helpTextStyle}>
          Dont have an account?{' '}
          <a href="#" onClick={onSwitchToSignup} style={linkStyle}>
            Create an account
          </a>
        </p>
      </div>
    </div>
  );
};

// Style objects with correct typing
const containerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  backgroundColor: '#f4f4f4',
};

const loginBoxStyle: React.CSSProperties = {
  backgroundColor: '#ffffff',
  padding: '40px',
  borderRadius: '8px',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  maxWidth: '400px',
  width: '100%',
  textAlign: 'center' as const, // Explicitly type-cast 'center'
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
  flexDirection: 'column' as const, // Explicitly type-cast 'column'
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

export default Login;
