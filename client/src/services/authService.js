import apiClient from './apiClient';

// Same pattern as predictionService: mock now, real API later with zero
// changes to any component. Flip VITE_USE_MOCK_API=false once
// server/routes/auth_routes.py is live.
const USE_MOCK = (import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false';
const TOKEN_KEY = 'nutrivision_token';
const USER_KEY = 'nutrivision_user';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readMockUsers() {
  try {
    return JSON.parse(window.localStorage.getItem('nutrivision_mock_users') || '[]');
  } catch {
    return [];
  }
}

function writeMockUsers(users) {
  window.localStorage.setItem('nutrivision_mock_users', JSON.stringify(users));
}

export const authService = {
  async signup({ name, email, password }) {
    if (USE_MOCK) {
      await delay(500);
      const users = readMockUsers();
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        throw { message: 'An account with this email already exists.' };
      }
      const user = { id: `user_${Date.now()}`, name, email };
      users.push({ ...user, password }); // demo only — never store plaintext passwords for real
      writeMockUsers(users);
      const token = `mock_${user.id}`;
      window.localStorage.setItem(TOKEN_KEY, token);
      window.localStorage.setItem(USER_KEY, JSON.stringify(user));
      return { user, token };
    }
    const { data } = await apiClient.post('/auth/register', { name, email, password });
    window.localStorage.setItem(TOKEN_KEY, data.token);
    window.localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    return data;
  },

  async login({ email, password }) {
    if (USE_MOCK) {
      await delay(500);
      const users = readMockUsers();
      const match = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (!match) {
        throw { message: 'Invalid email or password.' };
      }
      const user = { id: match.id, name: match.name, email: match.email };
      const token = `mock_${user.id}`;
      window.localStorage.setItem(TOKEN_KEY, token);
      window.localStorage.setItem(USER_KEY, JSON.stringify(user));
      return { user, token };
    }
    const { data } = await apiClient.post('/auth/login', { email, password });
    window.localStorage.setItem(TOKEN_KEY, data.token);
    window.localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    return data;
  },

  logout() {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(USER_KEY);
  },

  getStoredUser() {
    try {
      const raw = window.localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  getToken() {
    return window.localStorage.getItem(TOKEN_KEY);
  },
};

export default authService;
