import React, { useState, useEffect } from 'react';
import { Trophy, User, Book, Target, Award, Users, Play, Star, Medal, Shield, AlertCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Quiz from './components/Quiz';
import Leaderboard from './components/Leaderboard';
import Profile from './components/Profile';
import Education from './components/Education';
import Login from './components/Login';
import { authAPI, User as APIUser, Badge as APIBadge } from './services/api';

export type { User, Badge } from './services/api';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [currentUser, setCurrentUser] = useState<APIUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      loadUserProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const loadUserProfile = async () => {
    try {
      const user = await authAPI.getProfile();
      setCurrentUser(user);
      setCurrentView('dashboard');
    } catch (error) {
      console.error('Failed to load user profile:', error);
      localStorage.removeItem('token');
      setError('Session expired. Please login again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      setError(null);
      const response = await authAPI.login(email, password);
      localStorage.setItem('token', response.token);
      setCurrentUser(response.user);
      setCurrentView('dashboard');
    } catch (error: any) {
      setError(error.response?.data?.message || 'Login failed');
      throw error;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setCurrentUser(null);
    setCurrentView('login');
  };

  const updateUser = (updatedUser: APIUser) => {
    setCurrentUser(updatedUser);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading CleanSport...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} error={error} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Navbar 
        currentView={currentView} 
        onNavigate={setCurrentView}
        user={currentUser}
        onLogout={handleLogout}
      />
      
      <main className="pt-16">
        {currentView === 'dashboard' && (
          <Dashboard 
            user={currentUser} 
            onNavigate={setCurrentView}
          />
        )}
        {currentView === 'quiz' && (
          <Quiz 
            user={currentUser}
            onUserUpdate={updateUser}
            onNavigate={setCurrentView}
          />
        )}
        {currentView === 'leaderboard' && (
          <Leaderboard currentUser={currentUser} />
        )}
        {currentView === 'profile' && (
          <Profile user={currentUser} />
        )}
        {currentView === 'education' && (
          <Education />
        )}
      </main>
    </div>
  );
}

export default App;