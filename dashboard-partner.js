// Check auth
const userJson = localStorage.getItem('cater_user');
let user = null;
if (!userJson) {
    window.location.href = 'login.html';
} else {
    try {
        user = JSON.parse(userJson);
        if (user.role !== 'user') {
            window.location.href = 'login.html';
        }
        document.getElementById('user-name-display').textContent = user.name || 'Partner';
        
        // Populate New Profile Section
        document.getElementById('profile-name-new').textContent = user.name || 'Partner';
        document.getElementById('profile-email').textContent = user.email || 'partner@example.com';
        document.getElementById('profile-avatar-initial').textContent = (user.name || 'P').charAt(0).toUpperCase();
        
    } catch(e) {
        window.location.href = 'login.html';
    }
}

function logout() {
    localStorage.removeItem('cater_user');
    window.location.href = 'index.html';
}

// Mock Jobs Data
const mockJobs = [
    { 
        id: '1', 
        title: 'DLF Mall of India', 
        location: 'Sector 18, Noida', 
        cuisine: 'North Indian Thali',
        date: '15 Apr', 
        time: '12:00 - 15:00',
        slotsFilled: 6,
        slotsTotal: 10,
        status: 'available'
    },
    { 
        id: '2', 
        title: 'Phoenix Marketcity', 
        location: 'Kurla, Mumbai', 
        cuisine: 'Chinese & Continental',
        date: '18 Apr', 
        time: '11:30 - 14:30',
        slotsFilled: 3,
        slotsTotal: 15,
        status: 'available' 
    },
    { 
        id: '101', 
        title: 'Wedding Reception', 
        location: 'Grand Plaza', 
        cuisine: 'Mughlai',
        date: '12 Sep', 
        time: '19:00 - 22:00',
        slotsFilled: 5,
        slotsTotal: 5,
        budget: '₹1,50,000',
        status: 'completed' 
    },
    { 
        id: '102', 
        title: 'Birthday Party', 
        location: 'Private Villa', 
        cuisine: 'Western',
        date: '28 Aug', 
        time: '18:00 - 22:00',
        slotsFilled: 10,
        slotsTotal: 10,
        budget: '₹25,000',
        status: 'completed' 
    },
    { 
        id: '4', 
        title: 'Gala Dinner', 
        date: '05 Dec', 
        time: '19:00 - 23:00',
        location: 'Museum Hall', 
        cuisine: 'Fine Dining',
        slotsFilled: 0,
        slotsTotal: 20,
        status: 'available' 
    }
];

let currentTab = 'available';

function renderJobs() {
    const jobsList = document.getElementById('jobs-list');
    const completedList = document.getElementById('completed-events-list');
    
    jobsList.innerHTML = '';
    completedList.innerHTML = '';
    
    let completedCount = 0;
    let exploreCount = 0;

    mockJobs.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.onclick = () => window.location.href = `job-detail.html?id=${job.id}`;
        
        let statusText = 'Open';
        let statusClass = 'open';
        
        if (job.status === 'completed') {
            statusText = 'Done';
            statusClass = 'done';
        } else if (job.slotsFilled > 0) {
            statusText = 'Partial';
            statusClass = 'partial';
        }

        const slotsRemaining = job.slotsTotal - job.slotsFilled;
        
        card.innerHTML = `
            <div class="job-card-top">
                <div class="job-header-main">
                    <div class="job-icon-box">
                        <i data-lucide="building-2"></i>
                    </div>
                    <div class="job-title-info">
                        <h3>${job.title}</h3>
                        <p class="location-p"><i data-lucide="map-pin"></i> ${job.location}</p>
                    </div>
                </div>
                <span class="status-pill ${statusClass}">${statusText}</span>
            </div>
            
            <div class="job-info-row">
                <div class="info-item"><i data-lucide="calendar"></i> ${job.date}</div>
                <div class="info-item"><i data-lucide="clock"></i> ${job.time}</div>
                <div class="info-item"><i data-lucide="users"></i> ${slotsRemaining} remaining</div>
            </div>
            
            <div class="job-card-footer">
                <div class="cuisine-tag">
                    <i data-lucide="utensils"></i>
                    <span>${job.cuisine || 'Catering'}</span>
                </div>
                <div class="details-link">
                    Details <i data-lucide="chevron-right"></i>
                </div>
            </div>
        `;

        if (job.status === 'completed') {
            completedList.appendChild(card);
            completedCount++;
        } else if (job.status === currentTab) {
            jobsList.appendChild(card);
            if (currentTab === 'available') exploreCount++;
        }
    });
    
    // Update Explore Title
    const exploreTitle = document.getElementById('explore-title');
    if (currentTab === 'available' && exploreCount > 0) {
        exploreTitle.textContent = `Jobs Near You (${exploreCount})`;
        exploreTitle.style.display = 'block';
    } else {
        exploreTitle.style.display = 'none';
    }
    
    if (jobsList.innerHTML === '') {
        jobsList.innerHTML = `<p style="color: var(--muted); text-align: center; padding: 2rem;">No ${currentTab} jobs found.</p>`;
    }

    document.getElementById('profile-jobs-count').textContent = completedCount;
    
    lucide.createIcons();
}

window.switchTab = function(tab) {
    currentTab = tab;
    
    const dashboardHeader = document.querySelector('.dashboard-header');
    const statsGrid = document.querySelector('.stats-grid');
    const jobsList = document.getElementById('jobs-list');
    const profileSec = document.getElementById('profile-section');
    
    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    const activeNav = document.getElementById(`nav-${tab}`);
    if (activeNav) activeNav.classList.add('active');

    if (tab === 'profile') {
        dashboardHeader.style.display = 'none';
        statsGrid.style.display = 'none';
        jobsList.style.display = 'none';
        profileSec.style.display = 'block';
    } else {
        dashboardHeader.style.display = 'block';
        statsGrid.style.display = 'grid';
        jobsList.style.display = 'grid';
        profileSec.style.display = 'none';
        renderJobs();
    }
}

// Init
renderJobs();
