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
    paymentMode: 'Check/PDC',
    cashReceived: 0,
    cashPaid: 0,
    remarks: 'Pending check clearance (Meezan Bank Chk #881293)',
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

const DEFAULT_PDCS = [
  {
    id: 'PDC-101',
    checkNumber: 'MCB-992140',
    bankName: 'Muslim Commercial Bank (MCB)',
    dealerName: 'Al-Madina Real Estate',
    contact: '+923005123456',
    amount: 1500000,
    issueDate: '2026-11-15',
    maturityDate: '2026-11-25',
    status: 'pending',
    linkedTrxId: 'TRX-2026-0790',
    remarks: 'Remaining balance for 1 Kanal issuance'
  },
  {
    id: 'PDC-102',
    checkNumber: 'HBL-455201',
    bankName: 'Habib Bank Limited (HBL)',
    dealerName: 'Mangla City Associates',
    contact: '+923451122334',
    amount: 2500000,
    issueDate: '2026-11-20',
    maturityDate: '2026-11-28',
    status: 'pending',
    linkedTrxId: 'TRX-2026-0804',
    remarks: 'Post dated security check for 10 Marla files'
  },
  {
    id: 'PDC-103',
    checkNumber: 'BAHL-771239',
    bankName: 'Bank AL Habib',
    dealerName: 'Chaudhry & Sons Builders',
    contact: '+923218765432',
    amount: 1200000,
    issueDate: '2026-11-10',
    maturityDate: '2026-11-22',
    status: 'cleared',
    linkedTrxId: 'TRX-2026-0785',
    remarks: 'Cleared by branch manager on 22 Nov',
    clearedAt: '2026-11-22T11:00:00'
  }
];

// App State Management
class MghCrmStore {
  constructor() {
    this.storageKey = 'MGH_CRM_STATE_V1';
    this.currentRole = 'CEO'; // 'CEO' or 'Admin'
    this.activeTab = 'dashboard';
    this.loadState();
  }

  loadState() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        this.rates = parsed.rates || { ...DEFAULT_RATES };
        this.dealers = parsed.dealers || [...DEFAULT_DEALERS];
        this.transactions = parsed.transactions || [...DEFAULT_TRANSACTIONS];
        this.pdcs = parsed.pdcs || [...DEFAULT_PDCS];
        this.initialStock = parsed.initialStock || { ...DEFAULT_INITIAL_STOCK };
        this.ceoPhone = parsed.ceoPhone || '+923005123456';
        this.firebaseConfig = parsed.firebaseConfig || null;
        this.notificationsEnabled = parsed.notificationsEnabled || false;
        this.rateAuditLog = parsed.rateAuditLog || [
          { date: '2026-11-20 09:00', updatedBy: 'CEO', changes: 'Initial market rates calibrated for November cycle' }
        ];
        return;
      }
    } catch (e) {
      console.warn('Error reading from localStorage, using default data:', e);
    }

    // Default Fallback
    this.rates = { ...DEFAULT_RATES };
    this.dealers = [...DEFAULT_DEALERS];
    this.transactions = [...DEFAULT_TRANSACTIONS];
    this.pdcs = [...DEFAULT_PDCS];
    this.initialStock = { ...DEFAULT_INITIAL_STOCK };
    this.ceoPhone = '+923005123456';
    this.firebaseConfig = null;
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
      pdcs: this.pdcs,
      initialStock: this.initialStock,
      ceoPhone: this.ceoPhone,
      firebaseConfig: this.firebaseConfig,
      notificationsEnabled: this.notificationsEnabled,
      rateAuditLog: this.rateAuditLog
    };
    localStorage.setItem(this.storageKey, JSON.stringify(data));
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
        // Target file issued
        if (inv[trx.category]) {
          if (trx.approvalStatus === 'approved') {
            inv[trx.category].outApproved += Number(trx.quantity);
          } else if (trx.approvalStatus === 'pending') {
            inv[trx.category].outPending += Number(trx.quantity);
          }
        }
        // Source files taken in
        if (trx.exchangeInDetails && inv['Green Slip']) {
          // If source was green slips
          inv['Green Slip'].in += Number(trx.exchangeInCount || 0);
        }
      }
    });

    for (const cat in inv) {
      inv[cat].available = inv[cat].base + inv[cat].in - inv[cat].outApproved - inv[cat].outPending;
    }

    return inv;
  }

  // Calculate Cash Flow summary
  getCashFlowSummary() {
    let liquidCashIn = 0;
    let liquidCashOut = 0;
    let pendingPdcAmount = 0;
    let clearedPdcAmount = 0;

    this.transactions.forEach(trx => {
      if (trx.paymentMode === 'Cash' || trx.paymentMode === 'Online Transfer') {
        liquidCashIn += Number(trx.cashReceived || 0);
        liquidCashOut += Number(trx.cashPaid || 0);
      }
    });

    // PDCs
    this.pdcs.forEach(pdc => {
      if (pdc.status === 'pending') {
        pendingPdcAmount += Number(pdc.amount || 0);
      } else if (pdc.status === 'cleared') {
        clearedPdcAmount += Number(pdc.amount || 0);
      }
    });

    // Note: Cleared PDCs count into realized cash
    const totalRealizedIn = liquidCashIn + clearedPdcAmount;
    const netCashBalance = totalRealizedIn - liquidCashOut;

    return {
      liquidCashIn: totalRealizedIn,
      liquidCashOut,
      netCashBalance,
      pendingPdcAmount,
      clearedPdcAmount
    };
  }

  // Duplicate Serial Number Guard
  checkSerialDuplicates(serialsToCheck, currentTrxId = null) {
    if (!serialsToCheck || !serialsToCheck.length) return { hasDuplicate: false };

    const seenInTrx = new Map();
    // Gather all existing serials from approved and pending transactions
    for (const trx of this.transactions) {
      if (currentTrxId && trx.id === currentTrxId) continue;
      if (trx.approvalStatus === 'rejected') continue;

      if (trx.serials && Array.isArray(trx.serials)) {
        for (const s of trx.serials) {
          const clean = s.trim().toUpperCase();
          if (clean) {
            seenInTrx.set(clean, { trxId: trx.id, type: trx.type, status: trx.approvalStatus });
          }
        }
      }
    }

    // Check input serials
    const duplicates = [];
    const internalDuplicates = new Set();
    for (const s of serialsToCheck) {
      const clean = s.trim().toUpperCase();
      if (!clean) continue;

      if (internalDuplicates.has(clean)) {
        duplicates.push({ serial: clean, reason: 'Duplicate in current entry input' });
      } else {
        internalDuplicates.add(clean);
      }

      if (seenInTrx.has(clean)) {
        const match = seenInTrx.get(clean);
        duplicates.push({
          serial: clean,
          reason: `Already registered in transaction ${match.trxId} (${match.type.toUpperCase()} - ${match.status.toUpperCase()})`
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
    const rateApplied = this.rates[trxData.category] || 0;

    let approvalStatus = 'approved';
    let approvedBy = 'Staff Direct Intake';
    let approvedAt = new Date().toISOString();

    // If issuance or exchange involving file issuance, gate behind CEO approval
    if (trxData.type === 'issuance' || trxData.type === 'exchange') {
      if (this.currentRole === 'CEO') {
        approvalStatus = 'approved';
        approvedBy = 'CEO Direct Sign-off';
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
      quantity: Number(trxData.quantity),
      rateApplied: rateApplied,
      totalValue: Number(trxData.quantity) * rateApplied,
      paymentMode: trxData.paymentMode,
      cashReceived: Number(trxData.cashReceived || 0),
      cashPaid: Number(trxData.cashPaid || 0),
      remarks: trxData.remarks || '',
      serials: trxData.serials || [],
      exchangeInDetails: trxData.exchangeInDetails || null,
      exchangeInCount: trxData.exchangeInCount || 0,
      exchangeInValue: trxData.exchangeInValue || 0,
      serialsIn: trxData.serialsIn || [],
      approvalStatus,
      approvedBy,
      approvedAt
    };

    // If payment is check, register into PDC
    if (trxData.paymentMode === 'Check/PDC' && trxData.checkNumber) {
      this.pdcs.push({
        id: `PDC-${Date.now().toString().slice(-4)}`,
        checkNumber: trxData.checkNumber,
        bankName: trxData.bankName || 'Specified Bank',
        dealerName: trxData.dealerName,
        contact: trxData.contact,
        amount: Number(trxData.cashReceived || trxData.totalValue),
        issueDate: new Date().toISOString().split('T')[0],
        maturityDate: trxData.maturityDate || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
        status: 'pending',
        linkedTrxId: newId,
        remarks: trxData.remarks || 'Registered from transaction'
      });
    }

    this.transactions.unshift(transaction);
    this.saveState();

    // Push notification trigger
    if (approvalStatus === 'pending') {
      this.sendPushNotification(
        '🚨 CEO Approval Required',
        `Staff logged ${transaction.quantity}x ${transaction.category} for ${transaction.dealerName}. Review on dashboard.`
      );
    }
    return transaction;
  }

  // CEO Approval Action
  processApproval(trxId, action, rejectionNotes = '') {
    const trx = this.transactions.find(t => t.id === trxId);
    if (!trx) return false;

    if (action === 'approve') {
      trx.approvalStatus = 'approved';
      trx.approvedBy = 'CEO (Executive Digital Gate)';
      trx.approvedAt = new Date().toISOString();
      this.sendPushNotification(
        '✅ File Issuance Approved',
        `Transaction ${trx.id} signed off by CEO. Files officially released.`
      );
    } else if (action === 'reject') {
      trx.approvalStatus = 'rejected';
      trx.approvedBy = `CEO (Rejected: ${rejectionNotes || 'Not cleared'})`;
      trx.approvedAt = new Date().toISOString();
      trx.rejectionReason = rejectionNotes;
      this.sendPushNotification(
        '❌ File Issuance Rejected',
        `Transaction ${trx.id} rejected by CEO (${rejectionNotes || 'Unverified'}).`
      );
    }
    this.saveState();
    return true;
  }

  // Update Daily Rates (Admin & CEO Only)
  updateRates(newRates, updaterName = 'CEO') {
    const changes = [];
    for (const cat in newRates) {
      if (this.rates[cat] !== newRates[cat]) {
        changes.push(`${cat}: PKR ${this.rates[cat].toLocaleString()} -> PKR ${newRates[cat].toLocaleString()}`);
        this.rates[cat] = Number(newRates[cat]);
      }
    }

    if (changes.length > 0) {
      this.rateAuditLog.unshift({
        date: new Date().toLocaleString('en-PK'),
        updatedBy: updaterName,
        changes: changes.join(' | ')
      });
      this.saveState();
    }
  }

  // Update PDC status
  updatePdcStatus(pdcId, newStatus) {
    const pdc = this.pdcs.find(p => p.id === pdcId);
    if (!pdc) return false;

    pdc.status = newStatus;
    if (newStatus === 'cleared') {
      pdc.clearedAt = new Date().toISOString();
    }
    this.saveState();
    return true;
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
