import React, { useState, useEffect } from 'react';
import { Trophy, CheckCircle, XCircle, Clock, ArrowRight, RotateCcw, Star } from 'lucide-react';
import { User, QuizQuestion } from '../App';

interface QuizProps {
  user: User;
  onPointsEarned: (points: number) => void;
  onNavigate: (view: string) => void;
}

const SAMPLE_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What does WADA stand for?',
    options: [
      'World Anti-Doping Agency',
      'World Athletic Drug Association',
      'World Association of Drug Athletes',
      'World Anti-Drug Athletics'
    ],
    correctAnswer: 0,
    explanation: 'WADA stands for World Anti-Doping Agency, the international organization that monitors and coordinates the fight against doping in sport.',
    category: 'Basics',
    difficulty: 'easy',
    points: 10
  },
  {
    id: 'q2',
    question: 'Which of the following is considered a prohibited substance?',
    options: [
      'Caffeine in small amounts',
      'Anabolic steroids',
      'Sports drinks',
      'Protein supplements'
    ],
    correctAnswer: 1,
    explanation: 'Anabolic steroids are prohibited substances that enhance performance artificially. They are banned both in-competition and out-of-competition.',
    category: 'Prohibited Substances',
    difficulty: 'medium',
    points: 15
  },
  {
    id: 'q3',
    question: 'What is the minimum period for whereabouts violations that can lead to an anti-doping rule violation?',
    options: [
      '6 months',
      '9 months',
      '12 months',
      '18 months'
    ],
    correctAnswer: 2,
    explanation: 'Three whereabouts failures within a 12-month period constitutes an anti-doping rule violation.',
    category: 'Testing Process',
    difficulty: 'hard',
    points: 20
  },
  {
    id: 'q4',
    question: 'What should an athlete do if they need to take prescribed medication?',
    options: [
      'Take it without worrying',
      'Check if it requires a TUE (Therapeutic Use Exemption)',
      'Only take it during off-season',
      'Ask their coach for permission'
    ],
    correctAnswer: 1,
    explanation: 'Athletes should check if their prescribed medication requires a TUE and apply for one if necessary before taking the medication.',
    category: 'TUE Process',
    difficulty: 'medium',
    points: 15
  },
  {
    id: 'q5',
    question: 'Which principle is fundamental to clean sport?',
    options: [
      'Winning at all costs',
      'Fair play and integrity',
      'Using any legal supplement',
      'Following team decisions only'
    ],
    correctAnswer: 1,
    explanation: 'Fair play and integrity are the fundamental principles of clean sport, ensuring all athletes compete on a level playing field.',
    category: 'Values',
    difficulty: 'easy',
    points: 10
  }
];

const Quiz: React.FC<QuizProps> = ({ user, onPointsEarned, onNavigate }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [answers, setAnswers] = useState<{ questionId: string; correct: boolean; points: number }[]>([]);

  const currentQuestion = SAMPLE_QUESTIONS[currentQuestionIndex];

  useEffect(() => {
    if (timeRemaining > 0 && !showExplanation && !quizCompleted) {
      const timer = setTimeout(() => setTimeRemaining(timeRemaining - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0 && !showExplanation) {
      handleAnswer(-1); // Time out
    }
  }, [timeRemaining, showExplanation, quizCompleted]);

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    const pointsEarned = isCorrect ? currentQuestion.points + Math.max(0, timeRemaining) : 0;
    
    if (isCorrect) {
      setScore(score + 1);
      setTotalPoints(totalPoints + pointsEarned);
    }

    setAnswers([...answers, {
      questionId: currentQuestion.id,
      correct: isCorrect,
      points: pointsEarned
    }]);

    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < SAMPLE_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setTimeRemaining(30);
    } else {
      setQuizCompleted(true);
      onPointsEarned(totalPoints);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setQuizCompleted(false);
    setScore(0);
    setTotalPoints(0);
    setTimeRemaining(30);
    setAnswers([]);
  };

  if (quizCompleted) {
    const percentage = Math.round((score / SAMPLE_QUESTIONS.length) * 100);
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center">
          <div className="mb-6">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mb-4">
              <Trophy className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Quiz Completed! 🎉</h2>
            <p className="text-gray-600">Great job on completing the anti-doping quiz!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="text-2xl font-bold text-blue-600 mb-1">{score}/{SAMPLE_QUESTIONS.length}</div>
              <div className="text-sm text-blue-700">Questions Correct</div>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <div className="text-2xl font-bold text-green-600 mb-1">{percentage}%</div>
              <div className="text-sm text-green-700">Accuracy</div>
            </div>
            <div className="bg-yellow-50 rounded-xl p-6">
              <div className="text-2xl font-bold text-yellow-600 mb-1">{totalPoints}</div>
              <div className="text-sm text-yellow-700">Points Earned</div>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {SAMPLE_QUESTIONS.map((question, index) => {
              const answer = answers[index];
              return (
                <div key={question.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      answer.correct ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {answer.correct ? 
                        <CheckCircle className="h-5 w-5 text-green-600" /> : 
                        <XCircle className="h-5 w-5 text-red-600" />
                      }
                    </div>
                    <span className="text-sm text-gray-700">Question {index + 1}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm font-medium text-gray-700">{answer.points} pts</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={restartQuiz}
              className="flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              <RotateCcw className="h-5 w-5 mr-2" />
              Retake Quiz
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center justify-center px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Progress Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Anti-Doping Quiz</h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-red-50 px-3 py-2 rounded-lg">
              <Clock className="h-4 w-4 text-red-600" />
              <span className={`text-sm font-medium ${timeRemaining <= 10 ? 'text-red-600' : 'text-gray-700'}`}>
                {timeRemaining}s
              </span>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
          <div 
            className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / SAMPLE_QUESTIONS.length) * 100}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600">
          Question {currentQuestionIndex + 1} of {SAMPLE_QUESTIONS.length} • {currentQuestion.category} • {currentQuestion.difficulty}
        </p>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {currentQuestion.points} points
            </span>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
              currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
              currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {currentQuestion.difficulty}
            </span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">{currentQuestion.question}</h2>
          
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              let buttonClass = 'w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ';
              
              if (showExplanation) {
                if (index === currentQuestion.correctAnswer) {
                  buttonClass += 'border-green-500 bg-green-50 text-green-800 cursor-default';
                } else if (index === selectedAnswer) {
                  buttonClass += 'border-red-500 bg-red-50 text-red-800 cursor-default';
                } else {
                  buttonClass += 'border-gray-200 bg-gray-50 text-gray-500 cursor-default';
                }
              } else {
                buttonClass += 'border-gray-200 hover:border-blue-300 hover:bg-blue-50 cursor-pointer';
              }

              return (
                <button
                  key={index}
                  onClick={() => !showExplanation && handleAnswer(index)}
                  disabled={showExplanation}
                  className={buttonClass}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showExplanation && index === currentQuestion.correctAnswer && (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    )}
                    {showExplanation && index === selectedAnswer && index !== currentQuestion.correctAnswer && (
                      <XCircle className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {showExplanation && (
          <div className="border-t border-gray-200 pt-6">
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h3 className="font-medium text-blue-900 mb-2">Explanation</h3>
              <p className="text-blue-800 text-sm">{currentQuestion.explanation}</p>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                {selectedAnswer === currentQuestion.correctAnswer ? (
                  <div className="flex items-center space-x-2 text-green-600">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">Correct!</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 text-red-600">
                    <XCircle className="h-5 w-5" />
                    <span className="font-medium">Incorrect</span>
                  </div>
                )}
                <div className="text-sm text-gray-600">
                  Score: {score}/{currentQuestionIndex + 1}
                </div>
              </div>
              
              <button
                onClick={nextQuestion}
                className="flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                {currentQuestionIndex < SAMPLE_QUESTIONS.length - 1 ? (
                  <>
                    Next Question
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                ) : (
                  'Finish Quiz'
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Current Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
          <div className="text-lg font-bold text-gray-900">{score}</div>
          <div className="text-xs text-gray-600">Correct</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
          <div className="text-lg font-bold text-gray-900">{totalPoints}</div>
          <div className="text-xs text-gray-600">Points</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
          <div className="text-lg font-bold text-gray-900">{Math.round((score / (currentQuestionIndex + (showExplanation ? 1 : 0))) * 100) || 0}%</div>
          <div className="text-xs text-gray-600">Accuracy</div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;