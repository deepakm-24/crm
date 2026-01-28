
import { Lead, Contact, Deal, CRMTask, DealStage } from '../types';
import { INITIAL_LEADS, INITIAL_CONTACTS, INITIAL_DEALS, INITIAL_TASKS } from '../constants';

/**
 * apiService handles all CRUD and analytics calls.
 * In a real environment, these would use fetch() or axios to hit your Node.js/Express backend.
 */

// Mock delay to simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const apiService = {
  // Dashboard / Analytics
  async getDashboardSummary() {
    await delay(600);
    const totalRevenue = INITIAL_DEALS.filter(d => d.stage === 'Won').reduce((acc, curr) => acc + curr.value, 0);
    return {
      leadsCount: INITIAL_LEADS.length,
      activeDealsCount: INITIAL_DEALS.filter(d => d.stage !== 'Won' && d.stage !== 'Lost').length,
      revenue: totalRevenue,
      tasksCount: INITIAL_TASKS.length
    };
  },

  // Leads
  async getLeads() {
    await delay(500);
    return INITIAL_LEADS;
  },
  async createLead(lead: Omit<Lead, 'id' | 'score' | 'createdAt'>) {
    await delay(800);
    return { ...lead, id: Math.random().toString(36).substr(2, 9), score: 50, createdAt: new Date().toISOString() };
  },
  async deleteLead(id: string) {
    await delay(400);
    return true;
  },

  // Deals
  async getDeals() {
    await delay(500);
    return INITIAL_DEALS;
  },
  async updateDealStage(id: string, stage: DealStage) {
    await delay(300);
    return true;
  },
  async createDeal(deal: Omit<Deal, 'id' | 'closeDate'>) {
    await delay(800);
    return { ...deal, id: Math.random().toString(36).substr(2, 9), closeDate: new Date().toISOString() };
  },

  // Contacts
  async getContacts() {
    await delay(500);
    return INITIAL_CONTACTS;
  },
  async createContact(contact: Omit<Contact, 'id'>) {
    await delay(800);
    return { ...contact, id: Math.random().toString(36).substr(2, 9) };
  },

  // Tasks
  async getTasks() {
    await delay(500);
    return INITIAL_TASKS;
  },
  async toggleTaskStatus(id: string) {
    await delay(200);
    return true;
  },
  async createTask(task: Omit<CRMTask, 'id' | 'status' | 'assignedTo'>) {
    await delay(600);
    return { ...task, id: Math.random().toString(36).substr(2, 9), status: 'Pending', assignedTo: 'Me' };
  }
};
