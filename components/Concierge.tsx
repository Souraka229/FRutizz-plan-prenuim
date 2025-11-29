import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToConcierge } from '../services/geminiService';
import { ChatMessage, ChatSender } from '../types';
import { Send, X, Bot, User } from 'lucide-react';

interface ConciergeProps {
  isOpen: boolean;
  onClose: () => void;
}

const Concierge: React.FC<ConciergeProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      text: "Wesh ! Bienvenue chez Frutizz Cotonou. T'as soif ou t'as faim ?",
      sender: ChatSender.AI,
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      sender: ChatSender.USER,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
        const history = messages.filter(m => m.id !== 'init').map(m => ({
            role: m.sender === ChatSender.USER ? 'user' as const : 'model' as const,
            parts: [{ text: m.text }]
        }));

      const responseText = await sendMessageToConcierge(userMsg.text, history);
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: ChatSender.AI,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-0 right-0 z-50 w-full md:w-[380px] h-[600px] max-h-[90vh] glass-panel flex flex-col font-body md:rounded-2xl md:mr-6 md:mb-6 overflow-hidden shadow-2xl animate-fade-in-up border-t md:border border-white/10">
      {/* Header */}
      <div className="bg-surface/90 border-b border-white/5 p-4 flex justify-between items-center backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="relative">
             <div className="w-10 h-10 bg-gradient-to-br from-primary to-green-600 rounded-full flex items-center justify-center text-black">
                <Bot size={20} />
             </div>
             <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-surface"></div>
          </div>
          <div>
            <h3 className="font-display text-white font-bold text-lg leading-tight">Frutizz Bot</h3>
            <p className="text-gray-500 text-xs font-medium">Assistant Cotonou</p>
          </div>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
          <X size={24} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-background/50 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === ChatSender.USER ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                msg.sender === ChatSender.USER
                  ? 'bg-primary text-black rounded-tr-none font-medium'
                  : 'bg-surface border border-white/5 text-gray-200 rounded-tl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-surface border border-white/5 p-4 rounded-2xl rounded-tl-none">
              <div className="flex gap-1.5">
                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-150"></div>
                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-300"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-surface/90 border-t border-white/5 backdrop-blur-md">
        <div className="relative flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Écris ton message..."
            className="flex-1 pl-4 pr-12 py-3.5 bg-background rounded-xl border border-white/10 text-white placeholder-gray-600 focus:border-primary focus:outline-none transition-colors text-sm"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-2 bg-primary text-black rounded-lg hover:bg-green-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Concierge;