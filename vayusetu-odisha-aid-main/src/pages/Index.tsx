import React, { useState } from 'react';
import LoginScreen from '@/components/auth/LoginScreen';
import UserDashboard from '@/components/dashboards/UserDashboard';
import GovernmentDashboard from '@/components/dashboards/GovernmentDashboard';
import DonorDashboard from '@/components/dashboards/DonorDashboard';

type UserRole = 'user' | 'government' | 'donor';

interface User {
  email: string;
  role: UserRole;
}

const Index = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (role: UserRole, credentials: { email: string; password: string }) => {
    // In a real app, this would authenticate with backend
    setUser({
      email: credentials.email,
      role: role
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Show login screen if not authenticated
  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Show appropriate dashboard based on user role
  switch (user.role) {
    case 'user':
      return <UserDashboard userEmail={user.email} onLogout={handleLogout} />;
    case 'government':
      return <GovernmentDashboard userEmail={user.email} onLogout={handleLogout} />;
    case 'donor':
      return <DonorDashboard userEmail={user.email} onLogout={handleLogout} />;
    default:
      return <LoginScreen onLogin={handleLogin} />;
  }
};

export default Index;
