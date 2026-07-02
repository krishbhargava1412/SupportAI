'use client';
import { useAuthStore } from '@/store/auth';
import LoginForm from '@/features/auth/LoginForm';
import ChatWidget from '@/features/chat/ChatWidget';
import { LayoutDashboard, Users, MessageSquare, Settings, LogOut } from 'lucide-react';

export default function Home() {
  const { isAuthenticated, logout, user } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <main className="flex-1 flex items-center justify-center p-4 bg-gray-50">
        <LoginForm />
      </main>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">SupportAI</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-xl font-medium transition-colors">
            <LayoutDashboard size={20} />
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-xl font-medium transition-colors">
            <MessageSquare size={20} />
            Conversations
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-xl font-medium transition-colors">
            <Users size={20} />
            Customers
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-xl font-medium transition-colors">
            <Settings size={20} />
            Settings
          </a>
        </nav>
        
        <div className="p-4 border-t border-gray-200">
          <button 
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl font-medium transition-colors"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-gray-200 px-8 py-5 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Dashboard Overview</h2>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
              {user?.email?.[0].toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{user?.email}</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>
        </header>
        
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-gray-500 text-sm font-medium mb-2">Total Tickets</h3>
              <p className="text-3xl font-bold text-gray-900">1,248</p>
              <span className="text-green-500 text-sm font-medium flex items-center mt-2">
                +12% from last week
              </span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-gray-500 text-sm font-medium mb-2">AI Deflection Rate</h3>
              <p className="text-3xl font-bold text-gray-900">68%</p>
              <span className="text-green-500 text-sm font-medium flex items-center mt-2">
                +5% from last week
              </span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-gray-500 text-sm font-medium mb-2">Active Agents</h3>
              <p className="text-3xl font-bold text-gray-900">24</p>
              <span className="text-gray-500 text-sm font-medium flex items-center mt-2">
                Currently online
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="flex flex-col gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    JS
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h4 className="font-medium text-gray-900">John Smith</h4>
                      <span className="text-xs text-gray-500">2 mins ago</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">I'm having trouble logging into my account. It says invalid password.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Floating Chat Widget for Demo purposes */}
      <ChatWidget workspaceId="demo-workspace" />
    </div>
  );
}
