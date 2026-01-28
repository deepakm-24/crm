
import React, { useState } from 'react';
import { Lead, LeadStatus } from '../types';
import { 
  Plus, Search, Filter, MoreHorizontal, Sparkles, TrendingUp, 
  Phone, Mail, X, Trash2, Loader2
} from 'lucide-react';
import { scoreLead, getNextBestAction } from '../services/geminiService';

interface LeadsManagementProps {
  leads: Lead[];
  onDeleteLead: (id: string) => void;
  // Fix: Use Omit to specify that the service/parent handles id, score, and createdAt
  onAddLead: (lead: Omit<Lead, 'id' | 'score' | 'createdAt'>) => void;
}

const LeadsManagement: React.FC<LeadsManagementProps> = ({ leads, onDeleteLead, onAddLead }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [activeLead, setActiveLead] = useState<Lead | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<{ score: number, reasoning: string, action: string } | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [newLead, setNewLead] = useState({
    name: '',
    company: '',
    email: '',
    status: 'New' as LeadStatus,
    source: 'Manual',
    // Fix: Include notes in the initial state to satisfy the Lead type requirements
    notes: ''
  });

  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAnalyze = async (lead: Lead) => {
    setAnalyzingId(lead.id);
    setActiveLead(lead);
    try {
      const result = await scoreLead(lead);
      const action = await getNextBestAction(lead);
      setAiAnalysis({ ...result, action });
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzingId(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Fix: Passing newLead which now contains the required 'notes' field
      await onAddLead(newLead);
      setNewLead({ name: '', company: '', email: '', status: 'New', source: 'Manual', notes: '' });
      setIsAddModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Leads</h2>
          <p className="text-sm text-[#6B7280]">Manage potential opportunities.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="h-9 px-4 bg-[#111827] text-white rounded-md text-sm font-medium hover:bg-black transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Lead
        </button>
      </div>

      <div className="bg-white border border-[#E5E7EB] rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div className="p-4 border-b border-[#E5E7EB] bg-[#F9FAFB] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search leads..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-[#E5E7EB] rounded-md pl-10 pr-4 py-1.5 text-sm focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2 self-end md:self-auto">
            <button className="h-9 px-3 border border-[#E5E7EB] text-sm font-medium rounded-md hover:bg-[#F9FAFB] flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
              <tr>
                <th className="px-6 py-3 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wider">Company</th>
                <th className="px-6 py-3 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wider">Score</th>
                <th className="px-6 py-3 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-[#F3F4F6] transition-colors h-[48px]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[12px] font-bold text-[#6B7280]">
                        {lead.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium truncate max-w-[150px]">{lead.name}</div>
                        <div className="text-xs text-[#6B7280] truncate max-w-[150px]">{lead.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#6B7280]">{lead.company}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[12px] font-medium inline-block whitespace-nowrap ${
                      lead.status === 'Won' ? 'bg-[#F0FDF4] text-[#166534]' :
                      lead.status === 'Interested' ? 'bg-[#EEF2FF] text-[#3730A3]' :
                      'bg-[#F3F4F6] text-[#6B7280]'
                    }`}>
                      {lead.status === 'Interested' ? 'Employee' : lead.status === 'Won' ? 'Customer' : lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 w-16 bg-[#F3F4F6] rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${lead.score > 80 ? 'bg-green-500' : 'bg-amber-500'}`}
                          style={{ width: `${lead.score}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold">{lead.score}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleAnalyze(lead)}
                        className="p-1.5 text-[#6B7280] hover:text-[#2563EB] hover:bg-[#EEF2FF] rounded-md transition-all disabled:opacity-50"
                        disabled={analyzingId === lead.id}
                      >
                        {analyzingId === lead.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                      </button>
                      <button 
                        onClick={() => onDeleteLead(lead.id)}
                        className="p-1.5 text-[#6B7280] hover:text-red-500 hover:bg-red-50 rounded-md transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Lead Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-xl max-w-md w-full overflow-hidden">
             <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#111827]">Add New Lead</h3>
                <button onClick={() => setIsAddModalOpen(false)} className="text-[#9CA3AF] hover:text-[#111827]">
                  <X className="w-5 h-5" />
                </button>
             </div>
             <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                   <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-1">Full Name</label>
                   <input 
                     required 
                     type="text" 
                     className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm"
                     value={newLead.name}
                     onChange={e => setNewLead({...newLead, name: e.target.value})}
                   />
                </div>
                <div>
                   <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-1">Company</label>
                   <input 
                     required 
                     type="text" 
                     className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm"
                     value={newLead.company}
                     onChange={e => setNewLead({...newLead, company: e.target.value})}
                   />
                </div>
                <div>
                   <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-1">Email Address</label>
                   <input 
                     required 
                     type="email" 
                     className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm"
                     value={newLead.email}
                     onChange={e => setNewLead({...newLead, email: e.target.value})}
                   />
                </div>
                <div>
                   <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-1">Status</label>
                   <select 
                     className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm"
                     value={newLead.status}
                     onChange={e => setNewLead({...newLead, status: e.target.value as LeadStatus})}
                   >
                     <option value="New">New</option>
                     <option value="Interested">Interested</option>
                     <option value="Won">Won</option>
                     <option value="Lost">Lost</option>
                   </select>
                </div>
                <div className="pt-4 flex gap-3">
                   <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 h-9 border border-[#E5E7EB] text-sm font-medium rounded-md">Cancel</button>
                   <button type="submit" disabled={isSubmitting} className="flex-1 h-9 bg-[#111827] text-white text-sm font-medium rounded-md flex items-center justify-center gap-2">
                     {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                     Save Lead
                   </button>
                </div>
             </form>
          </div>
        </div>
      )}

      {/* AI Analysis Overlay */}
      {activeLead && aiAnalysis && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-150">
            <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#2563EB]" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6B7280]">AI Analysis</h3>
              </div>
              <button onClick={() => setAiAnalysis(null)} className="text-[#9CA3AF] hover:text-[#111827] p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between bg-[#F9FAFB] p-4 rounded-lg border border-[#E5E7EB]">
                <div>
                  <p className="text-xs text-[#6B7280] font-semibold uppercase tracking-widest">Score</p>
                  <p className="text-3xl font-bold tracking-tight text-[#111827]">{aiAnalysis.score}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-[#6B7280] uppercase tracking-widest">Reasoning</h4>
                <p className="text-sm text-[#111827] leading-relaxed">
                  {aiAnalysis.reasoning}
                </p>
              </div>
              <div className="p-4 bg-[#EEF2FF] border border-[#C7D2FE] rounded-lg">
                <h4 className="text-xs font-bold text-[#3730A3] uppercase tracking-widest mb-1">Recommended Action</h4>
                <p className="text-sm font-medium text-[#3730A3]">{aiAnalysis.action}</p>
              </div>
            </div>
            <div className="px-6 py-4 bg-[#F9FAFB] border-t border-[#E5E7EB] flex flex-col sm:flex-row justify-end gap-3">
              <button onClick={() => setAiAnalysis(null)} className="h-9 px-4 text-sm font-medium border border-[#E5E7EB] rounded-md bg-white hover:bg-[#F3F4F6]">
                Close
              </button>
              <button onClick={() => setAiAnalysis(null)} className="h-9 px-4 text-sm font-medium bg-[#111827] text-white rounded-md hover:bg-black">
                Apply Action
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadsManagement;
