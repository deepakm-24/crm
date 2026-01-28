
import React, { useState } from 'react';
import { Contact } from '../types';
import { Plus, Search, Filter, MoreHorizontal, Phone, Mail, X, Trash2 } from 'lucide-react';

interface ContactsManagementProps {
  contacts: Contact[];
  onAddContact: (contact: Contact) => void;
  onDeleteContact: (id: string) => void;
}

const ContactsManagement: React.FC<ContactsManagementProps> = ({ contacts, onAddContact, onDeleteContact }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', company: '', email: '', phone: '', position: '' });

  const filtered = contacts.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddContact({ ...newContact, id: Math.random().toString(36).substr(2, 9) });
    setNewContact({ name: '', company: '', email: '', phone: '', position: '' });
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Contacts</h2>
          <p className="text-sm text-[#6B7280]">Your directory of business contacts.</p>
        </div>
        <button onClick={() => setIsAddModalOpen(true)} className="h-9 px-4 bg-[#111827] text-white rounded-md text-sm font-medium hover:bg-black transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Contact
        </button>
      </div>

      <div className="bg-white border border-[#E5E7EB] rounded-lg overflow-hidden shadow-sm">
        <div className="p-4 bg-[#F9FAFB] border-b border-[#E5E7EB]">
           <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
              <input type="text" placeholder="Search contacts..." className="w-full bg-white border border-[#E5E7EB] rounded-md pl-10 pr-4 py-1.5 text-sm" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
              <tr>
                <th className="px-6 py-3 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wider">Company</th>
                <th className="px-6 py-3 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-[12px] font-semibold text-[#6B7280] uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filtered.map(contact => (
                <tr key={contact.id} className="hover:bg-gray-50 h-[48px]">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium">{contact.name}</div>
                    <div className="text-xs text-[#6B7280]">{contact.email}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#6B7280]">{contact.company}</td>
                  <td className="px-6 py-4 text-sm text-[#6B7280]">{contact.position}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => onDeleteContact(contact.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-xl max-w-md w-full">
            <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-sm font-semibold">New Contact</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-[#9CA3AF] hover:text-[#111827]"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
               <input required type="text" placeholder="Name" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm" value={newContact.name} onChange={e => setNewContact({...newContact, name: e.target.value})} />
               <input required type="text" placeholder="Company" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm" value={newContact.company} onChange={e => setNewContact({...newContact, company: e.target.value})} />
               <input required type="email" placeholder="Email" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm" value={newContact.email} onChange={e => setNewContact({...newContact, email: e.target.value})} />
               <input type="text" placeholder="Position" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm" value={newContact.position} onChange={e => setNewContact({...newContact, position: e.target.value})} />
               <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 h-9 border border-[#E5E7EB] text-sm font-medium rounded-md">Cancel</button>
                  <button type="submit" className="flex-1 h-9 bg-[#111827] text-white text-sm font-medium rounded-md">Save</button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactsManagement;
