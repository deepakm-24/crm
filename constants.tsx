
import { Lead, Contact, Deal, CRMTask, EmailThread } from './types';

export const INITIAL_LEADS: Lead[] = [
  {
    id: '1',
    name: 'Sarah Connor',
    company: 'TechSpark Pvt Ltd',
    email: 'sarah@techspark.com',
    status: 'Interested',
    score: 85,
    source: 'LinkedIn',
    createdAt: '2024-03-10',
    notes: 'Inquired about annual enterprise plan. Interested in AI integrations.'
  },
  {
    id: '2',
    name: 'John Miller',
    company: 'Miller & Co',
    email: 'john@millerco.io',
    status: 'New',
    score: 45,
    source: 'Web Form',
    createdAt: '2024-03-12',
    notes: 'Initial contact via website. Needs more information on pricing.'
  },
  {
    id: '3',
    name: 'Emily Davis',
    company: 'Creative Studio',
    email: 'emily@creativestudio.com',
    status: 'Won',
    score: 98,
    source: 'Referral',
    createdAt: '2024-03-05',
    notes: 'Referred by Michael. Quick decision maker.'
  }
];

export const INITIAL_CONTACTS: Contact[] = [
  {
    id: 'c1',
    name: 'Sarah Connor',
    email: 'sarah@techspark.com',
    phone: '+1 555-010-9988',
    company: 'TechSpark Pvt Ltd',
    position: 'CTO'
  },
  {
    id: 'c2',
    name: 'Emily Davis',
    email: 'emily@creativestudio.com',
    phone: '+1 555-012-3456',
    company: 'Creative Studio',
    position: 'CEO'
  }
];

export const INITIAL_DEALS: Deal[] = [
  {
    id: 'd1',
    title: 'Enterprise Subscription',
    company: 'TechSpark Pvt Ltd',
    value: 12000,
    stage: 'Proposal',
    closeDate: '2024-04-15'
  },
  {
    id: 'd2',
    title: 'Consulting Project',
    company: 'Miller & Co',
    value: 5000,
    stage: 'Discovery',
    closeDate: '2024-05-01'
  },
  {
    id: 'd3',
    title: 'Standard Plan - 50 Seats',
    company: 'Global Corp',
    value: 8500,
    stage: 'Negotiation',
    closeDate: '2024-03-30'
  }
];

export const INITIAL_TASKS: CRMTask[] = [
  {
    id: 't1',
    title: 'Follow up with TechSpark',
    dueDate: '2024-03-25',
    priority: 'High',
    status: 'Pending',
    assignedTo: 'Me'
  },
  {
    id: 't2',
    title: 'Prepare Miller Proposal',
    dueDate: '2024-03-26',
    priority: 'Medium',
    status: 'Pending',
    assignedTo: 'Me'
  }
];

export const INITIAL_EMAILS: EmailThread[] = [
  {
    id: 'e1',
    subject: 'Follow up: SmartCRM Enterprise',
    recipient: 'sarah@techspark.com',
    lastUpdate: '2024-03-15',
    status: 'Opened'
  }
];
