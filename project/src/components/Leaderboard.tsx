import React, { useState } from 'react';
import { Trophy, Medal, Crown, TrendingUp, Users, Star, Award, Filter } from 'lucide-react';
import { User } from '../App';

interface LeaderboardProps {
  users: User[];
  currentUser: User;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ users, currentUser }) => {
  const [filter, setFilter] = useState<'all' | 'friends'>('all');
  
  // Sort users by points in descending order
  const sortedUsers = [...users].sort((a, b) => b.points - a.points);
  
  // Add rank to each user
  const rankedUsers = sortedUsers.map((user, index) => ({
    ...user,
    rank: index + 1
  }));

  const filteredUsers = filter === 'friends' 
    ? rankedUsers.filter(user => user.id === currentUser.id || Math.random() > 0.5) // Simulate friends
    : rankedUsers;

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-orange-500" />;
      default:
        return <div className="w-6 h-6 flex items-center justify-center text-sm font-bold text-gray-600">#{rank}</div>;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'from-yellow-400 to-yellow-600';
      case 2:
        return 'from-gray-300 to-gray-500';
      case 3:
        return 'from-orange-400 to-orange-600';
      default:
        return 'from-blue-400 to-blue-600';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full p-3">
            <Trophy className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Leaderboard 🏆</h1>
        <p className="text-gray-600">See how you rank against other clean sport champions</p>
      </div>

      {/* Filter Options */}
      <div className="flex items-center justify-center mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-1">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              filter === 'all'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
            }`}
          >
            <Users className="h-4 w-4 inline mr-2" />
            All Users
          </button>
          <button
            onClick={() => setFilter('friends')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              filter === 'friends'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
            }`}
          >
            <Filter className="h-4 w-4 inline mr-2" />
            Friends
          </button>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">Top Champions</h2>
        <div className="flex items-end justify-center space-x-4">
          {/* 2nd Place */}
          {filteredUsers[1] && (
            <div className="text-center">
              <div className="bg-gradient-to-b from-gray-300 to-gray-500 rounded-lg p-6 mb-4 min-h-[120px] flex flex-col justify-end">
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mb-3 mx-auto">
                  <Medal className="h-8 w-8 text-gray-500" />
                </div>
                <div className="text-white">
                  <p className="font-bold text-lg">{filteredUsers[1].name.split(' ')[0]}</p>
                  <p className="text-sm opacity-90">{filteredUsers[1].points.toLocaleString()} pts</p>
                </div>
              </div>
              <div className="bg-gray-200 rounded-lg py-2 px-4">
                <span className="text-sm font-medium text-gray-600">2nd Place</span>
              </div>
            </div>
          )}

          {/* 1st Place */}
          <div className="text-center">
            <div className="bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-lg p-6 mb-4 min-h-[140px] flex flex-col justify-end">
              <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mb-3 mx-auto">
                <Crown className="h-10 w-10 text-yellow-500" />
              </div>
              <div className="text-white">
                <p className="font-bold text-xl">{filteredUsers[0].name.split(' ')[0]}</p>
                <p className="text-sm opacity-90">{filteredUsers[0].points.toLocaleString()} pts</p>
              </div>
            </div>
            <div className="bg-yellow-100 rounded-lg py-2 px-4">
              <span className="text-sm font-medium text-yellow-700">🏆 Champion</span>
            </div>
          </div>

          {/* 3rd Place */}
          {filteredUsers[2] && (
            <div className="text-center">
              <div className="bg-gradient-to-b from-orange-400 to-orange-600 rounded-lg p-6 mb-4 min-h-[100px] flex flex-col justify-end">
                <div className="bg-white rounded-full w-14 h-14 flex items-center justify-center mb-3 mx-auto">
                  <Award className="h-7 w-7 text-orange-500" />
                </div>
                <div className="text-white">
                  <p className="font-bold">{filteredUsers[2].name.split(' ')[0]}</p>
                  <p className="text-sm opacity-90">{filteredUsers[2].points.toLocaleString()} pts</p>
                </div>
              </div>
              <div className="bg-orange-100 rounded-lg py-2 px-4">
                <span className="text-sm font-medium text-orange-700">3rd Place</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full Leaderboard */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Full Rankings</h2>
        </div>
        
        <div className="divide-y divide-gray-100">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className={`p-6 hover:bg-gray-50 transition-colors ${
                user.id === currentUser.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {/* Rank */}
                  <div className={`w-12 h-12 bg-gradient-to-r ${getRankBadgeColor(user.rank)} rounded-full flex items-center justify-center flex-shrink-0`}>
                    {getRankIcon(user.rank)}
                  </div>
                  
                  {/* User Info */}
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
                      {user.id === currentUser.id && (
                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                          You
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>Level {user.level}</span>
                      <span>•</span>
                      <span>{user.badges.length} badges</span>
                      <span>•</span>
                      <span>{user.streak} day streak</span>
                    </div>
                  </div>
                </div>
                
                {/* Points and Stats */}
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {user.points.toLocaleString()}
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>points</span>
                  </div>
                </div>
              </div>

              {/* Progress Bar for Current User */}
              {user.id === currentUser.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                    <span>Progress to next level</span>
                    <span>{user.level + 1}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(user.points % 500) / 500 * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Your Stats Summary */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Performance Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 mb-1">#{currentUser.rank}</div>
            <div className="text-sm text-gray-600">Current Rank</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 mb-1">{currentUser.points.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Points</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 mb-1">{currentUser.badges.length}</div>
            <div className="text-sm text-gray-600">Badges Earned</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 mb-1">{currentUser.streak}</div>
            <div className="text-sm text-gray-600">Day Streak</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;