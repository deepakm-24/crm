
import React, { useState } from 'react';
import { generateEmail } from '../services/geminiService';
import { Sparkles, Send, Trash2, RotateCcw, Search, Inbox, Star, SendHorizontal, Archive, AlertCircle, Trash, Plus, Menu, X, CheckCircle2 } from 'lucide-react';

const EmailComposer: React.FC = () => {
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleAiGenerate = async () => {
    if (!recipient) {
      alert("Please enter a recipient or company context.");
      return;
    }

    setIsGenerating(true);
    try {
      const draft = await generateEmail({
        type: 'follow-up',
        recipientName: recipient,
        company: 'SmartCRM User',
        extraContext: body || 'Following up on our previous discussion about enterprise software.'
      });
      setBody(draft || '');
      setSubject(`Follow-up: SmartCRM Opportunity`);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSend = () => {
    if (!recipient || !subject || !body) {
      alert("Please fill in all fields.");
      return;
    }
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      setRecipient('');
      setSubject('');
      setBody('');
    }, 3000);
  };

  const handleClear = () => {
    setRecipient('');
    setSubject('');
    setBody('');
  };

  return (
    <div className="flex h-full bg-white relative">
      {/* Email Sidebar */}
      <div className={`fixed lg:static inset-y-0 left-0 w-64 border-r border-[#f1f5f9] bg-[#fcfcfd] p-4 flex flex-col gap-6 z-30 transition-transform duration-300 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between">
           <h3 className="text-xl font-black text-[#0f172a]">Emails</h3>
           <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1">
             <X className="w-5 h-5 text-gray-400" />
           </button>
        </div>

        <div className="space-y-1">
          <NavItem icon={<Inbox className="w-4 h-4" />} label="All Mails" count={21} active />
          <NavItem icon={<Star className="w-4 h-4" />} label="Favourites" count={2} />
          <NavItem icon={<SendHorizontal className="w-4 h-4" />} label="Sent" count={8} />
          <NavItem icon={<Archive className="w-4 h-4" />} label="Archived" count={24} />
          <NavItem icon={<AlertCircle className="w-4 h-4" />} label="Spam" count={15} />
          <NavItem icon={<Trash className="w-4 h-4" />} label="Trash" count={28} />
        </div>

        <div className="mt-4">
           <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Label</p>
              <Plus className="w-3 h-3 text-gray-400" />
           </div>
           <div className="space-y-1">
             <LabelItem color="bg-blue-500" label="Projects" />
             <LabelItem color="bg-red-500" label="Customers" />
             <LabelItem color="bg-orange-500" label="Companies" />
           </div>
        </div>
      </div>

      {isSidebarOpen && <div className="fixed inset-0 bg-black/10 z-20 lg:hidden" onClick={() => setIsSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-w-0">
        <div className="p-4 md:p-6 border-b border-[#f1f5f9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
             <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 border border-gray-100 rounded-lg hover:bg-gray-50">
               <Menu className="w-4 h-4 text-gray-400" />
             </button>
             <div className="flex items-center gap-2">
               <button onClick={handleClear} className="p-2 border border-gray-100 rounded-lg hover:bg-gray-50" title="Clear Draft"><RotateCcw className="w-4 h-4 text-gray-400" /></button>
               <button onClick={handleClear} className="p-2 border border-gray-100 rounded-lg hover:bg-gray-50 text-red-500" title="Delete Draft"><Trash2 className="w-4 h-4" /></button>
             </div>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button 
              onClick={handleAiGenerate}
              disabled={isGenerating}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-100 disabled:opacity-50"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
              {isGenerating ? 'AI Writing...' : 'Magic Write'}
            </button>
            <button 
              onClick={handleSend}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2 bg-[#0f172a] text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              Send
            </button>
          </div>
        </div>

        <div className="p-4 md:p-8 space-y-6 flex-1 overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-center border-b border-[#f1f5f9] pb-4">
              <span className="text-xs font-bold text-gray-400 w-12 sm:w-16 uppercase tracking-widest">To</span>
              <input 
                type="text" 
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="search contacts..."
                className="flex-1 text-sm bg-transparent border-none focus:ring-0 font-medium placeholder:text-gray-300"
              />
            </div>
            <div className="flex items-center border-b border-[#f1f5f9] pb-4">
              <span className="text-xs font-bold text-gray-400 w-12 sm:w-16 uppercase tracking-widest">Subject</span>
              <input 
                type="text" 
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Add subject"
                className="flex-1 text-sm bg-transparent border-none focus:ring-0 font-bold placeholder:text-gray-300"
              />
            </div>
          </div>

          <div className="flex-1 relative min-h-[300px]">
            <textarea 
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full h-full bg-transparent border-none focus:ring-0 text-sm leading-relaxed resize-none p-0 text-gray-600"
              placeholder="Write your message here..."
            />
            {!body && (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
                 <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-100">
                    <Sparkles className="w-6 h-6 text-gray-200" />
                 </div>
                 <p className="text-xs font-bold text-gray-300 uppercase tracking-widest">Use AI to generate professional drafts</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-8 right-8 bg-[#111827] text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-in slide-in-from-right-10 duration-300 z-[100]">
           <CheckCircle2 className="text-green-500 w-5 h-5" />
           <p className="text-sm font-medium">Email sent successfully to {recipient}</p>
        </div>
      )}
    </div>
  );
};

const NavItem = ({ icon, label, count, active }: any) => (
  <button className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all ${active ? 'bg-white shadow-sm border border-[#f1f5f9] text-[#0f172a]' : 'text-gray-400 hover:text-gray-900'}`}>
     <div className="flex items-center gap-3">
        {icon}
        <span>{label}</span>
     </div>
     <span className="text-[10px] text-gray-400">{count}</span>
  </button>
);

const LabelItem = ({ color, label }: any) => (
  <button className="w-full flex items-center gap-3 px-3 py-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors">
     <div className={`w-2 h-2 rounded-full ${color}`}></div>
     <span>{label}</span>
  </button>
);

export default EmailComposer;
