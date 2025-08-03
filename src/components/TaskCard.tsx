import React from 'react';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface TaskCardProps {
  title: string;
  description: string;
  status: 'pending' | 'completed' | 'overdue';
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
}

export const TaskCard: React.FC<TaskCardProps> = ({ title, description, status, dueDate, priority }) => {
  const getStatusIcon = () => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-400" />;
    }
  };

  const getPriorityColor = () => {
    switch (priority) {
      case 'high':
        return 'border-red-500/50 hover:border-red-400/70';
      case 'medium':
        return 'border-yellow-500/50 hover:border-yellow-400/70';
      default:
        return 'border-green-500/50 hover:border-green-400/70';
    }
  };

  return (
    <div className={`bg-gray-900/60 backdrop-blur-sm border rounded-xl p-4 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] ${getPriorityColor()}`}>
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-gray-100 font-semibold text-sm">{title}</h3>
        {getStatusIcon()}
      </div>
      
      <p className="text-gray-400 text-xs mb-3 leading-relaxed">{description}</p>
      
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">{dueDate}</span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          priority === 'high' 
            ? 'bg-red-900/50 text-red-300' 
            : priority === 'medium'
            ? 'bg-yellow-900/50 text-yellow-300'
            : 'bg-green-900/50 text-green-300'
        }`}>
          {priority}
        </span>
      </div>
    </div>
  );
};