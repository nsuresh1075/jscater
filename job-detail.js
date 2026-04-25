lucide.createIcons();

// Check auth and get user
let user = null;
const userJson = localStorage.getItem('cater_user');
if (userJson) {
    try {
        user = JSON.parse(userJson);
    } catch(e) {}
}

if (!user) {
    window.location.href = 'login.html';
}

function goBack() {
    if (user.role === 'client') window.location.href = 'dashboard-client.html';
    else if (user.role === 'user') window.location.href = 'dashboard-partner.html';
    else window.location.href = 'dashboard-admin.html';
}

// Mock Database matched to new design
const allJobs = [
    { 
        id: '1', 
        title: 'DLF Mall of India', 
        location: 'Sector 18, Noida', 
        cuisine: 'North Indian Thali — 200 plates',
        date: 'Wednesday, 15 Apr 2026', 
        time: '12:00 - 15:00',
        slotsRemaining: 0,
        slotsTotal: 10,
        status: 'completed',
        postedBy: 'Rajesh Kumar',
        partners: [
            { name: 'Amit Singh', phone: '9876543211' },
            { name: 'Suresh Yadav', phone: '9876543213' },
            { name: 'Ravi Kumar', phone: '9876543215' },
            { name: 'Deepak Verma', phone: '9876543216' },
            { name: 'Manoj Tiwari', phone: '9876543217' },
            { name: 'Rahul Gupta', phone: '9876543218' },
            { name: 'Karan Patel', phone: '9876543219' },
            { name: 'Vijay Sharma', phone: '9876543220' },
            { name: 'Anil Das', phone: '9876543221' },
            { name: 'Prakash Rao', phone: '9876543222' }
        ]
    },
    { 
        id: '101', 
        title: 'Ambience Mall', 
        location: 'Vasant Kunj, New Delhi', 
        cuisine: 'Mughlai — 150 plates',
        date: 'Monday, 12 Apr 2026', 
        time: '19:00 - 22:00',
        slotsRemaining: 0,
        slotsTotal: 5,
        status: 'completed',
        postedBy: 'Rajesh Kumar',
        partners: [
            { name: 'Amit Singh', phone: '9876543211' },
            { name: 'Ravi Kumar', phone: '9876543215' },
            { name: 'Manoj Tiwari', phone: '9876543217' },
            { name: 'Prakash Rao', phone: '9876543222' },
            { name: 'Suresh Yadav', phone: '9876543213' }
        ]
    },
    { 
        id: '102', 
        title: 'Cyber Hub', 
        location: 'DLF Phase 2, Gurugram', 
        cuisine: 'Continental — 500 plates',
        date: 'Friday, 10 Apr 2026', 
        time: '18:00 - 23:00',
        slotsRemaining: 0,
        slotsTotal: 15,
        status: 'completed',
        postedBy: 'Rajesh Kumar',
        partners: [
            { name: 'Rahul Gupta', phone: '9876543218' },
            { name: 'Karan Patel', phone: '9876543219' },
            { name: 'Vijay Sharma', phone: '9876543220' },
            { name: 'Anil Das', phone: '9876543221' },
            { name: 'Prakash Rao', phone: '9876543222' },
            { name: 'Sanjay Dutt', phone: '9876543223' },
            { name: 'Amit Singh', phone: '9876543211' },
            { name: 'Suresh Yadav', phone: '9876543213' },
            { name: 'Ravi Kumar', phone: '9876543215' },
            { name: 'Deepak Verma', phone: '9876543216' },
            { name: 'Manoj Tiwari', phone: '9876543217' },
            { name: 'Ritesh Deshmukh', phone: '9876543224' },
            { name: 'Farhan Akhtar', phone: '9876543225' },
            { name: 'Sunil Shetty', phone: '9876543226' },
            { name: 'John Abraham', phone: '9876543227' }
        ]
    },
    { 
        id: '2', 
        title: 'Phoenix Marketcity', 
        location: 'Kurla, Mumbai', 
        cuisine: 'Chinese & Continental — 150 plates',
        date: 'Saturday, 18 Apr 2026', 
        time: '11:30 - 14:30',
        slotsRemaining: 12,
        slotsTotal: 15,
        status: 'open',
        postedBy: 'Anita Desai',
        partners: [
            { name: 'Vikram Singh', phone: '9988776655' },
            { name: 'Pooja Sharma', phone: '9988776656' },
            { name: 'Karan Johar', phone: '9988776657' }
        ]
    }
];

// Fallback job
const defaultJob = allJobs[0];

// Get ID from URL
const urlParams = new URLSearchParams(window.location.search);
const jobId = urlParams.get('id');

const job = allJobs.find(j => j.id === jobId) || defaultJob;

// Populate data
document.getElementById('job-title').textContent = job.title;
document.getElementById('job-location').textContent = job.location;
document.getElementById('job-status').textContent = job.status;
document.getElementById('job-status').className = `status-badge ${job.status}`;

document.getElementById('posted-by-name').textContent = job.postedBy;
document.getElementById('info-venue').textContent = job.title;
document.getElementById('info-location').textContent = job.location;
document.getElementById('info-menu').textContent = job.cuisine || 'Standard Menu';
document.getElementById('info-date').textContent = job.date;
document.getElementById('info-time').textContent = job.time;
if (job.status === 'completed') {
    document.getElementById('slots-remaining').parentElement.style.display = 'none';
} else {
    document.getElementById('slots-remaining').textContent = `${job.slotsRemaining} slots remaining`;
}
// Render Partners
const partnersList = document.getElementById('partners-list');
document.getElementById('partner-count').textContent = job.partners.length;

if (job.partners.length === 0) {
    partnersList.innerHTML = '<p style="color: var(--muted); font-size: 0.875rem;">No partners have accepted yet.</p>';
} else {
    job.partners.forEach(partner => {
        const item = document.createElement('div');
        item.className = 'partner-item';
        item.innerHTML = `
            <div class="partner-avatar">
                <i data-lucide="user"></i>
            </div>
            <div class="partner-info">
                <span class="partner-name">${partner.name}</span>
                <span class="partner-phone"><i data-lucide="phone"></i> ${partner.phone}</span>
            </div>
        `;
        partnersList.appendChild(item);
    });
}

// Re-init icons for dynamic content
lucide.createIcons();

// Setup actions based on role
const actionContainer = document.getElementById('action-container');

if (user.role === 'client') {
    // Buttons removed as requested
    actionContainer.style.display = 'none';
} else if (user.role === 'user') { // Partner
    // Hide partners section for regular users if needed, but mockup doesn't explicitly hide it.
    // However, usually partners just apply.
    if (job.status === 'open' || job.status === 'partial') {
        actionContainer.innerHTML = `
            <button class="btn btn-primary" onclick="alert('Application sent successfully!')">Apply for Event</button>
        `;
    } else {
        actionContainer.innerHTML = `
            <button class="btn btn-outline" disabled style="opacity: 0.5">Already Applied</button>
        `;
    }
} else if (user.role === 'admin') {
    actionContainer.innerHTML = `
        <button class="btn btn-outline" style="border-color: #ef4444; color: #ef4444;">Delete Listing</button>
    `;
}
