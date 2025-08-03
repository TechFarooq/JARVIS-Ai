import React, { useState, useEffect } from 'react';

import { AssistantAvatar } from './components/AssistantAvatar';
import { ChatMessage } from './components/ChatMessage';
import { TaskCard } from './components/TaskCard';
import { TaskModal } from './components/TaskModal';
import { VoiceInput } from './components/VoiceInput';
import { Dashboard } from './components/Dashboard';
import { MessageSquare, BarChart3, CheckSquare, Settings, Plus, Send } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
}

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'completed' | 'overdue';
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
}

function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'dashboard' | 'tasks'>('chat');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Good evening, sir. J.A.R.V.I.S. is online and ready to assist. How may I help you today?',
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isAssistantActive, setIsAssistantActive] = useState(true);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Review Project Proposal',
      description: 'Analyze the technical specifications and provide feedback',
      status: 'pending',
      dueDate: 'Today, 6:00 PM',
      priority: 'high'
    },
    {
      id: '2',
      title: 'Update Security Protocols',
      description: 'Implement new encryption standards for data protection',
      status: 'completed',
      dueDate: 'Yesterday',
      priority: 'medium'
    },
    {
      id: '3',
      title: 'Team Meeting Preparation',
      description: 'Prepare agenda and presentation materials',
      status: 'overdue',
      dueDate: '2 days ago',
      priority: 'high'
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAssistantActive(prev => !prev);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate AI response
    setTimeout(() => {
      const responseMap: Record<string, string> = {
        "jarvis": "Hello sir, how can I assist you today?",
          "what's my schedule for today": "Sir, you have a gym session at 6 AM, project debugging at 10 AM",
        "what's the weather like in chennai": "Currently in Chennai: 32°C, hot and humid. Maybe skip the blazer today, sir.",
        "turn on focus mode for the next 30 minutes": "Focus mode activated. Notifications silenced for 30 minutes.",
        "tell me a motivational quote": "Success is not final, failure is not fatal: It is the courage to continue that counts.",
        "open my task list for the week": "You have 12 tasks this week, 4 of which are high priority.",
        "what's the weather like in mumbai": "Currently in Mumbai: 31°C, partly cloudy with a slight chance of rain in the evening.",
        "summarize my last meeting notes": "Summary: Q3 goals discussed, timelines aligned, and tasks delegated.",
        "draft an email to my manager": "Certainly. What would you like the subject and body to say?",
        "what's the latest update on project orion": "Project Orion is in Phase 3. The prototype passed QA. Two blockers remain."
      };

      const normalized = inputMessage.toLowerCase().trim();
      const response = responseMap[normalized] || "I'm sorry, I don't have an answer for that yet.";

      // ✅ Speak the response aloud
      const utterance = new SpeechSynthesisUtterance(response);
      window.speechSynthesis.speak(utterance);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 1500);
  }; // <-- This closing brace was missing

  const handleCreateTask = (taskData: {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    dueDate: string;
  }) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: taskData.title,
      description: taskData.description,
      status: 'pending',
      dueDate: taskData.dueDate,
      priority: taskData.priority
    };

    setTasks(prev => [newTask, ...prev]);

    // Add a confirmation message to chat
    const confirmationMessage: Message = {
      id: Date.now().toString(),
      text: `Task "${taskData.title}" has been created successfully, sir. I've added it to your task list with ${taskData.priority} priority.`,
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, confirmationMessage]);
  };

  const handleVoiceInput = (text: string) => {
    setInputMessage(text);
    setTimeout(() => handleSendMessage(), 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const navItems = [
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-950 text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent pointer-events-none" />
      <div className="fixed inset-0 bg-[conic-gradient(from_180deg_at_50%_50%,_var(--tw-gradient-stops))] from-transparent via-red-950/10 to-transparent pointer-events-none" />
      
      {/* Header */}
      <header className="relative z-10 border-b border-red-600/20 bg-black/40 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <AssistantAvatar isActive={isAssistantActive} />
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                  J.A.R.V.I.S.
                </h1>
                <p className="text-xs text-gray-400">Just A Rather Very Intelligent System</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 rounded-full bg-green-900/50 border border-green-500/30">
                <span className="text-xs text-green-400">● Online</span>
              </div>
              <button className="p-2 rounded-lg bg-gray-800/60 border border-gray-600/50 hover:border-red-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]">
                <Settings className="w-4 h-4 text-gray-400 hover:text-red-400 transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Navigation Sidebar */}
        <nav className="w-64 border-r border-red-600/20 bg-black/40 backdrop-blur-xl p-4">
          <div className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeTab === item.id
                    ? 'bg-red-600/20 border border-red-500/50 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.2)]'
                    : 'hover:bg-gray-800/60 hover:border-gray-600/50 border border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 p-4 rounded-xl bg-red-950/20 border border-red-600/30">
            <h3 className="text-sm font-semibold text-red-400 mb-2">System Status</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">CPU Usage</span>
                <span className="text-green-400">23%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Memory</span>
                <span className="text-yellow-400">67%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Network</span>
                <span className="text-green-400">Stable</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          {activeTab === 'chat' && (
            <>
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <ChatMessage
                    key={message.id}
                    message={message.text}
                    isUser={message.isUser}
                    timestamp={message.timestamp}
                  />
                ))}
              </div>

              {/* Chat Input */}
              <div className="border-t border-red-600/20 bg-black/40 backdrop-blur-xl p-6">
                <div className="flex items-end gap-4">
                  <div className="flex-1 relative">
                    <textarea
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask J.A.R.V.I.S. anything..."
                      className="w-full px-4 py-3 bg-gray-900/60 border border-gray-600/50 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:border-red-500/50 focus:shadow-[0_0_20px_rgba(239,68,68,0.2)] transition-all duration-300 resize-none min-h-[48px] max-h-32"
                      rows={1}
                    />
                  </div>
                  <VoiceInput onVoiceInput={handleVoiceInput} />
                  <button
                    onClick={handleSendMessage}
                    className="p-3 bg-red-600 hover:bg-red-700 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(239,68,68,0.4)] hover:scale-105"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'dashboard' && (
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                    System Dashboard
                  </h2>
                  <Dashboard
                    tasksCompleted={12}
                    tasksPending={5}
                    upcomingEvents={8}
                    efficiency={94}
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-900/60 backdrop-blur-sm border border-red-600/30 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-red-400 mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                      {['Task "Review Proposal" completed', 'New message received', 'System optimization completed', 'Security scan finished'].map((activity, index) => (
                        <div key={index} className="flex items-center gap-3 text-sm">
                          <div className="w-2 h-2 bg-red-500 rounded-full" />
                          <span className="text-gray-300">{activity}</span>
                          <span className="text-gray-500 ml-auto">{index + 1}m ago</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-900/60 backdrop-blur-sm border border-red-600/30 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-red-400 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Create Task', 'Schedule Meeting', 'Run Diagnostics', 'Generate Report'].map((action, index) => (
                        <button
                          key={index}
                          className="p-3 bg-gray-800/60 border border-gray-600/50 rounded-lg text-sm text-gray-300 hover:border-red-500/50 hover:text-red-400 transition-all duration-300 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                  Task Management
                </h2>
                <button
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                  onClick={() => setIsTaskModalOpen(true)}
                >
                  <Plus className="w-4 h-4" />
                  <span>New Task</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    title={task.title}
                    description={task.description}
                    status={task.status}
                    dueDate={task.dueDate}
                    priority={task.priority}
                  />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Task Creation Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onCreateTask={handleCreateTask}
        />
    </div>
  );
}

export default App;