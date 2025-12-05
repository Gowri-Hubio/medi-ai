import { HistoryItem, FeedbackItem } from "../types";

// Helper to get the current user's email for isolating data
const getCurrentUserEmail = (): string => {
  try {
    const userStr = localStorage.getItem('mediguide_current_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      return user.email || 'guest';
    }
  } catch (e) {
    console.error("Error reading user from storage", e);
  }
  return 'guest';
};

const getHistoryKey = () => `mediguide_history_${getCurrentUserEmail()}`;
const FEEDBACK_KEY = 'mediguide_feedback'; // Feedback is global/admin facing usually

export const saveHistory = (symptoms: string, condition: string) => {
  const key = getHistoryKey();
  const history: HistoryItem[] = JSON.parse(localStorage.getItem(key) || '[]');
  const newItem: HistoryItem = {
    id: Date.now().toString(),
    symptoms,
    condition,
    timestamp: new Date().toISOString()
  };
  localStorage.setItem(key, JSON.stringify([newItem, ...history]));
};

export const getHistory = (): HistoryItem[] => {
  const key = getHistoryKey();
  return JSON.parse(localStorage.getItem(key) || '[]');
};

export const deleteHistoryItem = (id: string) => {
  const key = getHistoryKey();
  const history: HistoryItem[] = JSON.parse(localStorage.getItem(key) || '[]');
  const newHistory = history.filter(item => item.id !== id);
  localStorage.setItem(key, JSON.stringify(newHistory));
};

export const saveFeedback = (rating: number, comment: string) => {
  const feedback: FeedbackItem[] = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || '[]');
  const newItem: FeedbackItem = {
    id: Date.now().toString(),
    rating,
    comment,
    timestamp: new Date().toISOString()
  };
  localStorage.setItem(FEEDBACK_KEY, JSON.stringify([newItem, ...feedback]));
};