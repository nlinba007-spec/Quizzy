import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle expired/invalid tokens globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login'; // redirect to login
    }
    return Promise.reject(error);
  }
);

export interface User {
  id: number;
  name: string;
  email: string;
  points: number;
  level: number;
  streak: number;
  badges?: Badge[];
}

export interface Badge {
  id: number;
  name: string;
  description: string;
  icon: string;
  category: string;
  requirement: number;
  earned?: boolean;
}

export interface Quiz {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  question_count?: number;
  questions?: Question[];
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correct_answer: number;
  explanation: string;
  points: number;
}

export interface LeaderboardEntry {
  rank: number;
  id: number;
  name: string;
  points: number;
  level: number;
  streak: number;
  is_current_user: boolean;
}

export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post('/login', { email, password });
    const data = response.data;
    if (data.token) {
      localStorage.setItem('token', data.token);
    }
    return data;
  },
  
  register: async (name: string, email: string, password: string) => {
    const response = await api.post('/register', { name, email, password });
    return response.data;
  },
  
  getProfile: async (): Promise<User> => {
    const response = await api.get('/user/profile');
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  },
};

export const quizAPI = {
  getQuizzes: async (): Promise<Quiz[]> => {
    const response = await api.get('/quizzes');
    return response.data;
  },
  
  getQuiz: async (quizId: number): Promise<Quiz> => {
    const response = await api.get(`/quiz/${quizId}`);
    return response.data;
  },
  
  submitQuiz: async (quizId: number, answers: number[]) => {
    const response = await api.post(`/quiz/${quizId}/submit`, { answers });
    return response.data;
  },
};

export const leaderboardAPI = {
  getLeaderboard: async (): Promise<LeaderboardEntry[]> => {
    const response = await api.get('/leaderboard');
    return response.data;
  },
};

export const badgeAPI = {
  getBadges: async (): Promise<Badge[]> => {
    const response = await api.get('/badges');
    return response.data;
  },
};

export default api;
