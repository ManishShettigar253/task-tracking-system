/* eslint-disable @typescript-eslint/no-unsafe-assignment */
interface AuthResponse {
  token: string;
}

interface AuthErrorResponse {
  error: string;
}

const API_URL = 'http://localhost:5000/api/auth';

export const registerUser = async (username: string, password: string): Promise<string> => {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      throw new Error(`User Already Exists`);
    }

    const data: AuthResponse = await response.json();
    console.log('Registration success:', data);

    if (!data.token) {
      throw new Error('Token not received from server');
    }

    return data.token;
  } catch (error) {
    if (error instanceof Error) {
      console.error('Error during registration:', error.message);
      throw new Error(`Registration failed: ${error.message}`);
    }
    throw new Error('Unknown error occurred during registration');
  }
};

export const loginUser = async (username: string, password: string): Promise<string> => {
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  let responseText = '';

  if (!response.ok) {
    try {
      const errorData: AuthErrorResponse = await response.json();
      throw new Error(errorData.error || 'Failed to log in');
    } catch (error) {
      responseText = await response.text();
      throw new Error(`Failed to log in: ${responseText}`);
    }
  }

  try {
    const data: AuthResponse = (await response.json()) as AuthResponse;
    return data.token;
  } catch (error) {
    responseText = await response.text();
    throw new Error(`Unexpected response: ${responseText}`);
  }
};
