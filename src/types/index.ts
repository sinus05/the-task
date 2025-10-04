export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  topicId: string;
  subtasks: Subtask[];
  createdAt: Date;
  completedAt?: Date;
}

export interface Topic {
  id: string;
  name: string;
  color?: string;
  createdAt: Date;
}

export interface AppData {
  topics: Topic[];
  tasks: Task[];
  archivedTasks: Task[];
}

export type TaskStatus = 'active' | 'completed' | 'archived';

