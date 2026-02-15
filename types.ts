
export enum Tab {
  DASHBOARD = 'dashboard',
  CLIENTS = 'clients',
  SCANNER = 'scanner',
  AI_ADVISOR = 'ai_advisor',
  SETTINGS = 'settings'
}

export interface Client {
  id: string;
  name: string;
  status: 'Active' | 'Pending' | 'Review';
  lastActivity: string;
  totalAssets: number;
}

export interface ExpenseRecord {
  id: string;
  category: string;
  amount: number;
  date: string;
  vendor: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
}

export interface ScannedDocument {
  vendor: string;
  date: string;
  total: number;
  tax: number;
  currency: string;
  items: Array<{ description: string; price: number }>;
}
