import React, { useState } from 'react';
import { Mail, Lock, Shield, Trophy, Users, Star, Play, AlertCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (email: string, password: string) => void;
  error?: string | null;
}

const Login: React.FC<LoginProps> = ({ onLogin, error }) => {
  const [email, setEmail] = useState('demo@cleansport.com');
  const [password, setPassword] = useState('password');
  const [isLoading, setIsLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLocalError(null);
    
    try {
      await onLogin(email, password);
    } catch (error) {
      setLocalError('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const demoLogin = async (userEmail: string) => {
    setEmail(userEmail);
    setPassword('password');
    setIsLoading(true);
    setLocalError(null);
    
    try {
      await onLogin(userEmail, 'password');
    } catch (error) {
      setLocalError('Demo login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const displayError = error || localError;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center px-4">
      {/* Hero Background Images */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img 
          src="https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop" 
          alt="Athletes running" 
          className="absolute top-0 left-0 w-full h-full object-cover opacity-5"
        />
      </div>
      
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding & Features */}
        <div className="text-center lg:text-left relative z-10">
          <div className="mb-8">
            <div className="flex items-center justify-center lg:justify-start mb-4">
              <Shield className="h-12 w-12 text-blue-600" />
              <span className="ml-3 text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                CleanSport
              </span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Learn Anti-Doping <br />Through Gamification
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of young athletes learning about clean sport through interactive quizzes, 
              educational content, and friendly competition.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 rounded-lg p-3 shadow-sm">
                <Trophy className="h-6 w-6 text-blue-600" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Earn Points & Badges</h3>
                <p className="text-sm text-gray-600">Complete quizzes to unlock achievements</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="bg-green-100 rounded-lg p-3 shadow-sm">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Compete with Friends</h3>
                <p className="text-sm text-gray-600">Climb the leaderboards together</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="bg-purple-100 rounded-lg p-3 shadow-sm">
                <Star className="h-6 w-6 text-purple-600" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Interactive Learning</h3>
                <p className="text-sm text-gray-600">Engaging educational modules</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="bg-orange-100 rounded-lg p-3 shadow-sm">
                <Play className="h-6 w-6 text-orange-600" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Track Progress</h3>
                <p className="text-sm text-gray-600">Monitor your learning journey</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 bg-white/90 backdrop-blur-sm rounded-2xl border border-gray-200 p-6 shadow-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">10K+</div>
              <div className="text-sm text-gray-600">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">50K+</div>
              <div className="text-sm text-gray-600">Quizzes Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">95%</div>
              <div className="text-sm text-gray-600">Knowledge Improved</div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="max-w-md mx-auto w-full relative z-10">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back!</h2>
              <p className="text-gray-600">Sign in to continue your clean sport journey</p>
            </div>

            {displayError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                <span className="text-red-700 text-sm">{displayError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            {/* Demo Users */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center mb-4">Demo Users (Click to login)</p>
              <div className="space-y-2">
                <button
                  onClick={() => demoLogin('demo@cleansport.com')}
                  className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-sm disabled:opacity-50"
                  disabled={isLoading}
                >
                  <div className="font-medium text-gray-900">Alex Runner</div>
                  <div className="text-gray-600">Level 5 • 2,450 points • Rank #1</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;