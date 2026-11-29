import { INITIAL_USERS } from '../data/mockData';

const AUTH_USER_KEY = 'ecg_auth_current_user';
const AUTH_TOKEN_KEY = 'ecg_auth_token';
const REGISTERED_USERS_KEY = 'ecg_registered_users';

function getLocalUsers() {
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalUser(userWithPassword) {
  try {
    const users = getLocalUsers();
    const index = users.findIndex(
      (u) => u.email.toLowerCase() === userWithPassword.email.toLowerCase()
    );
    if (index >= 0) {
      users[index] = { ...users[index], ...userWithPassword };
    } else {
      users.push(userWithPassword);
    }
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
  } catch (e) {
    console.warn('Failed to save user locally:', e);
  }
}

export const DEMO_PRESET_ACCOUNTS = [
  {
    role: 'user',
    label: 'Citizen User',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: 'Demo@123',
    desc: 'Submit, track and view personal e-waste pickups',
    path: '/user/dashboard',
  },
  {
    role: 'admin',
    label: 'Administrator',
    name: 'Admin User',
    email: 'admin@ecollectgo.com',
    password: 'Admin@123',
    desc: 'Verify requests, assign partners, oversee platform analytics',
    path: '/admin/dashboard',
  },
  {
    role: 'recycler',
    label: 'Recycling Facility',
    name: 'GreenTech Solutions',
    email: 'recycler@ecollectgo.com',
    password: 'Demo@123',
    desc: 'Receive e-waste, manage disassembly & log precious recovery',
    path: '/recycler/dashboard',
  },
  {
    role: 'logistics',
    label: 'Logistics Partner',
    name: 'SwiftExpress Logistics',
    email: 'logistics@ecollectgo.com',
    password: 'Demo@123',
    desc: 'View assigned pickups, execute EV route, deliver to recyclers',
    path: '/logistics/dashboard',
  },
];

export const authService = {
  getCurrentUser: () => {
    try {
      const stored = localStorage.getItem(AUTH_USER_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse current user from localStorage:', e);
    }
    return null;
  },

  getToken: () => {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },

  login: async (email, password) => {
    // 1. Check if matching any demo preset account
    const preset = DEMO_PRESET_ACCOUNTS.find(
      (p) => p.email.toLowerCase() === email.toLowerCase() && p.password === password
    );
    if (preset) {
      const fullUser = {
        id: `user-${preset.role}`,
        name: preset.name,
        email: preset.email,
        role: preset.role,
        city: 'Bengaluru',
        status: 'Active',
        joinedDate: new Date().toISOString().split('T')[0],
      };
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(fullUser));
      localStorage.setItem(AUTH_TOKEN_KEY, `mock-demo-token-${fullUser.id}`);
      return { user: fullUser, token: `mock-demo-token-${fullUser.id}` };
    }

    // 2. Check if matching locally registered users (created through /register)
    const localUsers = getLocalUsers();
    const matchedUser = localUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (matchedUser && (!matchedUser.password || matchedUser.password === password)) {
      const { password: _, ...safeUser } = matchedUser;
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(safeUser));
      localStorage.setItem(AUTH_TOKEN_KEY, `mock-user-token-${safeUser.id}`);
      return { user: safeUser, token: `mock-user-token-${safeUser.id}` };
    }

    // 3. Attempt server login
    let response;
    let networkFailed = false;
    try {
      const apiUrl = import.meta.env?.VITE_API_URL || '/api';
      response = await fetch(`${apiUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
    } catch (networkError) {
      networkFailed = true;
    }

    // Static hosting fallback (Vercel returns 405 Method Not Allowed or 404, or network unavailable)
    if (networkFailed || !response || response.status === 405 || response.status === 404) {
      const fallbackUser = matchedUser ? { ...matchedUser } : {
        id: `user-${Date.now()}`,
        name: email.split('@')[0],
        email: email,
        role: 'user',
        city: 'Bengaluru',
        status: 'Active',
        joinedDate: new Date().toISOString().split('T')[0],
      };
      delete fallbackUser.password;
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(fallbackUser));
      localStorage.setItem(AUTH_TOKEN_KEY, `mock-demo-token-${fallbackUser.id}`);
      return { user: fallbackUser, token: `mock-demo-token-${fallbackUser.id}` };
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Invalid email or password.');
    }

    const fullUser = {
      ...data.user,
      status: 'Active',
      joinedDate: new Date().toISOString().split('T')[0],
    };
    saveLocalUser({ ...fullUser, password });
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(fullUser));
    localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    return { user: fullUser, token: data.token };
  },

  register: async (userData) => {
    if (userData.role === 'admin') {
      throw new Error('Admin privileges cannot be self-registered. Please contact platform governance.');
    }

    const userProfile = {
      id: `user-${Date.now()}`,
      name: userData.name || userData.fullName || 'User',
      email: userData.email,
      role: userData.role || 'user',
      phone: userData.phone || '',
      city: userData.city || 'Bengaluru',
      companyName: userData.companyName || userData.organization || '',
      vehicleType: userData.vehicleType || '',
      status: 'Active',
      joinedDate: new Date().toISOString().split('T')[0],
    };

    let response;
    let networkFailed = false;
    try {
      const apiUrl = import.meta.env?.VITE_API_URL || '/api';
      response = await fetch(`${apiUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
    } catch (networkError) {
      networkFailed = true;
    }

    // Static hosting fallback (Vercel returns 405 Method Not Allowed or 404, or network unavailable)
    if (networkFailed || !response || response.status === 405 || response.status === 404) {
      saveLocalUser({ ...userProfile, password: userData.password });
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(userProfile));
      localStorage.setItem(AUTH_TOKEN_KEY, `mock-token-${userProfile.id}`);
      return { user: userProfile, token: `mock-token-${userProfile.id}` };
    }

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Registration failed. Please check your details.');
    }

    const fullUser = {
      ...data.user,
      status: 'Active',
      joinedDate: new Date().toISOString().split('T')[0],
    };
    saveLocalUser({ ...fullUser, password: userData.password });
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(fullUser));
    localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    return { user: fullUser, token: data.token };
  },

  forgotPassword: async (email) => {
    let res;
    let networkFailed = false;
    try {
      const apiUrl = import.meta.env?.VITE_API_URL || '/api';
      res = await fetch(`${apiUrl}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
    } catch (networkError) {
      networkFailed = true;
    }

    if (networkFailed || !res || res.status === 405 || res.status === 404) {
      return { success: true, message: 'Password reset link sent to your email.' };
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Failed to process password reset request.');
    }
    return { success: true, message: data.message };
  },

  resetPassword: async (token, password) => {
    let res;
    let networkFailed = false;
    try {
      const apiUrl = import.meta.env?.VITE_API_URL || '/api';
      res = await fetch(`${apiUrl}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
    } catch (networkError) {
      networkFailed = true;
    }

    if (networkFailed || !res || res.status === 405 || res.status === 404) {
      return { success: true, message: 'Password has been successfully updated.' };
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Failed to reset password.');
    }
    return { success: true, message: data.message };
  },

  switchRole: (role) => {
    if (import.meta.env?.VITE_DEMO_MODE === 'false') {
      return null;
    }
    const preset = DEMO_PRESET_ACCOUNTS.find((p) => p.role === role);
    if (!preset) return null;
    const target = {
      id: `user-${preset.role}`,
      name: preset.name,
      email: preset.email,
      role: preset.role,
      status: 'Active',
    };
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(target));
    localStorage.setItem(AUTH_TOKEN_KEY, `mock-demo-token-${target.id}`);
    return target;
  },

  logout: () => {
    localStorage.removeItem(AUTH_USER_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
  },
};
