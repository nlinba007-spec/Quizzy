import React from 'react';
import { User, Calendar, Award, TrendingUp, Trophy, Star, Target, Flame, BookOpen, Medal } from 'lucide-react';
import { User as UserType, Badge } from '../App';

interface ProfileProps {
  user: UserType;
  badges: Badge[];
}

const Profile: React.FC<ProfileProps> = ({ user, badges }) => {
  const userBadges = badges.filter(badge => user.badges.includes(badge.id));
  const unlockedBadges = badges.filter(badge => !user.badges.includes(badge.id));
  const completionRate = Math.round((user.completedQuizzes.length / user.totalQuizzes) * 100);
  const nextLevelPoints = (user.level + 1) * 500;
  const currentLevelProgress = (user.points % 500) / 500 * 100;

  const stats = [
    { label: 'Total Points', value: user.points.toLocaleString(), icon: Trophy, color: 'from-blue-500 to-blue-600' },
    { label: 'Current Level', value: user.level.toString(), icon: Target, color: 'from-green-500 to-green-600' },
    { label: 'Current Streak', value: `${user.streak} days`, icon: Flame, color: 'from-orange-500 to-red-500' },
    { label: 'Quiz Completion', value: `${completionRate}%`, icon: BookOpen, color: 'from-purple-500 to-purple-600' },
    { label: 'Global Rank', value: `#${user.rank}`, icon: TrendingUp, color: 'from-indigo-500 to-indigo-600' },
    { label: 'Badges Earned', value: userBadges.length.toString(), icon: Award, color: 'from-yellow-500 to-yellow-600' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
          {/* Profile Picture */}
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
              <User className="h-16 w-16 text-white" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-yellow-400 rounded-full p-2">
              <Medal className="h-6 w-6 text-white" />
            </div>
          </div>

          {/* User Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
            <p className="text-gray-600 mb-4">{user.email}</p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                Level {user.level}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                {user.points.toLocaleString()} Points
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                {user.streak} Day Streak
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                Rank #{user.rank}
              </span>
            </div>

            {/* Level Progress */}
            <div className="max-w-md mx-auto md:mx-0">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Level {user.level}</span>
                <span>Level {user.level + 1}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${currentLevelProgress}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1 text-center md:text-left">
                {500 - (user.points % 500)} points to next level
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-6 text-center">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Earned Badges */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Earned Badges ({userBadges.length})</h2>
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            {userBadges.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {userBadges.map((badge) => (
                  <div key={badge.id} className="bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-3xl">{badge.icon}</div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{badge.name}</h3>
                        <p className="text-sm text-gray-600">{badge.description}</p>
                        <span className="inline-block mt-1 text-xs font-medium text-green-700 bg-green-100 px-2 py-1 rounded-full">
                          {badge.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Award className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No badges earned yet. Complete quizzes to start earning!</p>
              </div>
            )}
          </div>
        </div>

        {/* Available Badges */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Available Badges ({unlockedBadges.length})</h2>
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            {unlockedBadges.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {unlockedBadges.map((badge) => (
                  <div key={badge.id} className="bg-gray-50 border border-gray-200 rounded-xl p-4 opacity-75">
                    <div className="flex items-center space-x-3">
                      <div className="text-3xl grayscale">{badge.icon}</div>
                      <div>
                        <h3 className="font-semibold text-gray-700">{badge.name}</h3>
                        <p className="text-sm text-gray-500">{badge.description}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                            {badge.category}
                          </span>
                          <span className="text-xs text-gray-500">
                            {badge.category === 'quiz' && `${badge.requirement} quizzes`}
                            {badge.category === 'streak' && `${badge.requirement} days`}
                            {badge.category === 'points' && `${badge.requirement} points`}
                            {badge.category === 'special' && 'Complete all modules'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Star className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">All badges earned! You're a true champion!</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Activity Summary */}
      <div className="mt-8 bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Activity Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-xl">
            <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-600 mb-1">{user.completedQuizzes.length}</div>
            <div className="text-sm text-blue-700">Quizzes Completed</div>
            <div className="text-xs text-gray-500 mt-1">out of {user.totalQuizzes} total</div>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-xl">
            <Calendar className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-600 mb-1">{user.streak}</div>
            <div className="text-sm text-green-700">Day Learning Streak</div>
            <div className="text-xs text-gray-500 mt-1">Keep it up!</div>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-xl">
            <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-600 mb-1">#{user.rank}</div>
            <div className="text-sm text-purple-700">Global Ranking</div>
            <div className="text-xs text-gray-500 mt-1">among all users</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;