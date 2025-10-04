import { useState, useEffect, useCallback } from 'react';
import { AppData, Task, Topic, Subtask } from '../types';
import { loadData, saveData, generateId } from '../utils/localStorage';

export const useAppData = () => {
  const [data, setData] = useState<AppData>(loadData);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const addTopic = useCallback((name: string) => {
    const newTopic: Topic = {
      id: generateId(),
      name,
      createdAt: new Date(),
    };
    
    setData(prev => ({
      ...prev,
      topics: [...prev.topics, newTopic],
    }));
    
    return newTopic;
  }, []);

  const deleteTopic = useCallback((topicId: string) => {
    setData(prev => ({
      ...prev,
      topics: prev.topics.filter(t => t.id !== topicId),
      tasks: prev.tasks.filter(t => t.topicId !== topicId),
      archivedTasks: prev.archivedTasks.filter(t => t.topicId !== topicId),
    }));
  }, []);

  const addTask = useCallback((title: string, topicId: string, description?: string) => {
    const newTask: Task = {
      id: generateId(),
      title,
      description,
      topicId,
      subtasks: [],
      createdAt: new Date(),
    };
    
    setData(prev => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
    }));
    
    return newTask;
  }, []);

  const updateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(task =>
        task.id === taskId ? { ...task, ...updates } : task
      ),
    }));
  }, []);

  const completeTask = useCallback((taskId: string) => {
    setData(prev => {
      const task = prev.tasks.find(t => t.id === taskId);
      if (!task) return prev;

      const completedTask = {
        ...task,
        completedAt: new Date(),
      };

      return {
        ...prev,
        tasks: prev.tasks.filter(t => t.id !== taskId),
        archivedTasks: [...prev.archivedTasks, completedTask],
      };
    });
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => t.id !== taskId),
    }));
  }, []);

  const addSubtask = useCallback((taskId: string, title: string) => {
    const newSubtask: Subtask = {
      id: generateId(),
      title,
      completed: false,
    };

    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(task =>
        task.id === taskId
          ? { ...task, subtasks: [...task.subtasks, newSubtask] }
          : task
      ),
    }));

    return newSubtask;
  }, []);

  const toggleSubtask = useCallback((taskId: string, subtaskId: string) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(task =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks.map(subtask =>
                subtask.id === subtaskId
                  ? { ...subtask, completed: !subtask.completed }
                  : subtask
              ),
            }
          : task
      ),
    }));
  }, []);

  const deleteSubtask = useCallback((taskId: string, subtaskId: string) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(task =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks.filter(s => s.id !== subtaskId),
            }
          : task
      ),
    }));
  }, []);

  const getTasksByTopic = useCallback((topicId: string) => {
    return data.tasks.filter(task => task.topicId === topicId);
  }, [data.tasks]);

  const getArchivedTasksByTopic = useCallback((topicId: string) => {
    return data.archivedTasks.filter(task => task.topicId === topicId);
  }, [data.archivedTasks]);

  return {
    data,
    addTopic,
    deleteTopic,
    addTask,
    updateTask,
    completeTask,
    deleteTask,
    addSubtask,
    toggleSubtask,
    deleteSubtask,
    getTasksByTopic,
    getArchivedTasksByTopic,
  };
};

