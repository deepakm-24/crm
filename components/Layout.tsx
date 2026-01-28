
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  CheckSquare, 
  Mail, 
  MessageSquare, 
  Settings,
  Bell,
  HelpCircle,
  Layers,
  Search,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const sidebarSections = [
    {
      title: 'Main',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'notes', label: 'Notes', icon: MessageSquare },
        { id: 'tasks', label: 'Tasks', icon: CheckSquare },
        { id: 'emails', label: 'Emails', icon: Mail },
      ]
    },
    {
      title: 'Database',
      items: [
        { id: 'leads', label: 'Leads', icon: Users },
        { id: 'contacts', label: 'Contacts', icon: Users },
        { id: 'deals', label: 'Deals', icon: Briefcase },
      ]
    }
  ];

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-[#F9FAFB] text-[#111827] font-['Inter'] overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className={`w-[260px] bg-white border-r border-[#E5E7EB] flex flex-col fixed inset-y-0 z-50 transition-transform duration-300 md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 px-6 flex items-center justify-between border-b border-[#E5E7EB]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#111827] rounded-lg flex items-center justify-center">
              <Layers className="text-white w-5 h-5" />
            </div>
            <h1 className="text-lg font-semibold tracking-tight">Matti</h1>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-[#9CA3AF] hover:text-[#111827]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-8">
          {sidebarSections.map((section) => (
            <div key={section.title}>
              <h3 className="px-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">
                {section.title}
              </h3>
              <div className="space-y-1">
                {section.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all text-[14px] ${
                      activeTab === item.id
                        ? 'bg-[#F3F4F6] text-[#111827] font-medium'
                        : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <item.icon className={`w-4 h-4 ${activeTab === item.id ? 'text-[#111827]' : 'text-[#9CA3AF]'}`} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
          
          <div className="pt-4">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-[14px] text-[#6B7280] hover:text-[#111827] hover:bg-[#F9FAFB] rounded-md transition-all">
              <Settings className="w-4 h-4 text-[#9CA3AF]" />
              <span>Settings</span>
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-[#E5E7EB]">
          <div className="flex items-center gap-3 px-2 py-1.5 hover:bg-[#F9FAFB] rounded-lg cursor-pointer transition-colors">
            <div className="w-8 h-8 rounded-full border border-[#E5E7EB] bg-[#F3F4F6] flex items-center justify-center text-sm font-semibold text-[#1F2937]">
              DM
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Deepak M.</p>
              <p className="text-xs text-[#6B7280] truncate">Marketing Team</p>
            </div>
            <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-[260px] w-full min-w-0">
        {/* Header */}
        <header className="h-16 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-4 md:px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4 flex-1">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-[#6B7280] hover:bg-[#F3F4F6] rounded-md transition-all"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex-1 max-w-lg hidden sm:block">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4 group-focus-within:text-[#111827]" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#2563EB] focus:border-[#2563EB] transition-all"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-6">
            <button className="flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#111827] transition-colors hidden lg:flex">
              <HelpCircle className="w-4 h-4" />
              <span>Help Center</span>
            </button>
            <div className="w-px h-6 bg-[#E5E7EB] hidden lg:block"></div>
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border border-[#E5E7EB] bg-[#F3F4F6] flex items-center justify-center text-sm font-semibold text-[#1F2937]">
                DM
              </div>
              <span className="text-sm font-medium hidden sm:inline">Deepak M.</span>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto overflow-x-hidden">
          <div className="max-w-[1440px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
