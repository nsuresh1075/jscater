// Check auth
const userJson = localStorage.getItem('cater_user');
let user = null;

if (!userJson) {
    window.location.href = 'login.html';
} else {
    try {
        user = JSON.parse(userJson);
        if (user.role !== 'user') {
            window.location.href = 'index.html';
        }
    } catch(e) {
        window.location.href = 'login.html';
    }
}

const card = document.getElementById('verification-card');

function renderPending() {
    card.innerHTML = `
        <div class="icon-container">
            <i data-lucide="shield-alert"></i>
        </div>
        <h1>Identity Verification</h1>
        <p>To ensure trust and safety on CaterConnect, all partners must be verified by our team. This process usually takes 24-48 hours.</p>
        <button class="btn btn-primary loader-btn" disabled>
            <i data-lucide="loader-2" class="loader" style="display:inline-block; vertical-align:middle; width: 1.25rem; height: 1.25rem; margin-right: 0.5rem;"></i>
            Verification Pending
        </button>
        <p style="margin-top: 2rem; font-size: 0.75rem; text-decoration: underline; cursor: pointer;" onclick="mockApprove()">[Mock Approve]</p>
    `;
    lucide.createIcons();
}

function renderApproved() {
    card.innerHTML = `
        <div class="icon-container success">
            <i data-lucide="check-circle"></i>
        </div>
        <h1>You're Verified!</h1>
        <p>Your identity has been verified. You can now access the partner dashboard and start applying for catering events.</p>
        <button class="btn btn-primary" onclick="window.location.href='dashboard-partner.html'">Go to Dashboard</button>
    `;
    lucide.createIcons();
}

// Simulate check
let isVerified = localStorage.getItem('cater_verified') === 'true';

if (isVerified) {
    renderApproved();
} else {
    renderPending();
}

window.mockApprove = function() {
    localStorage.setItem('cater_verified', 'true');
    renderApproved();
};
