/* ============================================================
   GXO Tasks – Practice Tool App Logic
   ============================================================ */

// ── State ────────────────────────────────────────────────────
let tasks = JSON.parse(localStorage.getItem('gxo_tasks') || 'null') || getDefaultTasks();
let notifications = JSON.parse(localStorage.getItem('gxo_notifs') || '[]');
let selectedTaskId = null;
let currentView = 'list';
let sortField = null;
let sortDir = 1;
let scheduledEventsRun = JSON.parse(localStorage.getItem('gxo_events') || '{}');

function getDefaultTasks() {
  const today = new Date();
  const d = (offset) => {
    const dt = new Date(today);
    dt.setDate(dt.getDate() + offset);
    return dt.toISOString().slice(0, 10);
  };
  return [
    {
      id: 'T283923876', title: 'LDC RACK DELIVERY, 0 | BBU TRANSFER | SHQ-11042',
      status: 'Icebox', priority: 'Mid', size: 'M',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'Rack delivery and BBU transfer task for SHQ-11042. Please coordinate with receiving team.',
      requestNum: '5781001', shq: '11042', fbpn: '23-011042 x 12', from: 'LDC', to: 'BBU',
      requestedBy: 'Supervisor', dueDate: d(3), tags: ['ldc-logistics'],
      subscribers: ['Aaron Carter', 'Bobby Kellum', 'Chris Rivera'],
      attachments: [], subtasks: [], blockedBy: [], blocking: [],
      comments: [
        { author: 'Supervisor', time: fmtNow(-2), text: 'Please confirm receipt once racks arrive at destination.' }
      ], progress: 10, createdAt: new Date().toISOString()
    },
    {
      id: 'T283923877', title: 'LDV RACK DELIVERY, 0 | BBU TRANSFER | SHQ-11043',
      status: 'Icebox', priority: 'Low', size: 'S',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'LDV rack delivery and BBU transfer for SHQ-11043.',
      requestNum: '5781002', shq: '11043', fbpn: '23-011043 x 6', from: 'LDV', to: 'BBU',
      requestedBy: 'Supervisor', dueDate: d(5), tags: ['ldv-logistics'],
      subscribers: ['Dennis Hernandez', 'Gabriel Lee'],
      attachments: [], subtasks: [], blockedBy: [], blocking: [],
      comments: [], progress: 0, createdAt: new Date().toISOString()
    },
    {
      id: 'T283901110', title: 'Material Transfer | 1149218 | CVS to IPA',
      status: 'In Progress', priority: 'High', size: 'L',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: true,
      description: 'Task was created to document updates on material shipping from CVS to IPA.\n\nRequest Number: 5781003\nSHQ: 1149218\nFBPN: 23-014921 x 18\nRequested by: Bobby Kellum',
      requestNum: '5781003', shq: '1149218', fbpn: '23-014921 x 18', from: 'CVS', to: 'IPA',
      requestedBy: 'Bobby Kellum', dueDate: d(1), tags: ['cvs-logistics'],
      subscribers: ['Alexander Appiah-Kubi Jr.', 'Alvaro Lazo', 'Brian Montano', 'Carlos Meza'],
      attachments: [], subtasks: [
        { id: 's1', title: 'Confirm shipment with CVS dock', status: 'Completed', done: true },
        { id: 's2', title: 'Update tracking number in system', status: 'In Progress', done: false }
      ], blockedBy: [], blocking: [],
      comments: [
        { author: 'Bobby Kellum', time: fmtNow(-3), text: 'Hello @. The material listed in this task has been shipped under SHQ-XXXXX. Could you please assist with passing the task to the appropriate receiving personnel? Thank you!' },
        { author: 'Your Name', time: fmtNow(-2), text: 'Received. Will coordinate with the IPA receiving team today.' }
      ], progress: 55, createdAt: new Date().toISOString()
    },
    {
      id: 'T283923878', title: 'Material Transfer | SHQ: | CVS to',
      status: 'Icebox', priority: 'Mid', size: 'M',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'Material transfer task pending SHQ assignment.',
      requestNum: '', shq: '', fbpn: '', from: 'CVS', to: '',
      requestedBy: '', dueDate: '', tags: [],
      subscribers: [], attachments: [], subtasks: [], blockedBy: [], blocking: [],
      comments: [], progress: 0, createdAt: new Date().toISOString()
    },
    {
      id: 'T284671589', title: 'Material Transfer | SHQ 1216563 | CVS to KND',
      status: 'In Progress', priority: 'High', size: 'L',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: true,
      description: 'Task was created to document updates on material shipping from CVS to KND.\n\nRequest Number: 5792298\nSHQ: 1216563\nFBPN: 23-017828 x 24\nRequested by: Bobby Kellum',
      requestNum: '5792298', shq: '1216563', fbpn: '23-017828 x 24', from: 'CVS', to: 'KND',
      requestedBy: 'Bobby Kellum', dueDate: d(2), tags: ['cvs-logistics'],
      subscribers: ['Aaron Carter', 'Alexander Appiah-Kubi Jr.', 'Alvaro Lazo', 'Ankur Pathak', 'Antonio Jovel', 'Brady Portillo', 'Brian Montano', 'Carlos Meza', 'Christopher Rivera', 'Dennis Hernandez'],
      attachments: [{ type: 'file', name: 'shipping_manifest_1216563.pdf', size: '142 KB' }],
      subtasks: [{ id: 's3', title: 'Verify FBPN count at CVS', status: 'Completed', done: true }],
      blockedBy: [], blocking: [],
      comments: [
        { author: 'Bobby Kellum', time: fmtNow(-1), text: 'Task created for material transfer SHQ 1216563 from CVS to KND.' }
      ], progress: 40, createdAt: new Date().toISOString()
    },
    {
      id: 'T284671590', title: 'Material Transfer | SHQ: 1178690 | CVS to KND',
      status: 'In Progress', priority: 'Mid', size: 'M',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'Shipping coordination from CVS to KND. SHQ 1178690.',
      requestNum: '5790111', shq: '1178690', fbpn: '23-017112 x 10', from: 'CVS', to: 'KND',
      requestedBy: 'Jay Votta', dueDate: d(4), tags: ['cvs-logistics'],
      subscribers: ['Jay Votta', 'Jose Patino', 'Kenny Carranza'],
      attachments: [], subtasks: [], blockedBy: [], blocking: [],
      comments: [], progress: 25, createdAt: new Date().toISOString()
    },
    {
      id: 'T284671591', title: 'Material Transfer | SHQ: 1222234 | CVS to IPA',
      status: 'In Progress', priority: 'High', size: 'L',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'Material transfer SHQ 1222234.',
      requestNum: '5791442', shq: '1222234', fbpn: '23-017500 x 8', from: 'CVS', to: 'IPA',
      requestedBy: 'Gabor Campos', dueDate: d(6), tags: [],
      subscribers: ['Gabor Campos', 'Luis Portillo'],
      attachments: [], subtasks: [], blockedBy: [], blocking: [],
      comments: [], progress: 30, createdAt: new Date().toISOString()
    },
    {
      id: 'T283912001', title: 'OTM Request Blocked : ASHJ Blocked MR #1',
      status: 'Blocked', priority: 'Urgent', size: 'M',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'OTM request is blocked pending approval from ASHJ team.',
      requestNum: '5782001', shq: 'ASHJ-001', fbpn: '', from: 'ASHJ', to: 'MR',
      requestedBy: 'Supervisor', dueDate: d(-1), tags: ['blocked', 'otm'],
      subscribers: ['Gerson Martinez', 'Maceo Barbosa'],
      attachments: [], subtasks: [], blockedBy: [{ id: 'T283912000', title: 'ASHJ Approval Pending' }], blocking: [],
      comments: [{ author: 'Supervisor', time: fmtNow(-1), text: 'This task is blocked until ASHJ provides written approval. Please follow up.' }],
      progress: 5, createdAt: new Date().toISOString()
    },
    {
      id: 'T283912002', title: 'OTM Request Blocked : ASHJ Blocked MR #2',
      status: 'Blocked', priority: 'Urgent', size: 'M',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'Second OTM blocked request for ASHJ.',
      requestNum: '5782002', shq: 'ASHJ-002', fbpn: '', from: 'ASHJ', to: 'MR',
      requestedBy: 'Supervisor', dueDate: d(-2), tags: ['blocked', 'otm'],
      subscribers: [], attachments: [], subtasks: [], blockedBy: [], blocking: [],
      comments: [], progress: 5, createdAt: new Date().toISOString()
    },
    {
      id: 'T283912003', title: 'OTM Request Blocked : ASHJ Blocked MR #3',
      status: 'Blocked', priority: 'High', size: 'S',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'Third OTM blocked request.',
      requestNum: '5782003', shq: 'ASHJ-003', fbpn: '', from: 'ASHJ', to: 'MR',
      requestedBy: 'Supervisor', dueDate: d(7), tags: ['otm'],
      subscribers: [], attachments: [], subtasks: [], blockedBy: [], blocking: [],
      comments: [], progress: 0, createdAt: new Date().toISOString()
    },
    {
      id: 'T283912004', title: 'OTM Request Blocked : ASHJ Blocked MR #4',
      status: 'Blocked', priority: 'High', size: 'S',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'Fourth OTM blocked request.',
      requestNum: '5782004', shq: 'ASHJ-004', fbpn: '', from: 'ASHJ', to: 'MR',
      requestedBy: 'Supervisor', dueDate: d(8), tags: ['otm'],
      subscribers: [], attachments: [], subtasks: [], blockedBy: [], blocking: [],
      comments: [], progress: 0, createdAt: new Date().toISOString()
    },
    {
      id: 'T283912005', title: 'OTM Request Blocked : ASHJ Blocked MR #5',
      status: 'Blocked', priority: 'Mid', size: 'S',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'Fifth OTM blocked request.',
      requestNum: '5782005', shq: 'ASHJ-005', fbpn: '', from: 'ASHJ', to: 'MR',
      requestedBy: 'Supervisor', dueDate: d(9), tags: ['otm'],
      subscribers: [], attachments: [], subtasks: [], blockedBy: [], blocking: [],
      comments: [], progress: 0, createdAt: new Date().toISOString()
    },
    {
      id: 'T283920001', title: 'Transfer Blue ORV2 cases LBK > LDC',
      status: 'Icebox', priority: 'Mid', size: 'M',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'Transfer Blue ORV2 cases from LBK to LDC. Coordinate with both sites before initiating.',
      requestNum: '5783001', shq: 'ORV2-LBK', fbpn: '', from: 'LBK', to: 'LDC',
      requestedBy: 'Team Lead', dueDate: d(10), tags: ['orv2', 'blue'],
      subscribers: ['Shawn Gamage Jr.', 'Miguel Manzo'],
      attachments: [], subtasks: [], blockedBy: [], blocking: [],
      comments: [], progress: 0, createdAt: new Date().toISOString()
    },
    {
      id: 'T283920002', title: 'Transfer Blue ORV2 cases LDC > LBK',
      status: 'Icebox', priority: 'Mid', size: 'M',
      assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
      description: 'Transfer Blue ORV2 cases from LDC back to LBK.',
      requestNum: '5783002', shq: 'ORV2-LDC', fbpn: '', from: 'LDC', to: 'LBK',
      requestedBy: 'Team Lead', dueDate: d(11), tags: ['orv2', 'blue'],
      subscribers: ['Shawn Gamage Jr.', 'Miguel Manzo'],
      attachments: [], subtasks: [], blockedBy: [], blocking: [],
      comments: [], progress: 0, createdAt: new Date().toISOString()
    }
  ];
}

// ── Helpers ──────────────────────────────────────────────────
function fmtNow(hoursOffset = 0) {
  const d = new Date(Date.now() + hoursOffset * 3600000);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function saveTasks() { localStorage.setItem('gxo_tasks', JSON.stringify(tasks)); }
function saveNotifs() { localStorage.setItem('gxo_notifs', JSON.stringify(notifications)); }
function saveEvents() { localStorage.setItem('gxo_events', JSON.stringify(scheduledEventsRun)); }

function statusClass(s) { return s.replace(/\s+/g, '-'); }
function getInitials(name) { return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(); }
function formatDate(d) {
  if (!d) return '';
  return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
function isOverdue(d) { return d ? new Date(d + 'T00:00:00') < new Date() : false; }

function showToast(msg, borderColor) {
  const t = document.createElement('div');
  t.className = 'toast';
  if (borderColor) t.style.borderLeftColor = borderColor;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

// ── Theme ─────────────────────────────────────────────────────
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') !== 'light';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('themeBtn').textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('gxo_theme', isDark ? 'light' : 'dark');
}
(function initTheme() {
  const saved = localStorage.getItem('gxo_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  if (document.getElementById('themeBtn')) {
    document.getElementById('themeBtn').textContent = saved === 'light' ? '☀️' : '🌙';
  }
})();

// ── Mobile nav ────────────────────────────────────────────────
function openSidebarMobile() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebarBackdrop').classList.add('visible');
}
function closeSidebarMobile() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarBackdrop').classList.remove('visible');
}

// ── Resize Handles ────────────────────────────────────────────
function initResize() {
  const sidebar    = document.getElementById('sidebar');
  const sidebarH   = document.getElementById('sidebarHandle');
  const detailPanel= document.getElementById('detailPanel');
  const detailH    = document.getElementById('detailHandle');

  makeDraggable(sidebarH, (dx) => {
    const newW = Math.min(360, Math.max(140, sidebar.getBoundingClientRect().width + dx));
    sidebar.style.width = newW + 'px';
    sidebar.style.minWidth = newW + 'px';
  });

  makeDraggable(detailH, (dx) => {
    const newW = Math.min(700, Math.max(300, detailPanel.getBoundingClientRect().width - dx));
    detailPanel.style.width = newW + 'px';
    detailPanel.style.minWidth = newW + 'px';
  });
}

function makeDraggable(handle, onMove) {
  let startX = 0, active = false;

  function onDown(e) {
    e.preventDefault();
    e.stopPropagation();
    active = true;
    startX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    handle.classList.add('dragging');
    document.documentElement.style.userSelect = 'none';
    document.documentElement.style.cursor = 'col-resize';
  }

  function onDrag(e) {
    if (!active) return;
    const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? startX;
    const dx = clientX - startX;
    startX = clientX;
    if (Math.abs(dx) > 0) onMove(dx);
  }

  function onUp() {
    if (!active) return;
    active = false;
    handle.classList.remove('dragging');
    document.documentElement.style.userSelect = '';
    document.documentElement.style.cursor = '';
  }

  handle.addEventListener('mousedown',  onDown,  { passive: false });
  handle.addEventListener('touchstart', onDown,  { passive: false });
  window.addEventListener('mousemove',  onDrag);
  window.addEventListener('touchmove',  onDrag,  { passive: false });
  window.addEventListener('mouseup',    onUp);
  window.addEventListener('touchend',   onUp);
}

// ── Notifications ─────────────────────────────────────────────
function addNotification(title, body, taskId) {
  const n = { id: Date.now(), title, body, taskId, time: fmtNow(), unread: true };
  notifications.unshift(n);
  if (notifications.length > 50) notifications.pop();
  saveNotifs();
  renderNotifBadge();
}

function renderNotifBadge() {
  const count = notifications.filter(n => n.unread).length;
  const badge = document.getElementById('notifBadge');
  if (count > 0) {
    badge.style.display = 'flex';
    badge.textContent = count > 9 ? '9+' : count;
  } else {
    badge.style.display = 'none';
  }
}

function renderNotifPanel() {
  const list = document.getElementById('notifList');
  if (!notifications.length) {
    list.innerHTML = '<div class="notif-empty">✅ You\'re all caught up!</div>';
    return;
  }
  list.innerHTML = '';
  notifications.forEach(n => {
    const item = document.createElement('div');
    item.className = 'notif-item' + (n.unread ? ' unread' : '');
    item.innerHTML = `
      <div class="notif-title">${n.title}</div>
      <div class="notif-body">${n.body}</div>
      <div class="notif-time">${n.time}</div>
    `;
    item.addEventListener('click', () => {
      n.unread = false;
      saveNotifs();
      renderNotifBadge();
      renderNotifPanel();
      if (n.taskId) {
        toggleNotifPanel();
        openDetail(n.taskId);
      }
    });
    list.appendChild(item);
  });
}

function toggleNotifPanel() {
  const panel = document.getElementById('notifPanel');
  if (panel.style.display === 'none' || !panel.style.display) {
    panel.style.display = 'flex';
    renderNotifPanel();
    // mark all read after 2s
    setTimeout(() => {
      notifications.forEach(n => n.unread = false);
      saveNotifs();
      renderNotifBadge();
    }, 2000);
  } else {
    panel.style.display = 'none';
  }
}

function clearNotifs() {
  notifications = [];
  saveNotifs();
  renderNotifBadge();
  renderNotifPanel();
}

// ── Scheduled Events (simulated platform activity) ────────────
const SCHEDULED_EVENTS = [
  {
    id: 'evt_day0_1',
    delayMs: 8000, // 8 seconds after load — first "ping"
    action(tasks) {
      const t = tasks.find(t => t.id === 'T283901110');
      if (t) {
        t.comments.push({ author: 'Jay Votta', time: fmtNow(), text: 'Hi, just checking — has the material reached IPA yet? We need to update the OTM system once received.' });
        addNotification('New comment on your task', '💬 Jay Votta commented on "Material Transfer | 1149218 | CVS to IPA"', 'T283901110');
        saveTasks();
        if (selectedTaskId === 'T283901110') renderActivity(t);
        renderList();
      }
    }
  },
  {
    id: 'evt_day0_2',
    delayMs: 25000, // 25 seconds
    action(tasks) {
      const t = tasks.find(t => t.id === 'T284671589');
      if (t) {
        t.status = 'In Progress';
        t.progress = 60;
        t.comments.push({ author: 'Bobby Kellum', time: fmtNow(), text: 'Update: carrier confirmed departure from CVS. ETA to KND is 2 business days. Please monitor and update progress.' });
        addNotification('Task updated', '📋 Bobby Kellum updated "Material Transfer | SHQ 1216563 | CVS to KND" — carrier confirmed departure.', 'T284671589');
        saveTasks();
        if (selectedTaskId === 'T284671589') populateDetail(t);
        renderAll();
      }
    }
  },
  {
    id: 'evt_day0_3',
    delayMs: 55000, // ~1 minute
    action(tasks) {
      // New task auto-filed by a supervisor
      const id = 'T' + Math.floor(Math.random() * 900000000 + 100000000);
      const now = new Date();
      const due = new Date(now); due.setDate(due.getDate() + 2);
      tasks.unshift({
        id, title: 'BBU Transfer | SHQ-99321 | CVS to IPA',
        status: 'Icebox', priority: 'High', size: 'L',
        assignee: 'Your Name', team: 'IBOS Change Management', starred: false,
        description: 'Urgent BBU transfer filed by Supervisor. Material must reach IPA within 48 hours per SLA.\n\nRequest Number: 5799321\nSHQ: 99321\nFBPN: 23-099321 x 30\nRequested by: Supervisor',
        requestNum: '5799321', shq: '99321', fbpn: '23-099321 x 30', from: 'CVS', to: 'IPA',
        requestedBy: 'Supervisor', dueDate: due.toISOString().slice(0, 10),
        tags: ['urgent', 'bbu'], subscribers: ['Supervisor', 'Bobby Kellum'],
        attachments: [], subtasks: [
          { id: 'sn1', title: 'Confirm pick-up at CVS', status: 'Icebox', done: false },
          { id: 'sn2', title: 'Coordinate IPA receiving dock', status: 'Icebox', done: false },
          { id: 'sn3', title: 'Update OTM system after delivery', status: 'Icebox', done: false }
        ], blockedBy: [], blocking: [],
        comments: [{ author: 'Supervisor', time: fmtNow(), text: 'This is a high-priority transfer. Please begin coordination immediately and update the task as you go. Reach out if any issues arise.' }],
        progress: 0, createdAt: new Date().toISOString()
      });
      addNotification('🆕 New task assigned to you', `Supervisor filed "BBU Transfer | SHQ-99321 | CVS to IPA" — High priority, due in 2 days.`, id);
      saveTasks();
      renderAll();
    }
  },
  {
    id: 'evt_day0_4',
    delayMs: 120000, // 2 minutes
    action(tasks) {
      const t = tasks.find(t => t.id === 'T283912001');
      if (t) {
        t.status = 'In Progress';
        t.blockedBy = [];
        t.comments.push({ author: 'Gerson Martinez', time: fmtNow(), text: 'Good news — ASHJ approval has been received. Unblocking this task now. Please proceed with the OTM request and update the status.' });
        addNotification('🚀 Task unblocked', '"OTM Request Blocked : ASHJ Blocked MR #1" has been unblocked by Gerson Martinez.', 'T283912001');
        saveTasks();
        if (selectedTaskId === 'T283912001') populateDetail(t);
        renderAll();
      }
    }
  },
  {
    id: 'evt_day0_5',
    delayMs: 240000, // 4 minutes
    action(tasks) {
      const t = tasks.find(t => t.id === 'T284671590');
      if (t) {
        t.comments.push({ author: 'Kenny Carranza', time: fmtNow(), text: '@Your Name — the FBPN count came up short at the CVS dock (only 8 of 10 units scanned). Can you open a discrepancy report and flag this in the OTM system?' });
        addNotification('⚠️ Action needed', '💬 Kenny Carranza flagged a count discrepancy on "Material Transfer | SHQ: 1178690 | CVS to KND"', 'T284671590');
        saveTasks();
        if (selectedTaskId === 'T284671590') renderActivity(t);
      }
    }
  },
  {
    id: 'evt_day0_6',
    delayMs: 480000, // 8 minutes
    action(tasks) {
      const t = tasks.find(t => t.id === 'T283901110');
      if (t) {
        t.status = 'Completed';
        t.progress = 100;
        t.subtasks.forEach(s => { s.done = true; s.status = 'Completed'; });
        t.comments.push({ author: 'IPA Receiving', time: fmtNow(), text: 'Confirmed — all 18 units (FBPN 23-014921) received at IPA dock. Condition: good. Signed off by dock supervisor. Task can be closed.' });
        addNotification('✅ Task completed', '"Material Transfer | 1149218 | CVS to IPA" has been marked complete — all units received at IPA.', 'T283901110');
        saveTasks();
        if (selectedTaskId === 'T283901110') populateDetail(t);
        renderAll();
      }
    }
  }
];

function initScheduledEvents() {
  SCHEDULED_EVENTS.forEach(evt => {
    if (scheduledEventsRun[evt.id]) return; // already fired this session
    setTimeout(() => {
      scheduledEventsRun[evt.id] = true;
      saveEvents();
      evt.action(tasks);
    }, evt.delayMs);
  });
}

// ── Filter / Sort ─────────────────────────────────────────────
function getFilteredTasks() {
  const q = (document.getElementById('globalSearch')?.value || '').toLowerCase();
  const status = document.getElementById('filterStatus')?.value || '';
  const priority = document.getElementById('filterPriority')?.value || '';
  const assignee = document.getElementById('filterAssignee')?.value || '';
  let filtered = tasks.filter(t => {
    if (q && !t.title.toLowerCase().includes(q) && !t.shq?.toLowerCase().includes(q)) return false;
    if (status && t.status !== status) return false;
    if (priority && t.priority !== priority) return false;
    if (assignee && t.assignee !== assignee) return false;
    return true;
  });
  if (sortField) {
    filtered = [...filtered].sort((a, b) => {
      const va = (a[sortField] || '').toString().toLowerCase();
      const vb = (b[sortField] || '').toString().toLowerCase();
      return va < vb ? -sortDir : va > vb ? sortDir : 0;
    });
  }
  return filtered;
}

function filterTasks() { renderAll(); }

function sortBy(field) {
  if (sortField === field) sortDir *= -1;
  else { sortField = field; sortDir = 1; }
  renderAll();
}

function toggleFilter() {
  const fb = document.getElementById('filterBar');
  fb.style.display = fb.style.display === 'none' ? 'flex' : 'none';
}

function clearFilters() {
  document.getElementById('filterStatus').value = '';
  document.getElementById('filterPriority').value = '';
  document.getElementById('filterAssignee').value = '';
  document.getElementById('globalSearch').value = '';
  filterTasks();
}

function toggleSelectAll(cb) {
  document.querySelectorAll('#taskList .col-check input').forEach(el => el.checked = cb.checked);
}

// ── Render ────────────────────────────────────────────────────
function renderList() {
  const list = document.getElementById('taskList');
  const filtered = getFilteredTasks();
  document.getElementById('taskCount').textContent = filtered.length + ' Tasks';
  document.getElementById('assignedCount').textContent = filtered.length + ' tasks';
  list.innerHTML = '';
  filtered.forEach(task => {
    const row = document.createElement('div');
    row.className = 'task-row' + (task.id === selectedTaskId ? ' selected' : '') + (task.starred ? ' starred' : '');
    row.dataset.id = task.id;
    row.innerHTML = `
      <span class="col-check"><input type="checkbox" ${task.status === 'Completed' ? 'checked' : ''} onclick="toggleComplete(event,'${task.id}')"/></span>
      <span class="col-title"><span class="col-title-text ${task.status === 'Completed' ? 'done' : ''}">${task.title}</span></span>
      <span class="col-status"><span class="status-badge ${statusClass(task.status)}">${task.status}</span></span>
      <span class="col-progress">
        <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${task.progress}%"></div></div>
        <span style="font-size:10.5px;color:var(--text-muted);margin-left:5px">${task.progress}%</span>
      </span>
      <span class="col-assignee"><span class="assignee-tag">👤 ${task.assignee || '—'}</span></span>
      <span class="col-due"><span class="due-tag ${isOverdue(task.dueDate) ? 'overdue' : ''}">${task.dueDate ? (isOverdue(task.dueDate) ? '⚠ ' : '') + formatDate(task.dueDate) : '—'}</span></span>
    `;
    row.addEventListener('click', (e) => {
      if (e.target.type === 'checkbox') return;
      openDetail(task.id);
    });
    list.appendChild(row);
  });

  // populate assignee filter once
  const af = document.getElementById('filterAssignee');
  if (af && af.options.length <= 1) {
    [...new Set(tasks.map(t => t.assignee).filter(Boolean))].forEach(a => {
      const o = document.createElement('option');
      o.value = a; o.textContent = a;
      af.appendChild(o);
    });
  }
}

function renderKanban() {
  const board = document.getElementById('kanbanBoard');
  const cols = ['Icebox', 'In Progress', 'Blocked', 'Completed'];
  board.innerHTML = '';
  cols.forEach(status => {
    const colTasks = tasks.filter(t => t.status === status);
    const col = document.createElement('div');
    col.className = 'kanban-col';
    col.innerHTML = `
      <div class="kanban-col-header">
        <span class="status-badge ${statusClass(status)}">${status}</span>
        <span style="color:var(--text-muted);font-size:12px">${colTasks.length}</span>
      </div>
    `;
    colTasks.forEach(task => {
      const card = document.createElement('div');
      card.className = 'kanban-card';
      card.innerHTML = `
        <div class="card-title">${task.starred ? '⭐ ' : ''}${task.title}</div>
        <div class="card-meta" style="display:flex;gap:8px;align-items:center;margin-top:4px">
          <span>${task.assignee}</span>
          ${task.dueDate ? `<span class="${isOverdue(task.dueDate) ? 'due-tag overdue' : 'due-tag'}">${isOverdue(task.dueDate) ? '⚠ ' : ''}${formatDate(task.dueDate)}</span>` : ''}
          <span style="margin-left:auto;font-size:11px">${task.progress}%</span>
        </div>
        <div class="progress-bar-wrap" style="margin-top:6px"><div class="progress-bar-fill" style="width:${task.progress}%"></div></div>
      `;
      card.addEventListener('click', () => openDetail(task.id));
      col.appendChild(card);
    });
    const addBtn = document.createElement('button');
    addBtn.className = 'create-task-inline';
    addBtn.style.cssText = 'margin:8px;width:calc(100% - 16px)';
    addBtn.textContent = '+ Add task';
    addBtn.onclick = () => openNewTaskModal(status);
    col.appendChild(addBtn);
    board.appendChild(col);
  });
}

function renderTimeline() {
  const container = document.getElementById('timelineList');
  const withDates = tasks.filter(t => t.dueDate);
  container.innerHTML = '';
  if (!withDates.length) {
    container.innerHTML = '<p style="color:var(--text-muted);font-size:13px">No tasks have a due date set. Open a task and set a due date to see it here.</p>';
    return;
  }
  withDates.sort((a, b) => a.dueDate.localeCompare(b.dueDate)).forEach(task => {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.innerHTML = `
      <div style="min-width:90px;font-size:12px;color:${isOverdue(task.dueDate) ? 'var(--red)' : 'var(--text-muted)'}">${isOverdue(task.dueDate) ? '⚠ ' : ''}${formatDate(task.dueDate)}</div>
      <div style="flex:1;font-size:13px">${task.starred ? '⭐ ' : ''}${task.title}</div>
      <span class="status-badge ${statusClass(task.status)}">${task.status}</span>
      <div class="timeline-bar"><div class="timeline-fill" style="width:${task.progress}%"></div></div>
      <span style="font-size:11.5px;color:var(--text-muted);min-width:32px;text-align:right">${task.progress}%</span>
    `;
    item.addEventListener('click', () => openDetail(task.id));
    container.appendChild(item);
  });
}

function renderAll() { renderList(); renderKanban(); renderTimeline(); }

// ── View / Tab switching ──────────────────────────────────────
function setTab(tab, btn) {
  currentView = tab;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('listView').style.display = tab === 'list' ? 'block' : 'none';
  document.getElementById('kanbanView').style.display = tab === 'kanban' ? 'flex' : 'none';
  document.getElementById('timelineView').style.display = tab === 'timeline' ? 'block' : 'none';
  renderAll();
}

function navClick(el, view) {
  document.querySelectorAll('.nav-item').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
}

function exportCSV() {
  const rows = [['ID','Title','Status','Priority','Progress','Assignee','Due Date','SHQ','From','To']];
  tasks.forEach(t => rows.push([t.id, `"${t.title}"`, t.status, t.priority, t.progress+'%', t.assignee, t.dueDate, t.shq, t.from, t.to]));
  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = 'gxo_tasks_export.csv'; a.click();
  showToast('📊 Tasks exported as CSV');
}

// ── Complete Toggle ───────────────────────────────────────────
function toggleComplete(e, id) {
  e.stopPropagation();
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  task.status = e.target.checked ? 'Completed' : 'Icebox';
  task.progress = e.target.checked ? 100 : 0;
  saveTasks(); renderAll();
  if (selectedTaskId === id) populateDetail(task);
  showToast(e.target.checked ? '✅ Task marked complete' : '↩ Task reopened');
}

// ── Detail Panel ──────────────────────────────────────────────
function openDetail(id) {
  selectedTaskId = id;
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  const panel = document.getElementById('detailPanel');
  const handle = document.getElementById('detailHandle');
  panel.style.display = 'flex';
  handle.style.display = 'block';
  // mobile: slide in as overlay + show backdrop
  if (window.innerWidth <= 900) {
    panel.classList.add('open');
    document.getElementById('detailBackdrop').classList.add('visible');
    closeSidebarMobile(); // close nav if open
  }
  populateDetail(task);
  renderList();
}

function populateDetail(task) {
  document.getElementById('detailTitle').textContent = task.title;
  document.getElementById('detailId').textContent = task.id;
  const sb = document.getElementById('detailStatus');
  sb.textContent = task.status;
  sb.className = 'status-badge clickable ' + statusClass(task.status);
  document.getElementById('detailAssignee').textContent = '👤 ' + (task.assignee || 'Unassigned');
  document.getElementById('detailPriority').value = task.priority || 'Mid';
  document.getElementById('detailSize').value = task.size || 'M';
  document.getElementById('detailDescription').value = task.description || '';
  document.getElementById('fieldRequestNum').value = task.requestNum || '';
  document.getElementById('fieldSHQ').value = task.shq || '';
  document.getElementById('fieldFBPN').value = task.fbpn || '';
  document.getElementById('fieldFrom').value = task.from || '';
  document.getElementById('fieldTo').value = task.to || '';
  document.getElementById('fieldRequestedBy').value = task.requestedBy || '';
  document.getElementById('fieldDueDate').value = task.dueDate || '';
  const prog = task.progress || 0;
  document.getElementById('fieldProgress').value = prog;
  document.getElementById('progressLabel').textContent = prog + '%';
  // star
  const starBtn = document.getElementById('starBtn');
  starBtn.textContent = task.starred ? '★' : '☆';
  starBtn.className = 'icon-btn' + (task.starred ? ' starred' : '');

  renderTags(task);
  renderAttachments(task);
  renderSubtasks(task);
  renderBlockedBy(task);
  renderBlocking(task);
  renderSubscribers(task);
  renderActivity(task);
}

function closeDetail() {
  const panel = document.getElementById('detailPanel');
  panel.style.display = 'none';
  panel.classList.remove('open');
  document.getElementById('detailHandle').style.display = 'none';
  document.getElementById('detailBackdrop').classList.remove('visible');
  selectedTaskId = null;
  renderList();
  document.getElementById('statusPicker').style.display = 'none';
}

function saveDetailTitle() {
  if (!selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  if (!task) return;
  const val = document.getElementById('detailTitle').textContent.trim();
  if (val) { task.title = val; saveTasks(); renderAll(); showToast('💾 Title saved'); }
}

function saveDetailField(field) {
  if (!selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  if (!task) return;
  const map = {
    description: 'detailDescription', requestNum: 'fieldRequestNum',
    shq: 'fieldSHQ', fbpn: 'fieldFBPN', from: 'fieldFrom', to: 'fieldTo',
    requestedBy: 'fieldRequestedBy', dueDate: 'fieldDueDate',
    priority: 'detailPriority', size: 'detailSize', progress: 'fieldProgress'
  };
  if (map[field]) task[field] = document.getElementById(map[field]).value;
  if (field === 'progress') task.progress = parseInt(task.progress) || 0;
  saveTasks();
  if (field === 'dueDate') renderTimeline();
  if (field !== 'progress') showToast('💾 Saved');
  renderList();
}

function updateProgress(val) {
  document.getElementById('progressLabel').textContent = val + '%';
  if (!selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  if (task) { task.progress = parseInt(val); saveTasks(); renderList(); }
}

// ── Star ──────────────────────────────────────────────────────
function toggleStar() {
  if (!selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  task.starred = !task.starred;
  saveTasks();
  const btn = document.getElementById('starBtn');
  btn.textContent = task.starred ? '★' : '☆';
  btn.className = 'icon-btn' + (task.starred ? ' starred' : '');
  renderList();
  showToast(task.starred ? '⭐ Task starred' : 'Star removed');
}

// ── Status picker ─────────────────────────────────────────────
document.addEventListener('click', (e) => {
  const picker = document.getElementById('statusPicker');
  if (!e.target.closest('#statusPicker') && !e.target.closest('#detailStatus')) {
    picker.style.display = 'none';
  }
});

function openStatusPicker(el) {
  const picker = document.getElementById('statusPicker');
  const rect = el.getBoundingClientRect();
  picker.style.top = (rect.bottom + 4) + 'px';
  picker.style.left = rect.left + 'px';
  picker.style.display = 'block';
}

function setDetailStatus(newStatus) {
  if (!selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  task.status = newStatus;
  if (newStatus === 'Completed') task.progress = 100;
  saveTasks(); populateDetail(task); renderAll();
  document.getElementById('statusPicker').style.display = 'none';
  showToast('Status → ' + newStatus);
}

// ── Tags ──────────────────────────────────────────────────────
function renderTags(task) {
  const c = document.getElementById('tagsContainer');
  c.innerHTML = '';
  (task.tags || []).forEach((tag, i) => {
    const chip = document.createElement('span');
    chip.className = 'tag-chip';
    chip.innerHTML = `${tag} <span class="remove-tag" onclick="removeTag(${i})">✕</span>`;
    c.appendChild(chip);
  });
}

function addTag(e) {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const input = document.getElementById('tagInput');
  const val = input.value.trim().toLowerCase().replace(/\s+/g, '-');
  if (!val || !selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  if (!task.tags.includes(val)) { task.tags.push(val); saveTasks(); renderTags(task); }
  input.value = '';
}

function removeTag(i) {
  const task = tasks.find(t => t.id === selectedTaskId);
  if (!task) return;
  task.tags.splice(i, 1); saveTasks(); renderTags(task);
}

// ── Attachments ───────────────────────────────────────────────
function renderAttachments(task) {
  const c = document.getElementById('attachmentsList');
  c.innerHTML = '';
  (task.attachments || []).forEach((att, i) => {
    const item = document.createElement('div');
    item.className = 'attachment-item';
    if (att.type === 'file') {
      item.innerHTML = `📄 <span>${att.name}</span> <span style="color:var(--text-muted);font-size:11.5px">${att.size || ''}</span><span class="att-remove" onclick="removeAttachment(${i})">✕</span>`;
    } else {
      item.innerHTML = `🔗 <a href="${att.url}" target="_blank">${att.label || att.url}</a><span class="att-remove" onclick="removeAttachment(${i})">✕</span>`;
    }
    c.appendChild(item);
  });
}

function handleFileUpload(e) {
  const file = e.target.files[0];
  if (!file || !selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  const size = file.size > 1048576 ? (file.size/1048576).toFixed(1)+' MB' : Math.round(file.size/1024)+' KB';
  task.attachments.push({ type: 'file', name: file.name, size });
  saveTasks(); renderAttachments(task);
  showToast('📎 File attached: ' + file.name);
  e.target.value = '';
}

function addLink() {
  document.getElementById('linkUrl').value = '';
  document.getElementById('linkLabel').value = '';
  document.getElementById('linkModal').style.display = 'flex';
}

function confirmLink() {
  const url = document.getElementById('linkUrl').value.trim();
  const label = document.getElementById('linkLabel').value.trim();
  if (!url || !selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  task.attachments.push({ type: 'link', url, label: label || url });
  saveTasks(); renderAttachments(task);
  document.getElementById('linkModal').style.display = 'none';
  showToast('🔗 Link added');
}

function addDocument() {
  const name = prompt('Document name:');
  if (!name || !selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  task.attachments.push({ type: 'file', name: name + '.doc', size: '' });
  saveTasks(); renderAttachments(task);
  showToast('📄 Document added');
}

function removeAttachment(i) {
  const task = tasks.find(t => t.id === selectedTaskId);
  if (!task) return;
  task.attachments.splice(i, 1); saveTasks(); renderAttachments(task);
}

// ── Description toolbar ───────────────────────────────────────
function fmtDesc(type) {
  const ta = document.getElementById('detailDescription');
  const start = ta.selectionStart, end = ta.selectionEnd;
  const sel = ta.value.slice(start, end);
  const fmts = {
    bold: `**${sel || 'bold text'}**`,
    italic: `_${sel || 'italic text'}_`,
    underline: `__${sel || 'underline text'}__`,
    strikethrough: `~~${sel || 'text'}~~`,
    link: `[${sel || 'Link text'}](https://)`,
    bullet: `\n• ${sel || 'Item'}`,
    numbered: `\n1. ${sel || 'Item'}`,
    code: `\`${sel || 'code'}\``
  };
  const replacement = fmts[type] || sel;
  ta.setRangeText(replacement, start, end, 'end');
  ta.focus();
  saveDetailField('description');
}

// ── Subtasks ──────────────────────────────────────────────────
function renderSubtasks(task) {
  const c = document.getElementById('subtasksList');
  c.innerHTML = '';
  const total = (task.subtasks || []).length;
  const done = (task.subtasks || []).filter(s => s.done).length;
  document.getElementById('subtaskProgress').textContent = total ? `${done}/${total} done` : '';
  (task.subtasks || []).forEach((sub, i) => {
    const item = document.createElement('div');
    item.className = 'subtask-item';
    item.innerHTML = `
      <input type="checkbox" ${sub.done ? 'checked' : ''} onchange="toggleSubtask('${task.id}',${i},this.checked)"/>
      <span style="${sub.done ? 'text-decoration:line-through;color:var(--text-muted)' : ''}">${sub.title}</span>
      <span class="sub-status"><span class="status-badge ${statusClass(sub.status)}" style="font-size:11px;padding:2px 6px">${sub.status}</span></span>
      <span class="att-remove" onclick="removeSubtask(${i})">✕</span>
    `;
    c.appendChild(item);
  });
}

function toggleSubtask(taskId, idx, checked) {
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;
  task.subtasks[idx].done = checked;
  task.subtasks[idx].status = checked ? 'Completed' : 'In Progress';
  const total = task.subtasks.length;
  const done = task.subtasks.filter(s => s.done).length;
  if (total) task.progress = Math.round((done / total) * 100);
  document.getElementById('fieldProgress').value = task.progress;
  document.getElementById('progressLabel').textContent = task.progress + '%';
  saveTasks(); renderSubtasks(task); renderList();
  if (done === total && total > 0) showToast('🎉 All subtasks complete!', 'var(--green)');
}

function removeSubtask(i) {
  const task = tasks.find(t => t.id === selectedTaskId);
  if (!task) return;
  task.subtasks.splice(i, 1); saveTasks(); renderSubtasks(task);
}

function createSubtask() {
  document.getElementById('subtaskModalTitle').textContent = 'Create Subtask';
  document.getElementById('subtaskTitle').value = '';
  document.getElementById('subtaskStatus').value = 'Icebox';
  document.getElementById('subtaskModal').style.display = 'flex';
  setTimeout(() => document.getElementById('subtaskTitle').focus(), 50);
}

function confirmSubtask() {
  const title = document.getElementById('subtaskTitle').value.trim();
  const status = document.getElementById('subtaskStatus').value;
  if (!title || !selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  task.subtasks.push({ id: 's' + Date.now(), title, status, done: false });
  saveTasks(); renderSubtasks(task);
  document.getElementById('subtaskModal').style.display = 'none';
  showToast('✅ Subtask added');
}

// ── Blocked by / Blocking ─────────────────────────────────────
function renderBlockedBy(task) {
  const c = document.getElementById('blockedByList');
  c.innerHTML = (task.blockedBy || []).map((b, i) =>
    `<div class="subtask-item">🚫 <span style="color:var(--text-muted)">${b.title}</span><span class="att-remove" onclick="removeBlockedBy(${i})">✕</span></div>`
  ).join('');
}

function renderBlocking(task) {
  const c = document.getElementById('blockingList');
  c.innerHTML = (task.blocking || []).map((b, i) =>
    `<div class="subtask-item">⚠️ <span style="color:var(--text-muted)">${b.title}</span><span class="att-remove" onclick="removeBlocking(${i})">✕</span></div>`
  ).join('');
}

function removeBlockedBy(i) {
  const task = tasks.find(t => t.id === selectedTaskId);
  task.blockedBy.splice(i, 1); saveTasks(); renderBlockedBy(task);
}
function removeBlocking(i) {
  const task = tasks.find(t => t.id === selectedTaskId);
  task.blocking.splice(i, 1); saveTasks(); renderBlocking(task);
}

function linkTask(type) {
  const title = prompt('Enter task title or ID to link:');
  if (!title || !selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  const entry = { id: 'T' + Date.now(), title };
  if (type === 'blocked') task.blockedBy.push(entry);
  else if (type === 'blocking') task.blocking.push(entry);
  saveTasks(); renderBlockedBy(task); renderBlocking(task);
  showToast('🔗 Linked task added');
}

// ── Subscribers ───────────────────────────────────────────────
function renderSubscribers(task) {
  const c = document.getElementById('subscribersList');
  c.innerHTML = '';
  (task.subscribers || []).forEach((sub, i) => {
    const chip = document.createElement('span');
    chip.className = 'subscriber-chip';
    chip.innerHTML = `<span style="background:var(--accent);border-radius:50%;width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;color:#fff;flex-shrink:0">${getInitials(sub)}</span>${sub}<span class="remove-sub" onclick="removeSubscriber(${i})">✕</span>`;
    c.appendChild(chip);
  });
}

function addSubscriber() {
  const name = prompt('Subscriber name:');
  if (!name || !selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  if (!task.subscribers.includes(name)) {
    task.subscribers.push(name); saveTasks(); renderSubscribers(task);
    showToast('👤 Subscriber added');
  }
}

function removeSubscriber(i) {
  const task = tasks.find(t => t.id === selectedTaskId);
  if (!task) return;
  task.subscribers.splice(i, 1); saveTasks(); renderSubscribers(task);
}

// ── Activity / Comments ───────────────────────────────────────
function renderActivity(task) {
  const feed = document.getElementById('activityFeed');
  feed.innerHTML = '';
  const allEntries = [...(task.comments || [])].reverse();
  if (!allEntries.length) {
    feed.innerHTML = '<div style="color:var(--text-muted);font-size:12.5px;padding:10px 0">No activity yet.</div>';
    return;
  }
  allEntries.forEach(c => {
    const entry = document.createElement('div');
    entry.className = 'activity-entry';
    entry.innerHTML = `
      <div class="act-header">
        <div class="act-avatar">${getInitials(c.author)}</div>
        <span class="act-name">${c.author}</span>
        <span class="act-time">${c.time}</span>
      </div>
      <div class="act-text">${c.text}</div>
      <div class="act-actions">
        <span title="Like">👍 Like</span>
        <span title="Reply" onclick="replyToComment('${c.author}')">↩ Reply</span>
      </div>
    `;
    feed.appendChild(entry);
  });
}

function replyToComment(author) {
  const ta = document.getElementById('commentInput');
  ta.value = `@${author} `;
  ta.focus();
}

function commentKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    postComment();
  }
}

function postComment() {
  if (!selectedTaskId) return;
  const input = document.getElementById('commentInput');
  const text = input.value.trim();
  if (!text) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  task.comments.push({ author: 'Your Name', time: fmtNow(), text });
  saveTasks(); renderActivity(task);
  input.value = '';
  showToast('💬 Comment posted');
}

function summarizeProgress() {
  if (!selectedTaskId) return;
  const task = tasks.find(t => t.id === selectedTaskId);
  const done = (task.subtasks || []).filter(s => s.done).length;
  const total = (task.subtasks || []).length;
  const age = Math.floor((new Date() - new Date(task.createdAt)) / 86400000);
  const summary = `📋 Summary for "${task.title}"\n\nStatus: ${task.status} | Priority: ${task.priority}\nProgress: ${task.progress}%\nSubtasks: ${done}/${total} complete\nComments: ${(task.comments || []).length}\nAttachments: ${(task.attachments || []).length}\nTask age: ${age} day(s)`;
  alert(summary);
}

// ── New Task Modal ────────────────────────────────────────────
let newTaskDefaultStatus = 'Icebox';

function openNewTaskModal(status) {
  newTaskDefaultStatus = status || 'Icebox';
  document.getElementById('newStatus').value = newTaskDefaultStatus;
  ['newTitle','newDescription','newFrom','newTo','newSHQ','newReqNum','newFBPN','newDueDate'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('newTaskModal').style.display = 'flex';
  setTimeout(() => document.getElementById('newTitle').focus(), 50);
}

function closeNewTaskModal() { document.getElementById('newTaskModal').style.display = 'none'; }

function closeModalOutside(e) { if (e.target === e.currentTarget) e.currentTarget.style.display = 'none'; }

function createNewTask() {
  const titleEl = document.getElementById('newTitle');
  const title = titleEl.value.trim();
  if (!title) { titleEl.style.borderColor = 'var(--red)'; titleEl.focus(); return; }
  titleEl.style.borderColor = '';
  const id = 'T' + Math.floor(Math.random() * 900000000 + 100000000);
  const due = new Date(); due.setDate(due.getDate() + 3);
  const task = {
    id, title,
    status: document.getElementById('newStatus').value,
    priority: document.getElementById('newPriority').value,
    size: 'M',
    assignee: 'Your Name',
    team: 'IBOS Change Management',
    starred: false,
    description: document.getElementById('newDescription').value,
    requestNum: document.getElementById('newReqNum').value,
    shq: document.getElementById('newSHQ').value,
    fbpn: document.getElementById('newFBPN').value,
    from: document.getElementById('newFrom').value,
    to: document.getElementById('newTo').value,
    requestedBy: '',
    dueDate: document.getElementById('newDueDate').value,
    tags: [], subscribers: [], attachments: [], subtasks: [], blockedBy: [], blocking: [],
    comments: [], progress: 0,
    createdAt: new Date().toISOString()
  };
  tasks.unshift(task);
  saveTasks(); renderAll();
  closeNewTaskModal();
  openDetail(id);
  showToast('✅ Task created: ' + id, 'var(--green)');
}

// ── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Wire status badge click
  document.getElementById('detailStatus').addEventListener('click', function(e) {
    if (!selectedTaskId) return;
    openStatusPicker(this);
  });

  initTheme();
  initResize();
  renderNotifBadge();
  renderAll();
  initScheduledEvents();

  // Close notif panel on outside click
  document.addEventListener('click', (e) => {
    const panel = document.getElementById('notifPanel');
    if (panel.style.display !== 'none' &&
        !e.target.closest('#notifPanel') &&
        !e.target.closest('#notifBell')) {
      panel.style.display = 'none';
    }
  });
});
