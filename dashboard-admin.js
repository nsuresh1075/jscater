lucide.createIcons();

// Check auth
const userJson = localStorage.getItem('cater_user');
if (!userJson) {
    window.location.href = 'login.html';
} else {
    try {
        const user = JSON.parse(userJson);
        if (user.role !== 'admin') {
            window.location.href = 'login.html';
        }
        document.getElementById('user-name-display').textContent = user.name || 'Admin';
    } catch(e) {
        window.location.href = 'login.html';
    }
}

function logout() {
    localStorage.removeItem('cater_user');
    window.location.href = 'index.html';
}

// Mock Data
const mockUsers = [
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'client', status: 'active' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'pending' },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'client', status: 'active' },
];

const mockJobs = [
    { id: '101', title: 'Corporate Lunch', client: 'John Doe', status: 'active' },
    { id: '102', title: 'Wedding Catering', client: 'Alice Brown', status: 'completed' },
];

let currentTab = 'users';

function renderData() {
    const list = document.getElementById('data-list');
    list.innerHTML = '';
    
    if (currentTab === 'users') {
        mockUsers.forEach(u => {
            const card = document.createElement('div');
            card.className = 'data-card';
            
            const actionText = u.status === 'pending' ? 'Verify' : 'Suspend';
            const actionClass = u.status === 'active' ? 'danger' : '';
            
            card.innerHTML = `
                <div class="data-details">
                    <h3>${u.name} <span style="font-size: 0.75rem; font-weight: normal; background: rgba(255,255,255,0.1); padding: 0.1rem 0.5rem; border-radius: 9999px; margin-left: 0.5rem;">${u.role}</span></h3>
                    <div class="data-meta">${u.email} • Status: <span style="color: ${u.status === 'active' ? 'var(--accent)' : '#eab308'}">${u.status}</span></div>
                </div>
                <button class="data-action ${actionClass}">${actionText}</button>
            `;
            list.appendChild(card);
        });
    } else {
        mockJobs.forEach(j => {
            const card = document.createElement('div');
            card.className = 'data-card';
            
            card.innerHTML = `
                <div class="data-details">
                    <h3>${j.title}</h3>
                    <div class="data-meta">Client: ${j.client} • Status: ${j.status}</div>
                </div>
                <button class="data-action danger">Delete</button>
            `;
            list.appendChild(card);
        });
    }
}

window.switchTab = function(tab) {
    currentTab = tab;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.tab[onclick="switchTab('${tab}')"]`).classList.add('active');
    renderData();
}

// Init
renderData();
