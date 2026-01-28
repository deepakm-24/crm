
import React, { useState, useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import LeadsManagement from './components/LeadsManagement';
import Pipeline from './components/Pipeline';
import EmailComposer from './components/EmailComposer';
import AIChatAssistant from './components/AIChatAssistant';
import ContactsManagement from './components/ContactsManagement';
import TasksManagement from './components/TasksManagement';
import { Lead, Contact, Deal, CRMTask, DealStage } from './types';
import { apiService } from './services/apiService';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [tasks, setTasks] = useState<CRMTask[]>([]);
  const [loading, setLoading] = useState(true);

  // Initial Data Fetch
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [l, c, d, t] = await Promise.all([
          apiService.getLeads(),
          apiService.getContacts(),
          apiService.getDeals(),
          apiService.getTasks()
        ]);
        setLeads(l);
        setContacts(c);
        setDeals(d);
        setTasks(t);
      } catch (err) {
        console.error("Failed to fetch CRM data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Leads Handlers
  const handleAddLead = async (newLead: any) => {
    const created = await apiService.createLead(newLead);
    setLeads(prev => [created as Lead, ...prev]);
  };
  const handleDeleteLead = async (id: string) => {
    await apiService.deleteLead(id);
    setLeads(prev => prev.filter(l => l.id !== id));
  };

  // Deals Handlers
  const handleAddDeal = async (newDeal: any) => {
    const created = await apiService.createDeal(newDeal);
    setDeals(prev => [created as Deal, ...prev]);
  };
  const handleMoveDeal = async (id: string, stage: DealStage) => {
    await apiService.updateDealStage(id, stage);
    setDeals(prev => prev.map(d => d.id === id ? { ...d, stage } : d));
  };

  // Tasks Handlers
  const handleAddTask = async (newTask: any) => {
    const created = await apiService.createTask(newTask);
    setTasks(prev => [created as CRMTask, ...prev]);
  };
  const handleToggleTask = async (id: string) => {
    await apiService.toggleTaskStatus(id);
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'Pending' ? 'Completed' : 'Pending' } : t));
  };
  const handleDeleteTask = (id: string) => {
     setTasks(prev => prev.filter(t => t.id !== id));
  };

  // Contacts Handlers
  const handleAddContact = async (newContact: any) => {
    const created = await apiService.createContact(newContact);
    setContacts(prev => [created as Contact, ...prev]);
  };
  const handleDeleteContact = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="h-[60vh] flex flex-col items-center justify-center text-[#6B7280]">
          <Loader2 className="w-8 h-8 animate-spin mb-4 text-[#111827]" />
          <p className="text-sm font-medium">Loading your workspace...</p>
        </div>
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard leads={leads} deals={deals} tasks={tasks} />;
      case 'leads':
        return <LeadsManagement leads={leads} onDeleteLead={handleDeleteLead} onAddLead={handleAddLead} />;
      case 'deals':
        return <Pipeline deals={deals} onAddDeal={handleAddDeal} onMoveDeal={handleMoveDeal} />;
      case 'emails':
        return <EmailComposer />;
      case 'ai-chat':
        return (
          <div className="h-full max-w-2xl mx-auto">
            <AIChatAssistant 
              leads={leads} 
              deals={deals} 
              tasks={tasks} 
              onClose={() => setActiveTab('dashboard')} 
            />
          </div>
        );
      case 'contacts':
        return <ContactsManagement contacts={contacts} onAddContact={handleAddContact} onDeleteContact={handleDeleteContact} />;
      case 'tasks':
        return <TasksManagement tasks={tasks} onAddTask={handleAddTask} onToggleTask={handleToggleTask} onDeleteTask={handleDeleteTask} />;
      default:
        return <Dashboard leads={leads} deals={deals} tasks={tasks} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
