export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'completed' | 'overdue';
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface SystemStatus {
  cpu: number;
  memory: number;
  network: 'stable' | 'unstable' | 'offline';
  uptime: string;
}

export interface DashboardStats {
  tasksCompleted: number;
  tasksPending: number;
  upcomingEvents: number;
  efficiency: number;
}