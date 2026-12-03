/* Graveyard Tasks — plain JS, no build step, localStorage only. */
(function () {
  'use strict';

  var STORAGE_KEY = 'graveyard-tasks-v1';
  var form = document.getElementById('taskForm');
  var titleInput = document.getElementById('taskTitle');
  var dueInput = document.getElementById('taskDue');
  var priorityInput = document.getElementById('taskPriority');
  var notesInput = document.getElementById('taskNotes');
  var submitBtn = document.getElementById('submitBtn');
  var cancelEditBtn = document.getElementById('cancelEditBtn');
  var searchInput = document.getElementById('searchInput');
  var sortSelect = document.getElementById('sortSelect');
  var taskList = document.getElementById('taskList');
  var emptyState = document.getElementById('emptyState');
  var clearDoneBtn = document.getElementById('clearDoneBtn');
  var footNote = document.getElementById('footNote');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  var tasks = load();
  var filter = 'all';
  var editingId = null;

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return seed();
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : seed();
    } catch (e) { return seed(); }
  }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); } catch (e) { /* storage full/blocked: app still works in-memory */ }
  }
  function uid() { return 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function isOverdue(t) { return !t.done && t.due && t.due < todayStr(); }
  function isDone(t) { return !!t.done; }

  function seed() {
    var today = todayStr();
    var yesterday = new Date(Date.now() - 86400000);
    var y = yesterday.getFullYear() + '-' + String(yesterday.getMonth() + 1).padStart(2, '0') + '-' + String(yesterday.getDate()).padStart(2, '0');
    return [
      { id: uid(), title: 'Water the haunted pumpkin patch', notes: 'It has been thirsty since Tuesday.', due: today, priority: 'medium', done: false, createdAt: Date.now() - 7200000, completedAt: null },
      { id: uid(), title: 'Reply to the ghost in the attic', notes: '', due: y, priority: 'high', done: false, createdAt: Date.now() - 90000000, completedAt: null },
      { id: uid(), title: 'Sweep the cobwebs off the porch', notes: 'Leave one cobweb — it is decorative.', due: '', priority: 'low', done: true, createdAt: Date.now() - 172800000, completedAt: Date.now() - 86400000 }
    ];
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function formatDue(due) {
    if (!due) return 'No due date';
    var d = new Date(due + 'T12:00:00');
    return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  }
  function dueLabel(t) {
    if (!t.due) return 'No due date';
    if (t.done) return 'Due ' + formatDue(t.due);
    if (t.due === todayStr()) return 'Due today · ' + formatDue(t.due);
    if (t.due < todayStr()) return 'Overdue · ' + formatDue(t.due);
    return 'Due ' + formatDue(t.due);
  }

  /* Streak: consecutive days (ending today or yesterday) with >=1 completion. */
  function computeStreak() {
    var days = {};
    tasks.forEach(function (t) {
      if (t.done && t.completedAt) {
        var d = new Date(t.completedAt);
        days[d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate()] = true;
      }
    });
    var streak = 0;
    var cursor = new Date();
    if (!days[cursor.getFullYear() + '-' + (cursor.getMonth() + 1) + '-' + cursor.getDate()]) {
      cursor = new Date(cursor.getTime() - 86400000); // allow a streak ending yesterday
    }
    while (days[cursor.getFullYear() + '-' + (cursor.getMonth() + 1) + '-' + cursor.getDate()]) {
      streak++;
      cursor = new Date(cursor.getTime() - 86400000);
    }
    return streak;
  }

  function visibleTasks() {
    var q = searchInput.value.trim().toLowerCase();
    var list = tasks.filter(function (t) {
      if (filter === 'alive' && (t.done || isOverdue(t))) return false;
      if (filter === 'restless' && !isOverdue(t)) return false;
      if (filter === 'done' && !t.done) return false;
      if (q && (t.title + ' ' + (t.notes || '')).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    var pw = { high: 0, medium: 1, low: 2 };
    var mode = sortSelect.value;
    list.sort(function (a, b) {
      if (mode === 'priority') return pw[a.priority] - pw[b.priority] || (a.due || '9999').localeCompare(b.due || '9999');
      if (mode === 'newest') return b.createdAt - a.createdAt;
      if (mode === 'oldest') return a.createdAt - b.createdAt;
      return (a.due || '9999').localeCompare(b.due || '9999') || b.createdAt - a.createdAt; // due
    });
    return list;
  }

  function render() {
    var alive = tasks.filter(function (t) { return !t.done && !isOverdue(t); }).length;
    var restless = tasks.filter(isOverdue).length;
    var done = tasks.filter(isDone).length;
    document.getElementById('statAlive').textContent = alive;
    document.getElementById('statRestless').textContent = restless;
    document.getElementById('statRest').textContent = done;
    document.getElementById('statSouls').textContent = done;
    document.getElementById('statStreak').textContent = computeStreak();
    document.getElementById('countAll').textContent = tasks.length;
    document.getElementById('countAlive').textContent = alive;
    document.getElementById('countRestless').textContent = restless;
    document.getElementById('countDone').textContent = done;

    var list = visibleTasks();
    taskList.innerHTML = '';
    emptyState.classList.toggle('show', list.length === 0);
    list.forEach(function (t) {
      var li = document.createElement('li');
      li.className = 'task priority-' + t.priority + (isOverdue(t) ? ' restless' : '') + (t.done ? ' done' : '');
      var statusBadge = t.done
        ? '<span class="badge done-badge">🪦 Laid to rest</span>'
        : isOverdue(t) ? '<span class="badge restless-badge">😱 Restless — overdue</span>'
        : '<span class="badge">👻 Alive</span>';
      var prioBadge = '<span class="badge ' + t.priority + '">' +
        (t.priority === 'high' ? '🔥 High' : t.priority === 'medium' ? '🕯️ Medium' : '🌙 Low') + '</span>';
      li.innerHTML =
        '<button type="button" class="check" data-action="toggle" data-id="' + t.id + '" aria-label="' + (t.done ? 'Bring back to life: ' : 'Lay to rest: ') + escapeHtml(t.title) + '">' + (t.done ? '✓' : '') + '</button>' +
        '<div class="task-body">' +
          '<div class="task-title">' + escapeHtml(t.title) + '</div>' +
          '<div class="task-meta">' + statusBadge + prioBadge + '<span>' + escapeHtml(dueLabel(t)) + '</span></div>' +
          (t.notes ? '<div class="task-notes">' + escapeHtml(t.notes) + '</div>' : '') +
        '</div>' +
        '<div class="task-actions">' +
          '<button type="button" class="icon-btn" data-action="edit" data-id="' + t.id + '" aria-label="Edit ' + escapeHtml(t.title) + '">✏️</button>' +
          '<button type="button" class="icon-btn danger" data-action="delete" data-id="' + t.id + '" aria-label="Delete ' + escapeHtml(t.title) + '">🗑️</button>' +
        '</div>';
      taskList.appendChild(li);
    });
    footNote.textContent = tasks.length
      ? restless + ' restless spirit' + (restless === 1 ? '' : 's') + ' haunting the graveyard.'
      : 'No tasks yet — the graveyard awaits.';
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
  }

  function resetForm() {
    form.reset();
    editingId = null;
    submitBtn.textContent = '🎃 Summon task';
    cancelEditBtn.classList.add('hidden');
    document.getElementById('formHint').textContent = 'Tip: tasks past their due date turn restless — glowing red, rattling their chains.';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var title = titleInput.value.trim();
    if (!title) { titleInput.focus(); return; }
    if (editingId) {
      var t = tasks.find(function (x) { return x.id === editingId; });
      if (t) {
        t.title = title; t.due = dueInput.value; t.priority = priorityInput.value; t.notes = notesInput.value.trim();
        showToast('✏️ Task updated — the grave marker has been rewritten.');
      }
      resetForm();
    } else {
      tasks.unshift({ id: uid(), title: title, notes: notesInput.value.trim(), due: dueInput.value, priority: priorityInput.value, done: false, createdAt: Date.now(), completedAt: null });
      showToast('🎃 A new task rises from the earth…');
      form.reset();
      titleInput.focus();
    }
    save(); render();
  });

  cancelEditBtn.addEventListener('click', resetForm);

  taskList.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    var id = btn.getAttribute('data-id');
    var action = btn.getAttribute('data-action');
    var t = tasks.find(function (x) { return x.id === id; });
    if (!t) return;
    if (action === 'toggle') {
      t.done = !t.done;
      t.completedAt = t.done ? Date.now() : null;
      showToast(t.done ? '🪦 Laid to rest — one soul saved. ✨' : '👻 It rises again… back among the living.');
    } else if (action === 'delete') {
      tasks = tasks.filter(function (x) { return x.id !== id; });
      if (editingId === id) resetForm();
      showToast('💨 Task banished from the graveyard.');
    } else if (action === 'edit') {
      editingId = id;
      titleInput.value = t.title; dueInput.value = t.due || ''; priorityInput.value = t.priority; notesInput.value = t.notes || '';
      submitBtn.textContent = '💾 Save changes';
      cancelEditBtn.classList.remove('hidden');
      document.getElementById('formHint').textContent = 'Editing “' + t.title + '” — save to rewrite its grave marker.';
      titleInput.focus();
    }
    save(); render();
  });

  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      filter = btn.getAttribute('data-filter');
      render();
    });
  });

  searchInput.addEventListener('input', render);
  sortSelect.addEventListener('change', render);

  clearDoneBtn.addEventListener('click', function () {
    var n = tasks.filter(isDone).length;
    if (!n) { showToast('Nothing laid to rest yet — nothing to clear.'); return; }
    tasks = tasks.filter(function (t) { return !t.done; });
    save(); render();
    showToast('🧹 Cleared ' + n + ' laid-to-rest task' + (n === 1 ? '' : 's') + ' from the graveyard.');
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  save(); // persist seed on first run
  render();
})();
