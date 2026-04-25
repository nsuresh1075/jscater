lucide.createIcons();

// Check auth
const userJson = localStorage.getItem('cater_user');
let user = null;
if (!userJson) {
    window.location.href = 'login.html';
} else {
    try {
        user = JSON.parse(userJson);
        if (user.role !== 'client') {
            window.location.href = 'login.html';
        }
        
        // Display user data
        const displayName = user.name || 'Rajesh';
        document.getElementById('user-name-display').textContent = displayName;
        document.getElementById('profile-user-name-display').textContent = displayName;
        
        if (user.profilePic) {
            const avatar = document.getElementById('user-avatar');
            const profileAvatar = document.getElementById('profile-user-avatar');
            
            avatar.src = user.profilePic;
            avatar.style.display = 'block';
            
            profileAvatar.src = user.profilePic;
            profileAvatar.style.display = 'block';
            
            document.getElementById('avatar-initial').style.display = 'none';
            document.getElementById('profile-avatar-initial').style.display = 'none';
        } else {
            const initial = displayName.charAt(0).toUpperCase();
            document.getElementById('avatar-initial').textContent = initial;
            document.getElementById('profile-avatar-initial').textContent = initial;
        }
    } catch(e) {
        window.location.href = 'login.html';
    }
}

function logout() {
    localStorage.removeItem('cater_user');
    window.location.href = 'index.html';
}

// Mock Jobs Data based on the screenshot provided
const mockJobs = [
    { 
        id: '1', 
        title: 'DLF Mall of India', 
        location: 'Sector 18, Noida', 
        cuisine: 'North Indian Thali',
        date: '15 Apr', 
        time: '12:00 - 15:00',
        distance: '2 km',
        slotsFilled: 10,
        slotsTotal: 10,
        status: 'completed' 
    },
    { 
        id: '101', 
        title: 'Ambience Mall', 
        location: 'Vasant Kunj, New Delhi', 
        cuisine: 'Mughlai',
        date: '12 Apr', 
        time: '19:00 - 22:00',
        distance: '2 km',
        slotsFilled: 5,
        slotsTotal: 5,
        status: 'completed' 
    },
    { 
        id: '102', 
        title: 'Cyber Hub', 
        location: 'DLF Phase 2, Gurugram', 
        cuisine: 'Continental',
        date: '10 Apr', 
        time: '18:00 - 23:00',
        distance: '8 km',
        slotsFilled: 15,
        slotsTotal: 15,
        status: 'completed' 
    },
    { 
        id: '2', 
        title: 'Phoenix Marketcity', 
        location: 'Kurla, Mumbai', 
        cuisine: 'Chinese & Continental',
        date: '18 Apr', 
        time: '11:30 - 14:30',
        distance: '5 km',
        slotsFilled: 3,
        slotsTotal: 15,
        status: 'open' 
    },
    { 
        id: '3', 
        title: 'The Great India Place', 
        location: 'Sector 38, Noida', 
        cuisine: 'South Indian',
        date: '22 Apr', 
        time: '10:00 - 14:00',
        distance: '3 km',
        slotsFilled: 8,
        slotsTotal: 12,
        status: 'open' 
    },
    { 
        id: '4', 
        title: 'Oberoi Mall', 
        location: 'Goregaon, Mumbai', 
        cuisine: 'North Indian Thali',
        date: '25 Apr', 
        time: '18:00 - 22:00',
        distance: '8 km',
        slotsFilled: 2,
        slotsTotal: 20,
        status: 'open' 
    },
    { 
        id: '5', 
        title: 'Orion Mall', 
        location: 'Rajajinagar, Bangalore', 
        cuisine: 'Continental',
        date: '28 Apr', 
        time: '19:00 - 23:00',
        distance: '12 km',
        slotsFilled: 12,
        slotsTotal: 15,
        status: 'partial' 
    }
];

function renderJobs() {
    const jobsList = document.getElementById('jobs-list');
    const completedList = document.getElementById('completed-jobs-list');
    
    jobsList.innerHTML = '';
    completedList.innerHTML = '';
    
    let activeCount = 0;
    let incompleteCount = 0;
    let staffNeededCount = 0;
    let completedCount = 0;
    
    mockJobs.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        
        let statusBadge = '';
        if (job.status === 'open') {
            statusBadge = `<span class="status-badge open">Open</span>`;
        } else if (job.status === 'partial') {
            statusBadge = `<span class="status-badge partial">Partial</span>`;
        } else {
            statusBadge = `<span class="status-badge completed" style="background-color: var(--border-color); color: var(--text-light);">Done</span>`;
        }
        
        // Horizontal tag layout matching mockup
        card.innerHTML = `
            <div class="job-card-header">
                <div class="job-title-col">
                    <h3>${job.title}</h3>
                    <div class="location">
                        <i data-lucide="map-pin"></i>
                        <span>${job.location}</span>
                    </div>
                </div>
                ${statusBadge}
            </div>
            
            <div class="job-tags" style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.5rem; align-items: center;">
                <div class="tag" style="background-color: rgba(255, 255, 255, 0.05); padding: 0.375rem 0.625rem; border-radius: 0.375rem; display: flex; align-items: center; gap: 0.375rem; font-size: 0.75rem; font-weight: 500;">
                    <i data-lucide="utensils" style="color: var(--primary-green); width: 0.875rem; height: 0.875rem;"></i> ${(job.cuisine || '').split(' ')[0]}
                </div>
                <div class="tag" style="background-color: rgba(255, 255, 255, 0.05); padding: 0.375rem 0.625rem; border-radius: 0.375rem; display: flex; align-items: center; gap: 0.375rem; font-size: 0.75rem; font-weight: 500;">
                    <i data-lucide="calendar" style="color: var(--primary-green); width: 0.875rem; height: 0.875rem;"></i> ${job.date}
                </div>
                <div class="tag" style="background-color: rgba(255, 255, 255, 0.05); padding: 0.375rem 0.625rem; border-radius: 0.375rem; display: flex; align-items: center; gap: 0.375rem; font-size: 0.75rem; font-weight: 500;">
                    <i data-lucide="clock" style="color: var(--primary-green); width: 0.875rem; height: 0.875rem;"></i> ${job.time}
                </div>
                <div class="tag" style="background-color: rgba(255, 255, 255, 0.05); padding: 0.375rem 0.625rem; border-radius: 0.375rem; display: flex; align-items: center; gap: 0.375rem; font-size: 0.75rem; font-weight: 500;">
                    <i data-lucide="navigation" style="color: var(--primary-green); width: 0.875rem; height: 0.875rem;"></i> ${job.distance}
                </div>
            </div>
            
            <div class="job-slots">
                <div class="slots-header">
                    <span class="slots-label"><i data-lucide="users"></i> Slots</span>
                    <span class="slots-count"><strong>${job.slotsFilled}</strong>/${job.slotsTotal}</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${(job.slotsFilled / job.slotsTotal) * 100}%;"></div>
                </div>
            </div>
            <button class="btn-secondary full-width" style="margin-top: 1rem;" onclick="window.location.href='job-detail.html?id=${job.id}'">View Details</button>
        `;
        
        if (job.status === 'completed') {
            completedList.appendChild(card);
            completedCount++;
        } else {
            jobsList.appendChild(card);
            activeCount++;
            
            if (job.slotsFilled < job.slotsTotal) {
                incompleteCount++;
                staffNeededCount += (job.slotsTotal - job.slotsFilled);
            }
        }
    });
    
    // Update stats
    document.getElementById('stat-active').textContent = activeCount;
    document.getElementById('stat-completed').textContent = completedCount;
    
    const incompleteEl = document.getElementById('stat-incomplete');
    if (incompleteEl) incompleteEl.textContent = incompleteCount;
    
    const staffNeededEl = document.getElementById('stat-staff-needed');
    if (staffNeededEl) staffNeededEl.textContent = staffNeededCount;
    
    lucide.createIcons();
}

// Post Modal handling
window.openPostModal = function() {
    document.getElementById('post-modal').style.display = 'flex';
}

window.closePostModal = function() {
    document.getElementById('post-modal').style.display = 'none';
    document.getElementById('post-job-form').reset();
}

// Close modal when clicking outside the box
document.getElementById('post-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closePostModal();
    }
});

document.getElementById('post-job-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const venue = document.getElementById('job-venue').value;
    const location = document.getElementById('job-location').value;
    const foodType = document.getElementById('job-food-type').value;
    const plates = document.getElementById('job-plates').value;
    const dateInput = document.getElementById('job-date').value;
    const startTime = document.getElementById('job-start-time').value;
    const endTime = document.getElementById('job-end-time').value;
    const persons = document.getElementById('job-persons').value;
    
    let formattedDate = dateInput;
    if (dateInput) {
        const dateObj = new Date(dateInput);
        formattedDate = dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    }
    
    const newJob = {
        id: Date.now().toString(),
        title: venue,
        location: location,
        cuisine: foodType + ' — ' + plates + ' plates',
        date: formattedDate,
        time: startTime + ' - ' + endTime,
        distance: '2 km',
        slotsFilled: 0,
        slotsTotal: parseInt(persons, 10),
        status: 'open'
    };
    
    mockJobs.unshift(newJob);
    closePostModal();
    renderJobs();
    
    alert('Request posted successfully!');
});

// Tab switching logic
window.switchTab = function(tab) {
    // Hide/show sections
    const welcomeSec = document.querySelector('.welcome-section');
    const statsSec = document.querySelector('.stats-container');
    const trackingTitle = document.getElementById('active-title');
    const jobsSec = document.getElementById('jobs-list');
    const profileSec = document.getElementById('profile-section');
    
    if (tab === 'profile') {
        welcomeSec.style.display = 'none';
        statsSec.style.display = 'none';
        trackingTitle.style.display = 'none';
        jobsSec.style.display = 'none';
        profileSec.style.display = 'block';
    } else {
        welcomeSec.style.display = 'flex';
        statsSec.style.display = 'grid'; // Note: inline grid or block depending on CSS. Grid in CSS will override. Wait, better to let CSS handle it.
        statsSec.style.display = '';
        trackingTitle.style.display = '';
        jobsSec.style.display = 'flex';
        profileSec.style.display = 'none';
    }
}

// Bottom Nav handling
document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
        if (!this.getAttribute('onclick') || this.getAttribute('onclick').startsWith('switchTab')) {
            // Simple active state toggle
            document.querySelectorAll('.bottom-nav .nav-item').forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        }
    });
});

// Init
renderJobs();
