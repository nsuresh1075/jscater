// Notification Logic
function toggleNotifications() {
    const dropdown = document.getElementById('notif-dropdown');
    dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    
    // Close on click outside
    if (dropdown.style.display === 'block') {
        const closeDropdown = (e) => {
            if (!dropdown.contains(e.target) && !document.getElementById('notif-btn').contains(e.target)) {
                dropdown.style.display = 'none';
                document.removeEventListener('click', closeDropdown);
            }
        };
        setTimeout(() => document.addEventListener('click', closeDropdown), 0);
    }
}

function getNotifications() {
    const user = JSON.parse(localStorage.getItem('cater_user'));
    const allNotifs = JSON.parse(localStorage.getItem('cater_notifications') || '[]');
    return allNotifs.filter(n => n.userId === user.id || n.role === user.role).sort((a,b) => b.time - a.time);
}

function renderNotifications() {
    const list = document.getElementById('notif-list');
    const badge = document.getElementById('notif-count');
    const notifs = getNotifications();
    
    const unreadCount = notifs.filter(n => !n.read).length;
    if (unreadCount > 0) {
        badge.textContent = unreadCount;
        badge.classList.add('active');
    } else {
        badge.classList.remove('active');
    }
    
    if (notifs.length === 0) {
        list.innerHTML = '<p class="empty-notif">No new notifications</p>';
        return;
    }
    
    list.innerHTML = notifs.map(n => `
        <div class="notif-item ${n.read ? '' : 'unread'}" onclick="markRead(${n.id})">
            <p>${n.text}</p>
            <span class="notif-time">${new Date(n.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        </div>
    `).join('');
}

function markRead(id) {
    const allNotifs = JSON.parse(localStorage.getItem('cater_notifications') || '[]');
    const index = allNotifs.findIndex(n => n.id === id);
    if (index !== -1) {
        allNotifs[index].read = true;
        localStorage.setItem('cater_notifications', JSON.stringify(allNotifs));
        renderNotifications();
    }
}

function clearNotifs() {
    const user = JSON.parse(localStorage.getItem('cater_user'));
    let allNotifs = JSON.parse(localStorage.getItem('cater_notifications') || '[]');
    allNotifs = allNotifs.filter(n => n.userId !== user.id && n.role !== user.role);
    localStorage.setItem('cater_notifications', JSON.stringify(allNotifs));
    renderNotifications();
}

function addNotification(text, role, userId = null) {
    const allNotifs = JSON.parse(localStorage.getItem('cater_notifications') || '[]');
    const newNotif = {
        id: Date.now(),
        text,
        role,
        userId,
        time: Date.now(),
        read: false
    };
    allNotifs.push(newNotif);
    localStorage.setItem('cater_notifications', JSON.stringify(allNotifs));
    renderNotifications();
}

// Initialize
document.addEventListener('DOMContentLoaded', renderNotifications);

// Mock dynamic notifications for demo
if (!localStorage.getItem('notif_init')) {
    const user = JSON.parse(localStorage.getItem('cater_user'));
    if (user && user.role === 'client') {
        setTimeout(() => addNotification("A new partner has joined your DLF Mall event!", "client"), 3000);
    } else if (user && user.role === 'user') {
        setTimeout(() => addNotification("High-paying event posted: Corporate Gala in Gurugram!", "user"), 5000);
    }
    localStorage.setItem('notif_init', 'true');
}
