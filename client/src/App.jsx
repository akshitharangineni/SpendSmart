import React from 'react';
import { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import { Bell, Menu, X } from 'lucide-react';
function AppShell() {
  const { user, token, logout } = useAuth(); const [page, setPage] = useState('overview'); const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => { const handler = e => setPage(e.detail); window.addEventListener('spendsmart-page', handler); return () => window.removeEventListener('spendsmart-page', handler); }, []);
  if (!token || !user) return <AuthPage/>;
  return <div className="app-layout"><div className={`mobile-shade ${mobileOpen ? 'show' : ''}`} onClick={() => setMobileOpen(false)}/><div className={`sidebar-wrap ${mobileOpen ? 'open' : ''}`}><Sidebar page={page} setPage={p => { setPage(p); setMobileOpen(false); }} user={user} logout={logout}/></div><main className="main-area"><header className="topbar"><button className="mobile-menu icon-button" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button><div className="breadcrumb">Workspace <span>/</span> <strong>{page === 'overview' ? 'Overview' : page === 'transactions' ? 'Transactions' : 'Budgets'}</strong></div><div className="topbar-right"><span className="today-label">{new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</span><span className="top-avatar">{user.name?.[0]?.toUpperCase()}</span></div></header><Dashboard page={page}/></main></div>;
}
export default function App() { return <AuthProvider><AppShell/></AuthProvider>; }
