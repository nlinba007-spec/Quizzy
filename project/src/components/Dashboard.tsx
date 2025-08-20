import React from 'react';
import { Trophy, Target, Flame, BookOpen, TrendingUp, Award, Play, ChevronRight, Star, Medal } from 'lucide-react';
import { User } from '../services/api';

interface DashboardProps {
  user: User;
  onNavigate: (view: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const userBadges = user.badges || [];
  const completionRate = 75; // Mock completion rate

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section with Background */}
      <div className="relative mb-8 rounded-2xl overflow-hidden">
        <img 
          src="https://images.pexels.com/photos/2294361/pexels-photo-2294361.jpeg?auto=compress&cs=tinysrgb&w=1920&h=600&fit=crop" 
          alt="Athletes celebrating" 
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-green-900/80 flex items-center">
          <div className="px-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              Welcome back, {user.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-blue-100 text-lg">Ready to continue your clean sport journey?</p>
          </div>
        </div>
      </div>

      {/* Welcome Section */}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Points</p>
              <p className="text-2xl font-bold">{user.points.toLocaleString()}</p>
            </div>
            <Trophy className="h-8 w-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Current Level</p>
              <p className="text-2xl font-bold">{user.level}</p>
            </div>
            <Target className="h-8 w-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Current Streak</p>
              <p className="text-2xl font-bold">{user.streak} days</p>
            </div>
            <Flame className="h-8 w-8 text-orange-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Completion</p>
              <p className="text-2xl font-bold">{completionRate}%</p>
            </div>
            <BookOpen className="h-8 w-8 text-purple-200" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => onNavigate('quiz')}
              className="bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 border border-blue-200 rounded-xl p-6 text-left transition-all duration-200 hover:shadow-lg group relative overflow-hidden"
            >
              <img 
                src="https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" 
                alt="Quiz" 
                className="absolute top-0 right-0 w-20 h-20 object-cover rounded-lg opacity-20"
              />
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-500 rounded-lg p-3 shadow-sm">
                  <Play className="h-6 w-6 text-white" />
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Take a Quiz</h3>
              <p className="text-gray-600 text-sm">Test your knowledge and earn points</p>
            </button>

            <button
              onClick={() => onNavigate('education')}
             className="bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 border border-green-200 rounded-xl p-6 text-left transition-all duration-200 hover:shadow-lg group relative overflow-hidden"
            >
             <img 
               src="https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" 
               alt="Education" 
               className="absolute top-0 right-0 w-20 h-20 object-cover rounded-lg opacity-20"
             />
              <div className="flex items-center justify-between mb-4">
               <div className="bg-green-500 rounded-lg p-3 shadow-sm">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-green-500 transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Learn More</h3>
              <p className="text-gray-600 text-sm">Explore anti-doping education modules</p>
            </button>

            <button
              onClick={() => onNavigate('leaderboard')}
             className="bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 border border-purple-200 rounded-xl p-6 text-left transition-all duration-200 hover:shadow-lg group relative overflow-hidden"
            >
             <img 
               src="https://images.pexels.com/photos/1263349/pexels-photo-1263349.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" 
               alt="Leaderboard" 
               className="absolute top-0 right-0 w-20 h-20 object-cover rounded-lg opacity-20"
             />
              <div className="flex items-center justify-between mb-4">
               <div className="bg-purple-500 rounded-lg p-3 shadow-sm">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-purple-500 transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">View Leaderboard</h3>
              <p className="text-gray-600 text-sm">See how you rank against others</p>
            </button>

            <button
              onClick={() => onNavigate('profile')}
             className="bg-gradient-to-br from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 border border-orange-200 rounded-xl p-6 text-left transition-all duration-200 hover:shadow-lg group relative overflow-hidden"
            >
             <img 
               src="https://images.pexels.com/photos/1263986/pexels-photo-1263986.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" 
               alt="Profile" 
               className="absolute top-0 right-0 w-20 h-20 object-cover rounded-lg opacity-20"
             />
              <div className="flex items-center justify-between mb-4">
               <div className="bg-orange-500 rounded-lg p-3 shadow-sm">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-orange-500 transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">View Achievements</h3>
              <p className="text-gray-600 text-sm">Check your badges and progress</p>
            </button>
          </div>
        </div>

        {/* Recent Achievements */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Achievements</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="space-y-4">
              {userBadges.slice(0, 3).map((badge) => (
                <div key={badge.id} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl">{badge.icon}</div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{badge.name}</p>
                    <p className="text-xs text-gray-600">{badge.description}</p>
                  </div>
                </div>
              ))}
              
              {userBadges.length === 0 && (
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <p className="text-sm text-gray-600 text-center">Complete quizzes to earn your first badge!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="mt-8">
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Your Progress</h3>
              <p className="text-sm text-gray-600">Keep learning to unlock more achievements!</p>
            </div>
            <Medal className="h-8 w-8 text-yellow-500" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Quizzes Completed</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${completionRate}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">3/4 completed</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-600 mb-1">Level Progress</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(user.level % 5) * 20}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">Level {user.level}</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-600 mb-1">Badges Earned</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(userBadges.length / 5) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{userBadges.length}/5 earned</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;