import React, { useEffect } from 'react';
import { Calendar, CheckSquare, Clock, TrendingUp } from 'lucide-react';
import { speechService } from '../components/lib/speech-service'; // adjust path as needed


interface DashboardProps {
  tasksCompleted: number;
  tasksPending: number;
  upcomingEvents: number;
  efficiency: number;
}

export const Dashboard: React.FC<DashboardProps> = ({
  tasksCompleted,
  tasksPending,
  upcomingEvents,
  efficiency
}) => {
  // JARVIS voice summary on mount
  useEffect(() => {
    speechService.speak(
      `Welcome back. You have completed ${tasksCompleted} tasks. 
      ${tasksPending} tasks remain. 
      ${upcomingEvents} upcoming events. 
      Current efficiency is ${efficiency} percent.`
    );
  }, [tasksCompleted, tasksPending, upcomingEvents, efficiency]);

  const stats = [
    {
      icon: CheckSquare,
      label: 'Tasks Completed',
      value: tasksCompleted,
      color: 'text-green-400',
      bgColor: 'bg-green-900/20',
      borderColor: 'border-green-500/30'
    },
    {
      icon: Clock,
      label: 'Tasks Pending',
      value: tasksPending,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
      borderColor: 'border-yellow-500/30'
    },
    {
      icon: Calendar,
      label: 'Upcoming Events',
      value: upcomingEvents,
      color: 'text-blue-400',
      bgColor: 'bg-blue-900/20',
      borderColor: 'border-blue-500/30'
    },
    {
      icon: TrendingUp,
      label: 'Efficiency',
      value: `${efficiency}%`,
      color: 'text-red-400',
      bgColor: 'bg-red-900/20',
      borderColor: 'border-red-500/30'
    }
  ];

  return (
    <div className="space-y-6">
      {/* AI Greeting */}
      <div className="text-center text-cyan-400 text-xl font-semibold tracking-wide">
        <span className="glow">🧠 Welcome back, sir. Here's your mission summary.</span>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`relative overflow-hidden ${stat.bgColor} ${stat.borderColor} border rounded-2xl p-5 shadow-inner shadow-cyan-700/20 transition-all duration-300 hover:scale-[1.03] group`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-full bg-black/30 backdrop-blur-md border border-white/10`}>
                <stat.icon className={`w-6 h-6 ${stat.color} drop-shadow`} />
              </div>
              <div>
                <p className="text-sm text-gray-300">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            </div>

            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-20 group-hover:opacity-40 transition">
              <div className="w-full h-full bg-gradient-to-br from-cyan-500/10 to-transparent animate-pulse" />
            </div>
          </div>
        ))}
      </div>

      {/* Efficiency Ring */}
      <div className="flex justify-center mt-6">
        <div className="relative w-40 h-40">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="70"
              stroke="#0f172a"
              strokeWidth="10"
              fill="none"
            />
            <circle
              cx="50%"
              cy="50%"
              r="70"
              stroke="#22d3ee"
              strokeWidth="10"
              fill="none"
              strokeDasharray="440"
              strokeDashoffset={440 - (440 * efficiency) / 100}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-cyan-300 font-bold text-2xl">
            {efficiency}%
          </div>
        </div>
      </div>
    </div>
  );
};
