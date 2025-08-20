import React, { useState } from 'react';
import { BookOpen, PlayCircle, CheckCircle, Clock, ArrowRight, Shield, AlertTriangle, Users, Scale, Heart, Trophy } from 'lucide-react';

interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  icon: React.ElementType;
  color: string;
  completed: boolean;
  topics: string[];
}

const EDUCATION_MODULES: Module[] = [
  {
    id: 'basics',
    title: 'Anti-Doping Basics',
    description: 'Learn the fundamental principles of clean sport and why anti-doping matters.',
    duration: '15 min',
    difficulty: 'beginner',
    icon: Shield,
    color: 'from-blue-500 to-blue-600',
    completed: true,
    topics: ['What is doping?', 'WADA Code', 'Clean Sport Values', 'Athlete Rights and Responsibilities']
  },
  {
    id: 'substances',
    title: 'Prohibited Substances',
    description: 'Understand what substances are banned and why they are dangerous.',
    duration: '20 min',
    difficulty: 'intermediate',
    icon: AlertTriangle,
    color: 'from-red-500 to-red-600',
    completed: false,
    topics: ['Prohibited List', 'Anabolic Steroids', 'Stimulants', 'EPO and Blood Doping', 'Recreational Drugs']
  },
  {
    id: 'testing',
    title: 'Testing Process',
    description: 'Learn about the drug testing process and what to expect.',
    duration: '18 min',
    difficulty: 'intermediate',
    icon: Users,
    color: 'from-green-500 to-green-600',
    completed: false,
    topics: ['Sample Collection', 'Testing Procedures', 'Whereabouts Program', 'Biological Passport']
  },
  {
    id: 'tue',
    title: 'Therapeutic Use Exemptions',
    description: 'Understand when and how to apply for medical exemptions.',
    duration: '12 min',
    difficulty: 'intermediate',
    icon: Heart,
    color: 'from-purple-500 to-purple-600',
    completed: false,
    topics: ['What is a TUE?', 'Application Process', 'Criteria for Approval', 'Retroactive TUEs']
  },
  {
    id: 'consequences',
    title: 'Consequences of Doping',
    description: 'Learn about the sanctions and long-term effects of doping violations.',
    duration: '16 min',
    difficulty: 'advanced',
    icon: Scale,
    color: 'from-orange-500 to-orange-600',
    completed: false,
    topics: ['Sanctions and Bans', 'Health Risks', 'Impact on Career', 'Legal Consequences']
  },
  {
    id: 'clean-sport',
    title: 'Promoting Clean Sport',
    description: 'Discover how you can be an advocate for clean sport in your community.',
    duration: '14 min',
    difficulty: 'beginner',
    icon: Trophy,
    color: 'from-yellow-500 to-yellow-600',
    completed: false,
    topics: ['Being a Role Model', 'Speaking Up', 'Educational Outreach', 'Supporting Clean Athletes']
  }
];

const Education: React.FC = () => {
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const completedModules = EDUCATION_MODULES.filter(module => module.completed).length;
  const progressPercentage = (completedModules / EDUCATION_MODULES.length) * 100;

  if (selectedModule) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => setSelectedModule(null)}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
          Back to Modules
        </button>

        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          {/* Module Header */}
          <div className={`bg-gradient-to-r ${selectedModule.color} p-8 text-white`}>
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <selectedModule.icon className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{selectedModule.title}</h1>
                <p className="opacity-90">{selectedModule.description}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>{selectedModule.duration}</span>
              </div>
              <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full">
                {selectedModule.difficulty}
              </span>
              {selectedModule.completed && (
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>Completed</span>
                </div>
              )}
            </div>
          </div>

          {/* Module Content */}
          <div className="p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">What You'll Learn</h2>
            
            <div className="space-y-4 mb-8">
              {selectedModule.topics.map((topic, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                  </div>
                  <span className="text-gray-700">{topic}</span>
                </div>
              ))}
            </div>

            {/* Start Learning Button */}
            <div className="text-center">
              <button className={`inline-flex items-center px-8 py-4 bg-gradient-to-r ${selectedModule.color} text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200`}>
                <PlayCircle className="h-5 w-5 mr-2" />
                {selectedModule.completed ? 'Review Module' : 'Start Learning'}
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-8 bg-blue-50 rounded-lg p-6">
              <h3 className="font-semibold text-blue-900 mb-2">💡 Learning Tip</h3>
              <p className="text-blue-800 text-sm">
                Take notes as you go through each section. After completing this module, 
                test your knowledge with our interactive quiz to earn points and badges!
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-full p-3">
            <BookOpen className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Anti-Doping Education</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Comprehensive learning modules designed to help you understand anti-doping rules, 
          procedures, and the importance of clean sport.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Your Progress</h2>
          <span className="text-sm text-gray-600">{completedModules}/{EDUCATION_MODULES.length} modules completed</span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div 
            className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{completedModules}</div>
            <div className="text-sm text-blue-700">Completed</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{EDUCATION_MODULES.length - completedModules}</div>
            <div className="text-sm text-green-700">Remaining</div>
          </div>
          <div className="text-center p-3 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{Math.round(progressPercentage)}%</div>
            <div className="text-sm text-purple-700">Complete</div>
          </div>
        </div>
      </div>

      {/* Module Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EDUCATION_MODULES.map((module) => {
          const Icon = module.icon;
          return (
            <div 
              key={module.id}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer group"
              onClick={() => setSelectedModule(module)}
            >
              {/* Module Header */}
              <div className={`bg-gradient-to-r ${module.color} p-6 relative`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-white bg-opacity-20 rounded-lg p-3">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  {module.completed && (
                    <CheckCircle className="h-6 w-6 text-white" />
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{module.title}</h3>
                <p className="text-white opacity-90 text-sm">{module.description}</p>
              </div>

              {/* Module Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{module.duration}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(module.difficulty)}`}>
                    {module.difficulty}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  {module.topics.slice(0, 3).map((topic, index) => (
                    <div key={index} className="text-sm text-gray-600 flex items-center">
                      <div className="w-2 h-2 bg-gray-300 rounded-full mr-3 flex-shrink-0"></div>
                      {topic}
                    </div>
                  ))}
                  {module.topics.length > 3 && (
                    <div className="text-sm text-gray-500">
                      +{module.topics.length - 3} more topics
                    </div>
                  )}
                </div>

                <button className="w-full flex items-center justify-center py-3 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg font-medium transition-colors group-hover:bg-blue-50 group-hover:text-blue-600">
                  <PlayCircle className="h-4 w-4 mr-2" />
                  {module.completed ? 'Review' : 'Start Learning'}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Call to Action */}
      <div className="mt-12 bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl border border-gray-200 p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Become a Clean Sport Champion?</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Complete all modules to earn the Clean Champion badge and help promote integrity in sport. 
          Each completed module brings you closer to mastering anti-doping knowledge.
        </p>
        <div className="flex items-center justify-center space-x-4">
          <Trophy className="h-8 w-8 text-yellow-500" />
          <span className="text-lg font-semibold text-gray-700">Clean Champion Badge Available</span>
        </div>
      </div>
    </div>
  );
};

export default Education;