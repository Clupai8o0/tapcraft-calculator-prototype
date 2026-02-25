import db from './db';

function createEntityProxy(table) {
  return {
    async list(orderBy) {
      let collection = db[table].toCollection();
      const items = await collection.toArray();
      if (orderBy) {
        const desc = orderBy.startsWith('-');
        const field = desc ? orderBy.slice(1) : orderBy;
        items.sort((a, b) => {
          if (a[field] < b[field]) return desc ? 1 : -1;
          if (a[field] > b[field]) return desc ? -1 : 1;
          return 0;
        });
      }
      return items;
    },

    async filter(filters, orderBy) {
      let items = await db[table].toArray();
      if (filters && typeof filters === 'object') {
        items = items.filter(item => {
          return Object.entries(filters).every(([key, value]) => {
            if (Array.isArray(value)) {
              return value.includes(item[key]);
            }
            return item[key] === value;
          });
        });
      }
      if (orderBy) {
        const desc = orderBy.startsWith('-');
        const field = desc ? orderBy.slice(1) : orderBy;
        items.sort((a, b) => {
          if (a[field] < b[field]) return desc ? 1 : -1;
          if (a[field] > b[field]) return desc ? -1 : 1;
          return 0;
        });
      }
      return items;
    },

    async create(data) {
      const record = {
        ...data,
        created_date: new Date().toISOString(),
        updated_date: new Date().toISOString(),
      };
      const id = await db[table].add(record);
      return { ...record, id };
    },

    async bulkCreate(dataArray) {
      const records = dataArray.map(data => ({
        ...data,
        created_date: new Date().toISOString(),
        updated_date: new Date().toISOString(),
      }));
      const ids = await db[table].bulkAdd(records, { allKeys: true });
      return records.map((rec, i) => ({ ...rec, id: ids[i] }));
    },

    async update(id, data) {
      const updated = {
        ...data,
        updated_date: new Date().toISOString(),
      };
      await db[table].update(id, updated);
      return { id, ...updated };
    },

    async delete(id) {
      await db[table].delete(id);
      return { id };
    },

    async get(id) {
      return await db[table].get(id);
    },
  };
}

const LOCAL_USER_KEY = 'tapcraft_local_user';

function getLocalUser() {
  try {
    const stored = localStorage.getItem(LOCAL_USER_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) { /* ignore */ }
  const defaultUser = {
    id: 'local-user-1',
    name: 'Local User',
    email: 'user@tapcraft.local',
    role: 'admin',
    calculator_defaults: {},
  };
  localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(defaultUser));
  return defaultUser;
}

function saveLocalUser(user) {
  localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user));
}

const entityNames = [
  'PrinterProfile', 'FilamentType', 'HardwareItem', 'PackagingItem',
  'Product', 'Quote', 'Sale', 'Lead', 'Deal', 'Contact',
  'Communication', 'Task', 'CompanySettings', 'ActivityLog',
  'EmailTemplate', 'MediaAsset', 'SocialCampaign', 'PostDraft',
  'SocialAccount', 'PostAnalytics', 'User',
];

const entities = {};
entityNames.forEach(name => {
  entities[name] = createEntityProxy(name);
});

export const base44 = {
  entities,

  auth: {
    async me() {
      return getLocalUser();
    },
    async updateMe(data) {
      const user = getLocalUser();
      const updated = { ...user, ...data };
      saveLocalUser(updated);
      return updated;
    },
    logout(redirectUrl) {
      localStorage.removeItem(LOCAL_USER_KEY);
      if (redirectUrl) {
        window.location.href = redirectUrl;
      }
    },
    redirectToLogin(returnUrl) {
      // No-op for local mode — user is always authenticated
      console.log('Local mode: no login redirect needed');
    },
  },

  integrations: {
    Core: {
      async UploadFile(file) {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const fileData = {
              url: reader.result,
              file_url: reader.result,
              name: file.name,
              type: file.type,
              size: file.size,
            };
            resolve(fileData);
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      },
      async ExtractDataFromUploadedFile(fileUrl) {
        return { text: '', data: {} };
      },
    },
  },

  functions: {
    async invoke(functionName, params) {
      console.log(`Function "${functionName}" called with params:`, params);
      if (functionName === 'syncShopifyProducts') {
        return {
          success: true,
          message: 'Shopify sync is not available in local mode. Configure a Shopify integration to enable this feature.',
          synced: 0,
          created: 0,
          updated: 0,
        };
      }
      return { success: true, message: `Function "${functionName}" executed (local stub)` };
    },
  },

  appLogs: {
    async logUserInApp(pageName) {
      // No-op for local mode
    },
  },

  users: {
    async inviteUser(data) {
      const user = {
        ...data,
        id: Date.now(),
        created_date: new Date().toISOString(),
      };
      await db.User.add(user);
      return user;
    },
  },
};
