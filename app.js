/**
 * MGH PAKISTAN (Mangla Green Housing)
 * File Ledger & Cash Flow Management CRM
 * Core Application Logic & State Engine
 */

// Initial Seed Data
const DEFAULT_RATES = {
  '1 Kanal File': 4200000,
  '10 Marla File': 2350000,
  'Green Slip': 310000,
  'Submission File': 350000,
  'Open File': 1800000,
  'Zamindar File': 1450000,
  'Affidavit File': 2900000
};

const DEFAULT_INITIAL_STOCK = {
  '1 Kanal File': 18,
  '10 Marla File': 25,
  'Green Slip': 140,
  'Submission File': 85,
  'Open File': 32,
  'Zamindar File': 19,
  'Affidavit File': 12
};

const DEFAULT_DEALERS = [
  { id: 'D-01', name: 'Al-Madina Real Estate', representative: 'Sheikh Tariq', phone: '+923005123456', city: 'Mangla / Mirpur' },
  { id: 'D-02', name: 'Chaudhry & Sons Builders', representative: 'Chaudhry Munir', phone: '+923218765432', city: 'Dina / Jhelum' },
  { id: 'D-03', name: 'Raja Estate Network', representative: 'Raja Nadeem', phone: '+923339876543', city: 'Islamabad' },
  { id: 'D-04', name: 'Mangla City Associates', representative: 'Haji Farooq', phone: '+923451122334', city: 'Mangla' },
  { id: 'D-05', name: 'Malik Real Estate & Builders', representative: 'Malik Waqas', phone: '+923016677889', city: 'Mirpur AK' }
];

const DEFAULT_TRANSACTIONS = [
  {
    id: 'TRX-2026-0801',
    date: '2026-11-20T10:30:00',
    dealerName: 'Al-Madina Real Estate',
    contact: '+923005123456',
    type: 'intake',
    category: 'Green Slip',
    quantity: 14,
    rateApplied: 310000,
    totalValue: 4340000,
    paymentMode: 'Cash',
    cashReceived: 4340000,
    cashPaid: 0,
    remarks: 'Bulk intake for Sector B clearance',
    serials: ['MGH-GS-8821', 'MGH-GS-8822', 'MGH-GS-8823', 'MGH-GS-8824', 'MGH-GS-8825', 'MGH-GS-8826', 'MGH-GS-8827', 'MGH-GS-8828', 'MGH-GS-8829', 'MGH-GS-8830', 'MGH-GS-8831', 'MGH-GS-8832', 'MGH-GS-8833', 'MGH-GS-8834'],
    approvalStatus: 'approved',
    approvedBy: 'CEO (Automatic for Intake)',
    approvedAt: '2026-11-20T10:30:00'
  },
  {
    id: 'TRX-2026-0802',
    date: '2026-11-21T11:45:00',
    dealerName: 'Chaudhry & Sons Builders',
    contact: '+923218765432',
    type: 'issuance',
    category: '1 Kanal File',
    quantity: 1,
    rateApplied: 4200000,
    totalValue: 4200000,
    paymentMode: 'Online Transfer',
    cashReceived: 4200000,
    cashPaid: 0,
    remarks: 'Direct file issuance against full bank receipt',
    serials: ['MGH-KN-1024'],
    approvalStatus: 'approved',
    approvedBy: 'CEO (Executive Approval)',
    approvedAt: '2026-11-21T12:10:00'
  },
  {
    id: 'TRX-2026-0803',
    date: '2026-11-22T14:15:00',
    dealerName: 'Raja Estate Network',
    contact: '+923339876543',
    type: 'exchange',
    category: '1 Kanal File',
    exchangeInDetails: '14 Green Slips',
    exchangeInCount: 14,
    exchangeInValue: 4340000,
    quantity: 1,
    rateApplied: 4200000,
    totalValue: 4200000,
    paymentMode: 'Cash',
    cashReceived: 0,
    cashPaid: 140000, // Office paid dealer difference
    remarks: 'Exchange trade: 14 Green Slips traded for 1 Kanal file. Cash difference PKR 140,000 paid to dealer.',
    serials: ['MGH-KN-1025'],
    serialsIn: ['MGH-GS-9001', 'MGH-GS-9002', 'MGH-GS-9003', 'MGH-GS-9004', 'MGH-GS-9005', 'MGH-GS-9006', 'MGH-GS-9007', 'MGH-GS-9008', 'MGH-GS-9009', 'MGH-GS-9010', 'MGH-GS-9011', 'MGH-GS-9012', 'MGH-GS-9013', 'MGH-GS-9014'],
    approvalStatus: 'approved',
    approvedBy: 'CEO (Trade Approved)',
    approvedAt: '2026-11-22T14:40:00'
  },
  {
    id: 'TRX-2026-0804',
    date: '2026-11-23T16:00:00',
    dealerName: 'Mangla City Associates',
    contact: '+923451122334',
    type: 'issuance',
    category: '10 Marla File',
    quantity: 2,
    rateApplied: 2350000,
    totalValue: 4700000,
    paymentMode: 'Online Transfer',
    cashReceived: 4700000,
    cashPaid: 0,
    remarks: 'Online Bank Transfer receipt submitted, awaiting CEO approval',
    serials: ['MGH-10M-501', 'MGH-10M-502'],
    approvalStatus: 'pending',
    approvedBy: null,
    approvedAt: null
  },
  {
    id: 'TRX-2026-0805',
    date: '2026-11-23T17:30:00',
    dealerName: 'Malik Real Estate & Builders',
    contact: '+923016677889',
    type: 'issuance',
    category: 'Zamindar File',
    quantity: 1,
    rateApplied: 1450000,
    totalValue: 1450000,
    paymentMode: 'Cash',
    cashReceived: 1450000,
    cashPaid: 0,
    remarks: 'Awaiting CEO final sign-off before physical handover',
    serials: ['MGH-ZM-309'],
    approvalStatus: 'pending',
    approvedBy: null,
    approvedAt: null
  }
];

// Embedded Firebase Configuration for Instant Cloud Sync
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAL6xlzX6_e0qfZ_Wwoeptiq7O5tlFHoFU",
  authDomain: "anngan-ledger-crm.firebaseapp.com",
  projectId: "anngan-ledger-crm",
  storageBucket: "anngan-ledger-crm.firebasestorage.app",
  messagingSenderId: "768231021",
  appId: "1:768231021:web:c9585108780e647995e164",
  measurementId: "G-W4WHSB081K"
};

// Default Authorized Members Registry (Role-Based Access Control)
const DEFAULT_AUTHORIZED_MEMBERS = [
  {
    id: 'USR-001',
    name: 'Sheikh Daud',
    role: 'CEO',
    phone: '+92 300 5123456',
    pin: '7860',
    title: 'Executive Director & CEO'
  },
  {
    id: 'USR-002',
    name: 'Talha Cheema',
    role: 'Staff',
    phone: '+92 300 7612348',
    pin: '1234',
    title: 'Accounts & Ledger Desk'
  },
  {
    id: 'USR-003',
    name: 'Munir Ahmed',
    role: 'Staff',
    phone: '+92 321 8765432',
    pin: '5678',
    title: 'Inventory & Verification Staff'
  }
];

// App State Management
class MghCrmStore {
  constructor() {
    this.storageKey = 'ANNGAN_CRM_STATE_V2';
    this.members = [...DEFAULT_AUTHORIZED_MEMBERS];
    this.currentMember = null;
    this.currentRole = 'Staff'; // Restricted until authenticated
    this.activeTab = 'dashboard';
    this.db = null;
    this.cloudDocRef = null;
    this.isCloudSyncActive = false;
    this.lastLocalSaveTime = null;
    this.loadState();
    if (typeof window !== 'undefined') {
      setTimeout(() => this.initFirestoreSync(), 250);
    }
  }

  loadState() {
    try {
      const saved = localStorage.getItem(this.storageKey) || localStorage.getItem('MGH_CRM_STATE_V1');
      if (saved) {
        const parsed = JSON.parse(saved);
        this.rates = parsed.rates || { ...DEFAULT_RATES };
        this.dealers = parsed.dealers || [...DEFAULT_DEALERS];
        this.transactions = (parsed.transactions || [...DEFAULT_TRANSACTIONS]).map(t => {
          if (t.paymentMode === 'Check/PDC') {
            t.paymentMode = 'Online Transfer';
            t.cashReceived = t.cashReceived || t.totalValue || 0;
            t.remarks = (t.remarks || '').replace(/check|pdc|cheque/gi, 'online transfer');
          }
          return t;
        });
        this.initialStock = parsed.initialStock || { ...DEFAULT_INITIAL_STOCK };
        this.ceoPhone = parsed.ceoPhone || '+923005123456';
        this.firebaseConfig = parsed.firebaseConfig || { ...DEFAULT_FIREBASE_CONFIG };
        this.members = (parsed.members && parsed.members.length) ? parsed.members : [...DEFAULT_AUTHORIZED_MEMBERS];
        this.notificationsEnabled = parsed.notificationsEnabled || false;
        this.rateAuditLog = parsed.rateAuditLog || [
          { date: '2026-11-20 09:00', updatedBy: 'CEO', changes: 'Initial market rates calibrated for November cycle' }
        ];

        // Restore active user session from local storage
        try {
          const savedSession = localStorage.getItem('ANNGAN_AUTH_SESSION');
          if (savedSession) {
            const sess = JSON.parse(savedSession);
            const match = this.members.find(m => m.id === sess.id && m.pin === sess.pin);
            if (match) {
              this.currentMember = match;
              this.currentRole = match.role;
            } else {
              this.currentMember = null;
              this.currentRole = 'Staff';
            }
          }
        } catch(e) {
          this.currentMember = null;
          this.currentRole = 'Staff';
        }

        return;
      }
    } catch (e) {
      console.warn('Error reading from localStorage, using default data:', e);
    }

    // Default Fallback
    this.rates = { ...DEFAULT_RATES };
    this.dealers = [...DEFAULT_DEALERS];
    this.transactions = [...DEFAULT_TRANSACTIONS];
    this.initialStock = { ...DEFAULT_INITIAL_STOCK };
    this.ceoPhone = '+923005123456';
    this.firebaseConfig = { ...DEFAULT_FIREBASE_CONFIG };
    this.members = [...DEFAULT_AUTHORIZED_MEMBERS];
    this.currentMember = null;
    this.currentRole = 'Staff';
    this.notificationsEnabled = false;
    this.rateAuditLog = [
      { date: '2026-11-20 09:00', updatedBy: 'CEO', changes: 'Initial market rates calibrated for November cycle' }
    ];
    this.saveState();
  }

  saveState() {
    const data = {
      rates: this.rates,
      dealers: this.dealers,
      transactions: this.transactions,
      initialStock: this.initialStock,
      ceoPhone: this.ceoPhone,
      firebaseConfig: this.firebaseConfig,
      members: this.members,
      notificationsEnabled: this.notificationsEnabled,
      rateAuditLog: this.rateAuditLog
    };
    localStorage.setItem(this.storageKey, JSON.stringify(data));
    this.pushToCloud();
  }

  // Real-Time Firebase Firestore Cloud Sync Engine
  initFirestoreSync() {
    if (!this.firebaseConfig || !this.firebaseConfig.projectId) return;
    try {
      if (typeof firebase === 'undefined') {
        console.warn('Firebase SDK not loaded.');
        return;
      }

      if (!firebase.apps.length) {
        firebase.initializeApp(this.firebaseConfig);
      }
      this.db = firebase.firestore();
      this.isCloudSyncActive = true;
      this.updateCloudSyncBadge(true);

      // Listen for remote updates from other devices (2-way live sync)
      this.cloudDocRef = this.db.collection('anngan_ledger').doc('live_state');
      this.cloudDocRef.onSnapshot(doc => {
        const exists = typeof doc.exists === 'function' ? doc.exists() : doc.exists;
        if (exists) {
          const remoteData = doc.data();
          if (remoteData && remoteData.lastUpdated && remoteData.lastUpdated !== this.lastLocalSaveTime) {
            console.log('🔄 Live cloud update received from remote device!');
            this.rates = remoteData.rates || this.rates;
            this.dealers = remoteData.dealers || this.dealers;
            this.transactions = remoteData.transactions || this.transactions;
            this.initialStock = remoteData.initialStock || this.initialStock;
            this.rateAuditLog = remoteData.rateAuditLog || this.rateAuditLog;
            if (remoteData.members && Array.isArray(remoteData.members) && remoteData.members.length) {
              this.members = remoteData.members;
              if (this.currentMember) {
                const refreshed = this.members.find(m => m.id === this.currentMember.id);
                if (refreshed) {
                  this.currentMember = refreshed;
                  this.currentRole = refreshed.role;
                }
              }
            }

            // Cache locally
            localStorage.setItem(this.storageKey, JSON.stringify({
              rates: this.rates,
              dealers: this.dealers,
              transactions: this.transactions,
              initialStock: this.initialStock,
              ceoPhone: this.ceoPhone,
              firebaseConfig: this.firebaseConfig,
              members: this.members,
              notificationsEnabled: this.notificationsEnabled,
              rateAuditLog: this.rateAuditLog
            }));

            if (typeof window !== 'undefined' && typeof window.renderAll === 'function') {
              window.renderAll();
            }
            if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
              window.showToast('Cloud Sync: Updated live with records from remote device!');
            }
          }
        } else {
          // If Firestore collection/document is new, automatically seed it with initial state
          this.pushToCloud();
        }
      }, err => {
        console.warn('Firestore snapshot error:', err);
        this.updateCloudSyncBadge(false, err.message);
      });
    } catch (err) {
      console.error('Failed to initialize Firebase Firestore:', err);
      this.updateCloudSyncBadge(false, err.message);
    }
  }

  pushToCloud() {
    if (!this.db || !this.cloudDocRef) return;
    this.lastLocalSaveTime = new Date().toISOString();
    const payload = {
      rates: this.rates,
      dealers: this.dealers,
      transactions: this.transactions,
      initialStock: this.initialStock,
      members: this.members,
      rateAuditLog: this.rateAuditLog,
      lastUpdated: this.lastLocalSaveTime
    };

    this.cloudDocRef.set(payload, { merge: true })
      .then(() => {
        this.updateCloudSyncBadge(true);
      })
      .catch(err => {
        console.warn('Failed to push state to Firestore:', err);
        this.updateCloudSyncBadge(false, err.message);
      });
  }

  // Authentication & Member Operations
  authenticate(memberId, pin) {
    const member = this.members.find(m => m.id === memberId);
    if (!member) return { success: false, message: 'Member not found in registry.' };
    if (member.pin !== String(pin).trim()) return { success: false, message: 'Incorrect 4-digit security PIN.' };

    this.currentMember = member;
    this.currentRole = member.role;
    localStorage.setItem('ANNGAN_AUTH_SESSION', JSON.stringify(member));
    return { success: true, member };
  }

  logout() {
    this.currentMember = null;
    this.currentRole = 'Staff';
    localStorage.removeItem('ANNGAN_AUTH_SESSION');
  }

  addMember(name, role, phone, pin, title) {
    if (this.currentRole !== 'CEO') {
      throw new Error('Unauthorized: Only CEO can register new team members.');
    }
    const cleanPin = String(pin).trim();
    if (!/^\d{4}$/.test(cleanPin)) {
      throw new Error('PIN must be exactly 4 digits.');
    }
    const newId = `USR-${String(this.members.length + 1).padStart(3, '0')}`;
    const newMember = {
      id: newId,
      name: name.trim(),
      role: role === 'CEO' ? 'CEO' : 'Staff',
      phone: phone.trim() || 'N/A',
      pin: cleanPin,
      title: title.trim() || (role === 'CEO' ? 'Executive Director' : 'Staff Desk')
    };
    this.members.push(newMember);
    this.saveState();
    return newMember;
  }

  deleteMember(memberId) {
    if (this.currentRole !== 'CEO') {
      throw new Error('Unauthorized: Only CEO can remove team members.');
    }
    if (this.currentMember && this.currentMember.id === memberId) {
      throw new Error('Cannot delete your own active CEO account.');
    }
    this.members = this.members.filter(m => m.id !== memberId);
    this.saveState();
    return true;
  }

  updateMemberPin(memberId, newPin) {
    const member = this.members.find(m => m.id === memberId);
    if (!member) throw new Error('Member not found.');
    if (this.currentRole !== 'CEO' && (!this.currentMember || this.currentMember.id !== memberId)) {
      throw new Error('Unauthorized to change this member PIN.');
    }
    const cleanPin = String(newPin).trim();
    if (!/^\d{4}$/.test(cleanPin)) {
      throw new Error('PIN must be exactly 4 digits.');
    }
    member.pin = cleanPin;
    this.saveState();
    if (this.currentMember && this.currentMember.id === memberId) {
      this.currentMember.pin = cleanPin;
      localStorage.setItem('ANNGAN_AUTH_SESSION', JSON.stringify(this.currentMember));
    }
    return true;
  }

  updateCloudSyncBadge(isActive, errorMsg = '') {
    if (typeof document === 'undefined') return;
    const badge = document.getElementById('live-cloud-badge');
    const statusText = document.getElementById('cloud-sync-status-text');
    const statusBadge = document.getElementById('cloud-sync-badge-status');

    if (badge) {
      if (isActive) {
        badge.className = 'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
        badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> Live Cloud Synced`;
      } else {
        badge.className = 'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30';
        badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span> Local Offline`;
      }
    }
    if (statusBadge) {
      statusBadge.className = isActive ? 'px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800' : 'px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800';
      statusBadge.innerText = isActive ? 'Cloud Synced' : 'Local Offline';
    }
    if (statusText) {
      statusText.innerHTML = isActive
        ? `<span class="text-emerald-700 font-bold flex items-center gap-1.5"><i class="fa-solid fa-cloud-check text-emerald-600"></i> Firestore Connected & Live Synced (anngan-ledger-crm)</span>`
        : `<span class="text-amber-800 font-semibold flex items-center gap-1.5"><i class="fa-solid fa-cloud-slash text-amber-600"></i> Local Storage Mode ${errorMsg ? '(' + errorMsg + ')' : ''}</span>`;
    }
  }

  // Push Notifications API
  async requestNotificationPermission() {
    if (!('Notification' in window)) {
      alert('Your browser or device does not support system push notifications.');
      return false;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      this.notificationsEnabled = true;
      this.saveState();
      this.sendPushNotification('🔔 Notifications Active!', 'Anngan CRM will now buzz and alert you for file issuance requests and approvals.');
      return true;
    }
    return false;
  }

  sendPushNotification(title, body) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.ready.then(reg => {
          reg.showNotification(title, {
            body,
            icon: 'icon-192.png',
            badge: 'icon-192.png',
            vibrate: [200, 100, 200]
          });
        });
      } else {
        new Notification(title, {
          body,
          icon: 'icon-192.png'
        });
      }
    } catch (e) {
      console.warn('Could not fire notification:', e);
    }
  }

  // Date Range Filtering for Historical Reports
  getFilteredTransactions(period = 'all', startDate = null, endDate = null) {
    const now = new Date();
    if (period === 'all') return this.transactions;

    if (period === 'today') {
      const todayStr = now.toISOString().split('T')[0];
      return this.transactions.filter(t => t.date.startsWith(todayStr));
    }

    if (period === 'week') {
      const day = now.getDay();
      const diffToSunday = day;
      const startOfWeek = new Date(now);
      startOfWeek.setDate(now.getDate() - diffToSunday);
      startOfWeek.setHours(0, 0, 0, 0);

      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);

      return this.transactions.filter(t => {
        const d = new Date(t.date);
        return d >= startOfWeek && d <= endOfWeek;
      });
    }

    if (period === 'month') {
      const year = now.getFullYear();
      const month = now.getMonth();
      const startOfMonth = new Date(year, month, 1);
      const endOfMonth = new Date(year, month + 1, 0, 23, 59, 59);

      return this.transactions.filter(t => {
        const d = new Date(t.date);
        return d >= startOfMonth && d <= endOfMonth;
      });
    }

    if (period === 'custom' && startDate && endDate) {
      const start = new Date(startDate + 'T00:00:00');
      const end = new Date(endDate + 'T23:59:59');
      return this.transactions.filter(t => {
        const d = new Date(t.date);
        return d >= start && d <= end;
      });
    }

    return this.transactions;
  }

  resetToDefault() {
    localStorage.removeItem(this.storageKey);
    this.loadState();
  }

  // Format PKR
  static formatPKR(val) {
    if (val === undefined || val === null || isNaN(val)) return 'PKR 0';
    return 'PKR ' + Math.round(val).toLocaleString('en-PK');
  }

  // Calculate live inventory
  getInventory() {
    const inv = {};
    for (const cat in this.rates) {
      inv[cat] = {
        base: this.initialStock[cat] || 0,
        in: 0,
        outApproved: 0,
        outPending: 0,
        available: 0
      };
    }

    this.transactions.forEach(trx => {
      // Direct Intake
      if (trx.type === 'intake') {
        if (inv[trx.category]) {
          inv[trx.category].in += Number(trx.quantity);
        }
      }
      // Issuance
      else if (trx.type === 'issuance') {
        if (inv[trx.category]) {
          if (trx.approvalStatus === 'approved') {
            inv[trx.category].outApproved += Number(trx.quantity);
          } else if (trx.approvalStatus === 'pending') {
            inv[trx.category].outPending += Number(trx.quantity);
          }
        }
      }
      // Exchange (Target file issued out, source files taken in)
      else if (trx.type === 'exchange') {
        // Target file issued out (requires CEO approval)
        if (inv[trx.category]) {
          if (trx.approvalStatus === 'approved') {
            inv[trx.category].outApproved += Number(trx.quantity);
          } else if (trx.approvalStatus === 'pending') {
            inv[trx.category].outPending += Number(trx.quantity);
          }
        }
        // Source files taken in from dealer
        const inCat = trx.categoryIn || trx.exchangeInDetails;
        const inCount = Number(trx.quantityIn || trx.exchangeInCount || 0);
        if (inCat && inv[inCat]) {
          inv[inCat].in += inCount;
        }
      }
    });

    for (const cat in inv) {
      inv[cat].available = inv[cat].base + inv[cat].in - inv[cat].outApproved - inv[cat].outPending;
    }

    return inv;
  }

  // Calculate Cash Flow summary (Strictly Cash & Online)
  getCashFlowSummary() {
    let cashIn = 0;
    let onlineIn = 0;
    let liquidCashOut = 0;

    this.transactions.forEach(trx => {
      const rec = Number(trx.cashReceived || 0);
      const paid = Number(trx.cashPaid || 0);
      liquidCashOut += paid;

      if (trx.paymentMode === 'Cash') {
        cashIn += rec;
      } else if (trx.paymentMode === 'Online Transfer' || trx.paymentMode === 'Online') {
        onlineIn += rec;
      } else {
        cashIn += rec;
      }
    });

    const liquidCashIn = cashIn + onlineIn;
    const netCashBalance = liquidCashIn - liquidCashOut;

    return {
      cashIn,
      onlineIn,
      liquidCashIn,
      liquidCashOut,
      netCashBalance
    };
  }

  // Duplicate Serial Number Guard (Guards both outgoing and incoming exchange serials)
  checkSerialDuplicates(serialsToCheck, currentTrxId = null, serialsInToCheck = null) {
    const listOut = Array.isArray(serialsToCheck) ? serialsToCheck : [];
    const listIn = Array.isArray(serialsInToCheck) ? serialsInToCheck : [];
    if (!listOut.length && !listIn.length) return { hasDuplicate: false, duplicates: [] };

    const seenInTrx = new Map();
    // Gather all existing serials from approved and pending transactions
    for (const trx of this.transactions) {
      if (currentTrxId && trx.id === currentTrxId) continue;
      if (trx.approvalStatus === 'rejected') continue;

      if (trx.serials && Array.isArray(trx.serials)) {
        for (const s of trx.serials) {
          const clean = s.trim().toUpperCase();
          if (clean) {
            seenInTrx.set(clean, { trxId: trx.id, type: trx.type, status: trx.approvalStatus, side: 'Issued' });
          }
        }
      }
      if (trx.serialsIn && Array.isArray(trx.serialsIn)) {
        for (const s of trx.serialsIn) {
          const clean = s.trim().toUpperCase();
          if (clean) {
            seenInTrx.set(clean, { trxId: trx.id, type: trx.type, status: trx.approvalStatus, side: 'Received' });
          }
        }
      }
    }

    const duplicates = [];
    const internalDuplicates = new Set();

    // Check outgoing serials
    for (const s of listOut) {
      const clean = s.trim().toUpperCase();
      if (!clean) continue;

      if (internalDuplicates.has(clean)) {
        duplicates.push({ serial: clean, reason: 'Duplicate in current input list' });
      } else {
        internalDuplicates.add(clean);
      }

      if (seenInTrx.has(clean)) {
        const match = seenInTrx.get(clean);
        duplicates.push({
          serial: clean,
          reason: `Already registered in transaction ${match.trxId} (${match.type.toUpperCase()} - ${match.side})`
        });
      }
    }

    // Check incoming serials
    for (const s of listIn) {
      const clean = s.trim().toUpperCase();
      if (!clean) continue;

      if (internalDuplicates.has(clean)) {
        duplicates.push({ serial: clean, reason: 'Serial appears in both incoming & outgoing or is duplicated' });
      } else {
        internalDuplicates.add(clean);
      }

      if (seenInTrx.has(clean)) {
        const match = seenInTrx.get(clean);
        duplicates.push({
          serial: clean,
          reason: `Already registered in transaction ${match.trxId} (${match.type.toUpperCase()} - ${match.side})`
        });
      }
    }

    return {
      hasDuplicate: duplicates.length > 0,
      duplicates
    };
  }

  // Add Transaction
  addTransaction(trxData) {
    const newId = `TRX-${new Date().getFullYear()}-${String(this.transactions.length + 801).padStart(4, '0')}`;
    const rateApplied = Number(trxData.rateApplied) || (this.rates[trxData.category] || 0);
    const quantity = Number(trxData.quantity) || 0;
    const totalValue = Number(trxData.totalValue) || (quantity * rateApplied);

    const isExchange = trxData.type === 'exchange';
    const categoryIn = isExchange ? (trxData.categoryIn || trxData.exchangeInDetails || '') : null;
    const quantityIn = isExchange ? Number(trxData.quantityIn || trxData.exchangeInCount || 0) : 0;
    const rateIn = isExchange ? (Number(trxData.rateIn) || (this.rates[categoryIn] || 0)) : 0;
    const totalValueIn = isExchange ? (Number(trxData.totalValueIn) || (quantityIn * rateIn)) : 0;
    const serialsIn = isExchange ? (trxData.serialsIn || []) : [];
    const balanceDifference = isExchange ? (totalValue - totalValueIn) : 0;

    let approvalStatus = 'approved';
    let approvedBy = 'Staff Direct Intake';
    let approvedAt = new Date().toISOString();

    // If issuance or exchange involving file issuance, gate behind CEO approval
    if (trxData.type === 'issuance' || trxData.type === 'exchange') {
      if (this.currentRole === 'CEO') {
        approvalStatus = 'approved';
        approvedBy = this.currentMember ? `${this.currentMember.name} (CEO Direct Sign-off)` : 'CEO Direct Sign-off';
      } else {
        approvalStatus = 'pending';
        approvedBy = null;
        approvedAt = null;
      }
    }

    const transaction = {
      id: newId,
      date: new Date().toISOString(),
      dealerName: trxData.dealerName,
      contact: trxData.contact,
      type: trxData.type,
      category: trxData.category,
      quantity: quantity,
      rateApplied: rateApplied,
      totalValue: totalValue,
      paymentMode: trxData.paymentMode,
      cashReceived: Number(trxData.cashReceived || 0),
      cashPaid: Number(trxData.cashPaid || 0),
      remarks: trxData.remarks || '',
      serials: trxData.serials || [],
      // Two-Way Exchange Fields
      categoryIn,
      quantityIn,
      rateIn,
      totalValueIn,
      serialsIn,
      balanceDifference,
      exchangeInDetails: categoryIn,
      exchangeInCount: quantityIn,
      exchangeInValue: totalValueIn,
      approvalStatus,
      approvedBy,
      approvedAt
    };

    this.transactions.unshift(transaction);
    this.saveState();

    // Push notification trigger
    if (approvalStatus === 'pending') {
      const summaryMsg = isExchange 
        ? `Exchange trade: ${quantityIn}x ${categoryIn} ➔ ${quantity}x ${transaction.category}` 
        : `${transaction.quantity}x ${transaction.category}`;
      this.sendPushNotification(
        '🚨 CEO Approval Required',
        `Staff logged ${summaryMsg} for ${transaction.dealerName}. Review on dashboard.`
      );
    }
    return transaction;
  }

  // CEO Approval Action (Strictly Gated to CEO)
  processApproval(trxId, action, rejectionNotes = '') {
    if (this.currentRole !== 'CEO') {
      alert('Access Denied: Only the CEO is authorized to approve or reject file issuances.');
      return false;
    }
    const trx = this.transactions.find(t => t.id === trxId);
    if (!trx) return false;

    const approverTitle = this.currentMember ? `${this.currentMember.name} (CEO)` : 'CEO (Executive Gate)';
    if (action === 'approve') {
      trx.approvalStatus = 'approved';
      trx.approvedBy = approverTitle;
      trx.approvedAt = new Date().toISOString();
      this.sendPushNotification(
        '✅ File Issuance Approved',
        `Transaction ${trx.id} signed off by ${approverTitle}. Files officially released.`
      );
    } else if (action === 'reject') {
      trx.approvalStatus = 'rejected';
      trx.approvedBy = `${approverTitle} (Rejected: ${rejectionNotes || 'Not cleared'})`;
      trx.approvedAt = new Date().toISOString();
      trx.rejectionReason = rejectionNotes;
      this.sendPushNotification(
        '❌ File Issuance Rejected',
        `Transaction ${trx.id} rejected by ${approverTitle} (${rejectionNotes || 'Unverified'}).`
      );
    }
    this.saveState();
    return true;
  }

  // Update Daily Rates (Strictly Gated to CEO)
  updateRates(newRates, updaterName = null) {
    if (this.currentRole !== 'CEO') {
      throw new Error('Access Denied: Only the CEO can calibrate daily market rates.');
    }
    const author = updaterName || (this.currentMember ? this.currentMember.name : 'CEO');
    const changes = [];
    for (const cat in newRates) {
      if (this.rates[cat] !== undefined && this.rates[cat] !== newRates[cat]) {
        const oldVal = Number(this.rates[cat]) || 0;
        const newVal = Number(newRates[cat]) || 0;
        changes.push(`${cat}: PKR ${oldVal.toLocaleString()} -> PKR ${newVal.toLocaleString()}`);
        this.rates[cat] = newVal;
      }
    }

    if (changes.length > 0) {
      this.rateAuditLog.unshift({
        date: new Date().toLocaleString('en-PK'),
        updatedBy: author,
        changes: changes.join(' | ')
      });
      this.saveState();
    }
  }

  // Dealer Ledger Khata stats
  getDealerKhata(dealerName) {
    const trxs = this.transactions.filter(t => t.dealerName === dealerName);
    let totalFilesSubmitted = 0;
    let totalFilesReceived = 0;
    let cashPaidByDealer = 0;
    let cashReceivedByDealer = 0;
    let pendingApprovals = 0;

    trxs.forEach(t => {
      if (t.approvalStatus === 'rejected') return;

      if (t.type === 'intake') {
        totalFilesSubmitted += t.quantity;
        cashPaidByDealer += t.cashReceived;
        cashReceivedByDealer += t.cashPaid;
      } else if (t.type === 'issuance') {
        if (t.approvalStatus === 'approved') {
          totalFilesReceived += t.quantity;
        } else if (t.approvalStatus === 'pending') {
          pendingApprovals += t.quantity;
        }
        cashPaidByDealer += t.cashReceived;
        cashReceivedByDealer += t.cashPaid;
      } else if (t.type === 'exchange') {
        totalFilesSubmitted += (t.exchangeInCount || 0);
        if (t.approvalStatus === 'approved') {
          totalFilesReceived += t.quantity;
        } else if (t.approvalStatus === 'pending') {
          pendingApprovals += t.quantity;
        }
        cashPaidByDealer += t.cashReceived;
        cashReceivedByDealer += t.cashPaid;
      }
    });

    const netCashBalance = cashPaidByDealer - cashReceivedByDealer; // Positive = Dealer has paid surplus, Negative = Dealer owes office

    return {
      dealerName,
      totalFilesSubmitted,
      totalFilesReceived,
      pendingApprovals,
      cashPaidByDealer,
      cashReceivedByDealer,
      netCashBalance,
      transactions: trxs
    };
  }

  // Generate WhatsApp Message
  generateWhatsAppText(trx) {
    const dateFormatted = new Date(trx.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const serialsList = (trx.serials && trx.serials.length) ? trx.serials.join(', ') : 'None specified';
    const statusText = trx.approvalStatus === 'approved' 
      ? '✅ APPROVED & ISSUED' 
      : trx.approvalStatus === 'pending' 
        ? '⏳ PENDING CEO APPROVAL' 
        : '❌ REJECTED';

    if (trx.type === 'exchange') {
      const serialsInList = (trx.serialsIn && trx.serialsIn.length) ? trx.serialsIn.join(', ') : 'None specified';
      const netCashText = trx.cashReceived > 0 
        ? `${MghCrmStore.formatPKR(trx.cashReceived)} (Received from Dealer)`
        : trx.cashPaid > 0 
          ? `${MghCrmStore.formatPKR(trx.cashPaid)} (Office Refund to Dealer)`
          : 'PKR 0 (Exact Parity / Even Exchange)';

      return `🏡 *ANNGAN LEDGER CRM*
*OFFICIAL TWO-WAY FILE EXCHANGE RECEIPT*
*Inventory Context:* MGH Pakistan Housing Files
----------------------------------------
*Receipt ID:* ${trx.id}
*Date:* ${dateFormatted}
*Dealer:* ${trx.dealerName} (${trx.contact})
*Transaction:* FILE EXCHANGE TRADE

📥 *FILES RECEIVED FROM DEALER (INCOMING):*
• *Category:* ${trx.categoryIn || trx.exchangeInDetails || 'N/A'}
• *Quantity:* ${trx.quantityIn || trx.exchangeInCount || 0} File(s)
• *Rate In:* ${MghCrmStore.formatPKR(trx.rateIn || 0)}
• *Total In Valuation:* ${MghCrmStore.formatPKR(trx.totalValueIn || 0)}
• *Serials Received:* ${serialsInList}

📤 *FILES RELEASED IN RETURN (OUTGOING):*
• *Category:* ${trx.category}
• *Quantity:* ${trx.quantity} File(s)
• *Rate Out:* ${MghCrmStore.formatPKR(trx.rateApplied)}
• *Total Out Valuation:* ${MghCrmStore.formatPKR(trx.totalValue)}
• *Serials Issued:* ${serialsList}

💰 *FINANCIAL SETTLEMENT:*
• *Value Difference:* ${MghCrmStore.formatPKR(Math.abs((trx.totalValue || 0) - (trx.totalValueIn || 0)))}
• *Cash Adjustment:* ${netCashText}
• *Payment Mode:* ${trx.paymentMode}
• *CEO Authority Status:* ${statusText}
${trx.approvedBy ? `*Executive Stamp:* ${trx.approvedBy}\n` : ''}• *Office Notes:* ${trx.remarks || 'Standard exchange trade settlement'}
----------------------------------------
_Anngan Ledger CRM - Verified Digital Khata System_
_Official Accounts Desk_`;
    }

    return `🏡 *ANNGAN LEDGER CRM*
*OFFICIAL TRANSACTION RECEIPT*
*Inventory Context:* MGH Pakistan Housing Files
----------------------------------------
*Receipt ID:* ${trx.id}
*Date:* ${dateFormatted}
*Dealer:* ${trx.dealerName} (${trx.contact})
*Transaction Type:* ${trx.type.toUpperCase()}
*File Category:* ${trx.category}
*Quantity:* ${trx.quantity} File(s)
*Daily Locked Rate:* ${MghCrmStore.formatPKR(trx.rateApplied)}
*Total Value:* ${MghCrmStore.formatPKR(trx.totalValue)}
*Payment Mode:* ${trx.paymentMode}
*Cash Received:* ${MghCrmStore.formatPKR(trx.cashReceived)}
*Cash Paid (Office):* ${MghCrmStore.formatPKR(trx.cashPaid)}
*Physical File Serials:*
${serialsList}
*CEO Status:* ${statusText}
${trx.approvedBy ? `*Approval Stamp:* ${trx.approvedBy}` : ''}
*Remarks:* ${trx.remarks || 'Standard office filing'}
----------------------------------------
_Anngan Ledger CRM - Verified Digital Khata System_
_Official Accounts Desk_`;
  }

  // CEO Alert message
  generateCeoAlertText(trx) {
    if (trx.type === 'exchange') {
      const serialsOutList = (trx.serials && trx.serials.length) ? trx.serials.join(', ') : 'Pending allocation';
      const serialsInList = (trx.serialsIn && trx.serialsIn.length) ? trx.serialsIn.join(', ') : 'None listed';
      const cashText = trx.cashReceived > 0 
        ? `Recv: ${MghCrmStore.formatPKR(trx.cashReceived)}` 
        : (trx.cashPaid > 0 ? `Paid: ${MghCrmStore.formatPKR(trx.cashPaid)}` : 'Even Parity');

      return `🚨 *ANNGAN CRM - CEO APPROVAL GATE (FILE EXCHANGE)*
Staff has logged a two-way file exchange requiring your executive sign-off before physical files can be handed out:

• *Trx ID:* ${trx.id}
• *Dealer:* ${trx.dealerName} (${trx.contact})
• *Trade:* ${trx.quantityIn}x ${trx.categoryIn} ➔ ${trx.quantity}x ${trx.category}
• *Valuation:* In: ${MghCrmStore.formatPKR(trx.totalValueIn)} | Out: ${MghCrmStore.formatPKR(trx.totalValue)}
• *Net Cash:* ${cashText} (${trx.paymentMode})
• *Serials Received:* ${serialsInList}
• *Serials to Release:* ${serialsOutList}

Please review on the Anngan CRM Dashboard to Approve or Reject before physical handover.`;
    }

    const serialsList = (trx.serials && trx.serials.length) ? trx.serials.join(', ') : 'Pending allocation';
    return `🚨 *ANNGAN CRM - CEO APPROVAL GATE*
Admin staff has submitted a file issuance request requiring your executive approval:

• *Trx ID:* ${trx.id}
• *Dealer:* ${trx.dealerName}
• *File:* ${trx.quantity}x ${trx.category} (MGH Files)
• *Value:* ${MghCrmStore.formatPKR(trx.totalValue)}
• *Payment Mode:* ${trx.paymentMode}
• *Serials:* ${serialsList}

Please review on the Anngan CRM Dashboard to Approve or Reject before physical handover.`;
  }
}

// Global Store Instance
window.mghStore = new MghCrmStore();
