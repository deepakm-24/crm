
import React, { useState } from 'react';
import { Deal, DealStage } from '../types';
import { MoreHorizontal, Plus, Calendar, DollarSign, X } from 'lucide-react';

interface PipelineProps {
  deals: Deal[];
  onAddDeal: (deal: Deal) => void;
  onMoveDeal: (id: string, stage: DealStage) => void;
}

const STAGES: DealStage[] = ['Discovery', 'Proposal', 'Negotiation', 'Won', 'Lost'];

const Pipeline: React.FC<PipelineProps> = ({ deals, onAddDeal, onMoveDeal }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newDeal, setNewDeal] = useState({
    title: '',
    company: '',
    value: 0,
    stage: 'Discovery' as DealStage
  });

  const handleAddDeal = (e: React.FormEvent) => {
    e.preventDefault();
    onAddDeal({
      ...newDeal,
      id: Math.random().toString(36).substr(2, 9),
      closeDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
    setIsAddModalOpen(false);
    setNewDeal({ title: '', company: '', value: 0, stage: 'Discovery' });
  };

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Sales Pipeline</h2>
          <p className="text-sm text-[#6B7280]">Manage deal progression through stages.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="h-9 px-4 bg-[#111827] text-white rounded-md text-sm font-medium hover:bg-black transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Deal
        </button>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide flex-1">
        {STAGES.map((stage) => {
          const stageDeals = deals.filter(d => d.stage === stage);
          const totalValue = stageDeals.reduce((sum, d) => sum + d.value, 0);

          return (
            <div key={stage} className="w-[300px] flex-shrink-0 flex flex-col">
              <div className="mb-4 flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-bold text-[#6B7280] uppercase tracking-widest">{stage}</h3>
                  <span className="bg-[#E5E7EB] text-[#6B7280] text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {stageDeals.length}
                  </span>
                </div>
                <div className="text-xs font-bold text-[#9CA3AF]">
                  ${(totalValue / 1000).toFixed(1)}k
                </div>
              </div>

              <div className="flex-1 space-y-4 rounded-lg bg-[#F9FAFB]/50 border border-dashed border-[#E5E7EB] p-2 min-h-[400px]">
                {stageDeals.map((deal) => (
                  <div key={deal.id} className="bg-white p-4 rounded-md border border-[#E5E7EB] shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-md transition-all group">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-[#111827] group-hover:text-[#2563EB] transition-colors line-clamp-2">
                          {deal.title}
                        </h4>
                        <p className="text-xs text-[#6B7280] mt-1">{deal.company}</p>
                      </div>
                      <div className="relative group/menu">
                        <button className="p-1 text-[#9CA3AF] hover:text-[#111827]">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                        <div className="absolute right-0 top-6 bg-white border border-[#E5E7EB] rounded-md shadow-lg hidden group-hover/menu:block z-10 w-32 py-1">
                          {STAGES.map(s => (
                            <button 
                              key={s} 
                              onClick={() => onMoveDeal(deal.id, s)}
                              className={`w-full text-left px-3 py-1.5 text-xs hover:bg-[#F3F4F6] ${deal.stage === s ? 'font-bold text-[#2563EB]' : 'text-[#6B7280]'}`}
                            >
                              Move to {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-[#F3F4F6]">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#111827]">
                        <DollarSign className="w-3 h-3 text-[#9CA3AF]" />
                        {deal.value.toLocaleString()}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                        <Calendar className="w-3 h-3 text-[#9CA3AF]" />
                        {new Date(deal.closeDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                  </div>
                ))}
                
                <button 
                  onClick={() => setIsAddModalOpen(true)}
                  className="w-full py-2 flex items-center justify-center gap-2 text-xs font-semibold text-[#9CA3AF] hover:text-[#6B7280] hover:bg-white rounded-md transition-all"
                >
                  <Plus className="w-3 h-3" />
                  Add Card
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Deal Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-xl max-w-md w-full">
            <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-sm font-semibold">New Deal</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-[#9CA3AF] hover:text-[#111827]"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleAddDeal} className="p-6 space-y-4">
               <div>
                  <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-1">Deal Title</label>
                  <input required type="text" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm" value={newDeal.title} onChange={e => setNewDeal({...newDeal, title: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-1">Company</label>
                  <input required type="text" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm" value={newDeal.company} onChange={e => setNewDeal({...newDeal, company: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-1">Value ($)</label>
                  <input required type="number" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm" value={newDeal.value} onChange={e => setNewDeal({...newDeal, value: parseInt(e.target.value) || 0})} />
               </div>
               <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 h-9 border border-[#E5E7EB] text-sm font-medium rounded-md">Cancel</button>
                  <button type="submit" className="flex-1 h-9 bg-[#111827] text-white text-sm font-medium rounded-md">Save Deal</button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pipeline;
