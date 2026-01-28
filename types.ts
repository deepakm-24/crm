
export type LeadStatus = 'New' | 'Interested' | 'Won' | 'Lost';
export type DealStage = 'Discovery' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost';
export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  status: LeadStatus;
  score: number;
  source: string;
  createdAt: string;
  notes: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
}

export interface Deal {
  id: string;
  title: string;
  company: string;
  value: number;
  stage: DealStage;
  closeDate: string;
}

export interface CRMTask {
  id: string;
  title: string;
  dueDate: string;
  priority: TaskPriority;
  status: 'Pending' | 'Completed';
  assignedTo: string;
}

export interface EmailThread {
  id: string;
  subject: string;
  recipient: string;
  lastUpdate: string;
  status: 'Sent' | 'Opened' | 'Clicked';
}
