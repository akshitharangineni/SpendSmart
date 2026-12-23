import { createContext, useContext, useMemo, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('spendsmart_user')); } catch { return null; } });
  const [token, setToken] = useState(() => localStorage.getItem('spendsmart_token'));
  const authenticate = data => { localStorage.setItem('spendsmart_token', data.token); localStorage.setItem('spendsmart_user', JSON.stringify(data.user)); setToken(data.token); setUser(data.user); };
  const login = async values => authenticate((await api.post('/auth/login', values)).data);
  const register = async values => authenticate((await api.post('/auth/register', values)).data);
  const logout = () => { localStorage.removeItem('spendsmart_token'); localStorage.removeItem('spendsmart_user'); setToken(null); setUser(null); };
  const value = useMemo(() => ({ user, token, login, register, logout }), [user, token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
