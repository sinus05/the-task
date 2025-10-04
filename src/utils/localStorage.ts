import { AppData, Task, Topic } from '../types';

const STORAGE_KEY = 'the-task-data';

const defaultData: AppData = {
  topics: [],
  tasks: [],
  archivedTasks: [],
};

export const loadData = (): AppData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultData;
    
    const parsed = JSON.parse(stored);
    
    // Convert date strings back to Date objects
    const convertDates = (items: any[]) => 
      items.map(item => ({
        ...item,
        createdAt: new Date(item.createdAt),
        completedAt: item.completedAt ? new Date(item.completedAt) : undefined,
      }));
    
    return {
      topics: convertDates(parsed.topics || []),
      tasks: convertDates(parsed.tasks || []),
      archivedTasks: convertDates(parsed.archivedTasks || []),
    };
  } catch (error) {
    console.error('Failed to load data from localStorage:', error);
    return defaultData;
  }
};

export const saveData = (data: AppData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save data to localStorage:', error);
  }
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

