'use client';
import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { MessageSquare, X, Send } from 'lucide-react';

interface ChatWidgetProps {
  workspaceId: string;
}

interface ChatMessage {
  sender: 'customer' | 'ai' | 'agent';
  content: string;
}

export default function ChatWidget({ workspaceId }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (isOpen && !socket) {
      const newSocket = io(process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'http://localhost:8000', {
        path: '/ws/socket.io',
      });

      newSocket.on('connect', () => {
        newSocket.emit('join_room', { workspace_id: workspaceId, role: 'customer' });
      });

      newSocket.on('agent_message_received', (data) => {
        setMessages((prev) => [...prev, { sender: 'agent', content: data.message }]);
      });
      
      newSocket.on('ai_message', (data) => {
        setMessages((prev) => [...prev, { sender: 'ai', content: data.message }]);
      });

      setSocket(newSocket);
    }

    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [isOpen, workspaceId, socket]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !socket) return;

    setMessages((prev) => [...prev, { sender: 'customer', content: input }]);
    socket.emit('customer_message', { workspace_id: workspaceId, message: input });
    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen ? (
        <div className="w-80 h-96 bg-white border border-gray-200 rounded-xl shadow-2xl flex flex-col overflow-hidden transition-all">
          <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <h3 className="font-semibold">SupportAI Chat</h3>
            <button onClick={() => setIsOpen(false)} className="hover:bg-blue-700 p-1 rounded">
              <X size={18} />
            </button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col gap-3">
            {messages.length === 0 ? (
              <p className="text-gray-400 text-center text-sm mt-4">How can we help you today?</p>
            ) : (
              messages.map((msg, i) => (
                <div key={i} className={`max-w-[80%] rounded-lg p-3 text-sm ${msg.sender === 'customer' ? 'bg-blue-600 text-white self-end' : 'bg-white border text-gray-800 self-start'}`}>
                  {msg.content}
                </div>
              ))
            )}
          </div>
          
          <form onSubmit={sendMessage} className="p-3 border-t bg-white flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 p-2 text-sm border rounded-lg focus:outline-none focus:border-blue-600"
            />
            <button type="submit" className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Send size={16} />
            </button>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-blue-600 rounded-full text-white shadow-xl flex items-center justify-center hover:bg-blue-700 transition-transform hover:scale-105"
        >
          <MessageSquare size={24} />
        </button>
      )}
    </div>
  );
}
