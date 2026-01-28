
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Sparkles, X, Minimize2, MoreVertical } from 'lucide-react';
import { chatWithCRM } from '../services/geminiService';
import { Lead, CRMTask, Deal } from '../types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AIChatAssistantProps {
  leads: Lead[];
  tasks: CRMTask[];
  deals: Deal[];
  onClose: () => void;
}

const AIChatAssistant: React.FC<AIChatAssistantProps> = ({ leads, tasks, deals, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your CRM Intelligence assistant. How can I help you optimize your sales workflow today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await chatWithCRM(userMsg, { leads, tasks, deals });
      setMessages(prev => [...prev, { role: 'assistant', content: response || "I'm sorry, I couldn't process that request." }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', content: "Error connecting to AI. Please verify your data connectivity." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border border-[#E5E7EB] shadow-2xl rounded-lg overflow-hidden animate-in slide-in-from-bottom-4 duration-300 w-full max-w-full">
      <div className="bg-white px-4 md:px-5 py-3 md:py-4 border-b border-[#E5E7EB] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#111827] rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold truncate">CRM Intelligence</h3>
            <p className="text-[10px] text-green-600 font-bold uppercase tracking-widest">Active Insight</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onClose} className="p-1.5 text-[#9CA3AF] hover:text-[#111827] hover:bg-[#F3F4F6] rounded-md transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-[#F9FAFB]/30">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[90%] md:max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex-shrink-0 flex items-center justify-center border border-[#E5E7EB] bg-white ${msg.role === 'user' ? 'text-[#2563EB]' : 'text-[#6B7280]'}`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </div>
              <div className={`p-3 md:p-4 rounded-lg text-sm leading-relaxed border shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-[#111827] text-white border-[#111827]' 
                  : 'bg-white text-[#111827] border-[#E5E7EB]'
              }`}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-white border border-[#E5E7EB] p-3 md:p-4 rounded-lg flex gap-1">
                <span className="w-1.5 h-1.5 bg-[#9CA3AF] rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-[#9CA3AF] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-[#9CA3AF] rounded-full animate-bounce [animation-delay:0.4s]"></span>
             </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-[#E5E7EB]">
        <div className="relative group">
          <input
            type="text"
            placeholder="Query database..."
            className="w-full pl-4 pr-12 py-2.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-md focus:ring-1 focus:ring-[#2563EB] focus:outline-none text-sm transition-all"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-[#111827] text-white rounded-md hover:bg-black transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
          {["Hot leads?", "Pipeline summary", "Next actions"].map(chip => (
             <button 
              key={chip} 
              onClick={() => setInput(chip)}
              className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest bg-white border border-[#E5E7EB] px-2.5 py-1 rounded-full hover:bg-[#F3F4F6] transition-all whitespace-nowrap"
             >
               {chip}
             </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIChatAssistant;
