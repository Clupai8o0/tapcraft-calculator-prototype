import Dexie from 'dexie';

const db = new Dexie('TapCraftStudioDB');

db.version(1).stores({
  PrinterProfile: '++id, name, printer_type, created_date',
  FilamentType: '++id, name, material, created_date',
  HardwareItem: '++id, name, category, created_date',
  PackagingItem: '++id, name, type, created_date',
  Product: '++id, name, sku, category, created_date',
  Quote: '++id, part_name, created_date',
  Sale: '++id, quote_id, created_date',
  Lead: '++id, name, status, source, created_date',
  Deal: '++id, title, stage, created_date',
  Contact: '++id, name, email, created_date',
  Communication: '++id, contact_id, type, created_date',
  Task: '++id, title, status, created_date',
  CompanySettings: '++id, company_name, created_date',
  ActivityLog: '++id, type, created_date',
  EmailTemplate: '++id, name, created_date',
  MediaAsset: '++id, name, type, created_date',
  SocialCampaign: '++id, name, status, created_date',
  PostDraft: '++id, campaign_id, status, created_date',
  SocialAccount: '++id, platform, created_date',
  PostAnalytics: '++id, post_id, created_date',
  User: '++id, name, email, role, created_date',
});

export default db;
