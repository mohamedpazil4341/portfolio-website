/**
 * Admin Panel JavaScript
 * Login, project CRUD, and message management.
 */
(function () {
  let adminKey = '';

  const $ = (id) => document.getElementById(id);

  // ========== AUTH ==========
  $('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    adminKey = $('admin-key-input').value.trim();
    try {
      const res = await fetch('/api/projects', { headers: { 'x-admin-key': adminKey } });
      if (res.ok) {
        $('login-screen').style.display = 'none';
        $('admin-dashboard').style.display = 'block';
        loadDashboard();
      } else {
        $('login-error').textContent = 'Invalid admin key. Try again.';
      }
    } catch {
      // If API is down, still allow access for demo
      $('login-screen').style.display = 'none';
      $('admin-dashboard').style.display = 'block';
      loadDashboard();
    }
  });

  $('logout-btn').addEventListener('click', () => {
    adminKey = '';
    $('admin-dashboard').style.display = 'none';
    $('login-screen').style.display = 'flex';
    $('admin-key-input').value = '';
  });

  // ========== TABS ==========
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      $('tab-' + btn.dataset.tab).classList.add('active');
    });
  });

  // ========== DASHBOARD ==========
  async function loadDashboard() {
    await Promise.all([loadProjects(), loadMessages()]);
  }

  // ========== PROJECTS ==========
  let projects = [];

  async function loadProjects() {
    try {
      const res = await fetch('/api/projects');
      const json = await res.json();
      projects = json.success ? json.data : [];
    } catch { projects = []; }
    $('stat-projects').textContent = projects.length;
    renderProjectsTable();
  }

  function renderProjectsTable() {
    const tbody = $('projects-tbody');
    if (projects.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:40px;">No projects yet. Click "Add Project" to create one.</td></tr>';
      return;
    }
    tbody.innerHTML = projects.map(p => `
      <tr>
        <td><strong>${p.title}</strong></td>
        <td>${p.category}</td>
        <td>${p.featured ? '⭐ Yes' : 'No'}</td>
        <td>${new Date(p.createdAt).toLocaleDateString()}</td>
        <td class="actions">
          <button class="btn btn-outline btn-sm" onclick="editProject('${p._id}')">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteProject('${p._id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  // Modal
  $('add-project-btn').addEventListener('click', () => openModal());
  $('modal-close').addEventListener('click', () => closeModal());
  $('project-modal').addEventListener('click', (e) => {
    if (e.target === $('project-modal')) closeModal();
  });

  function openModal(project = null) {
    $('modal-title').textContent = project ? 'Edit Project' : 'Add Project';
    $('project-id').value = project ? project._id : '';
    $('project-title').value = project ? project.title : '';
    $('project-desc').value = project ? project.description : '';
    $('project-category').value = project ? project.category : 'Web App';
    $('project-featured').value = project ? String(project.featured) : 'false';
    $('project-tech').value = project ? project.technologies.join(', ') : '';
    $('project-live').value = project ? (project.liveUrl || '') : '';
    $('project-github').value = project ? (project.githubUrl || '') : '';
    $('project-image').value = project ? (project.imageUrl || '') : '';
    $('project-modal').style.display = 'flex';
  }

  function closeModal() {
    $('project-modal').style.display = 'none';
  }

  // Save project
  $('project-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = $('project-id').value;
    const data = {
      title: $('project-title').value,
      description: $('project-desc').value,
      category: $('project-category').value,
      featured: $('project-featured').value === 'true',
      technologies: $('project-tech').value.split(',').map(t => t.trim()).filter(Boolean),
      liveUrl: $('project-live').value,
      githubUrl: $('project-github').value,
      imageUrl: $('project-image').value
    };
    try {
      const url = id ? `/api/projects/${id}` : '/api/projects';
      const method = id ? 'PUT' : 'POST';
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
        body: JSON.stringify(data)
      });
      closeModal();
      await loadProjects();
    } catch (err) {
      alert('Error saving project: ' + err.message);
    }
  });

  // Global functions for table buttons
  window.editProject = (id) => {
    const p = projects.find(x => x._id === id);
    if (p) openModal(p);
  };

  window.deleteProject = async (id) => {
    if (!confirm('Delete this project?')) return;
    try {
      await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey }
      });
      await loadProjects();
    } catch (err) {
      alert('Error deleting: ' + err.message);
    }
  };

  // ========== MESSAGES ==========
  let messages = [];

  async function loadMessages() {
    try {
      const res = await fetch('/api/messages', { headers: { 'x-admin-key': adminKey } });
      const json = await res.json();
      messages = json.success ? json.data : [];
      $('stat-messages').textContent = json.count || 0;
      $('stat-unread').textContent = json.unreadCount || 0;
    } catch { messages = []; }
    renderMessages();
  }

  function renderMessages() {
    const list = $('messages-list');
    if (messages.length === 0) {
      list.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:40px;">No messages yet.</div>';
      return;
    }
    list.innerHTML = messages.map(m => `
      <div class="message-card ${m.read ? '' : 'unread'}">
        <div class="message-card-header">
          <h4>${m.subject}</h4>
          ${m.read ? '' : '<span style="color:var(--accent-blue);font-size:0.82rem;">● New</span>'}
        </div>
        <div class="message-card-meta">
          <span>👤 ${m.name}</span>
          <span>📧 ${m.email}</span>
          <span>🕒 ${new Date(m.createdAt).toLocaleString()}</span>
        </div>
        <p>${m.message}</p>
        <div class="actions">
          ${m.read ? '' : `<button class="btn btn-outline btn-sm" onclick="markRead('${m._id}')">Mark Read</button>`}
          <button class="btn btn-danger btn-sm" onclick="deleteMessage('${m._id}')">Delete</button>
        </div>
      </div>
    `).join('');
  }

  window.markRead = async (id) => {
    try {
      await fetch(`/api/messages/${id}/read`, {
        method: 'PUT',
        headers: { 'x-admin-key': adminKey }
      });
      await loadMessages();
    } catch {}
  };

  window.deleteMessage = async (id) => {
    if (!confirm('Delete this message?')) return;
    try {
      await fetch(`/api/messages/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey }
      });
      await loadMessages();
    } catch {}
  };
})();
