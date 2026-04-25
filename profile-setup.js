lucide.createIcons();

// Check auth
const userJson = localStorage.getItem('cater_user');
let user = null;
let profilePicDataUrl = null;

if (!userJson) {
    window.location.href = 'login.html';
} else {
    try {
        user = JSON.parse(userJson);
        if (user.profileCompleted) {
            // Already setup, redirect to dashboard
            redirectDashboard();
        }
    } catch(e) {
        window.location.href = 'login.html';
    }
}

function redirectDashboard() {
    if (user.role === 'client') window.location.href = 'dashboard-client.html';
    else if (user.role === 'user') window.location.href = 'dashboard-partner.html';
    else window.location.href = 'dashboard-admin.html';
}

function nextStep(step) {
    // Basic validation
    if (step === 2) {
        const name = document.getElementById('full-name').value;
        if (!name) return alert('Please enter your full name');
    }
    
    document.querySelectorAll('.form-step').forEach(el => el.classList.remove('active'));
    document.getElementById(`step-${step}`).classList.add('active');
    
    // Update progress bar
    document.querySelector('.progress-fill').style.width = `${step * 50}%`;
}

document.getElementById('profile-pic-input').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            profilePicDataUrl = event.target.result;
            document.getElementById('upload-content').style.display = 'none';
            const imgPreview = document.getElementById('image-preview');
            imgPreview.src = profilePicDataUrl;
            imgPreview.style.display = 'block';
            
            const uploadArea = document.getElementById('upload-area');
            uploadArea.style.padding = '0';
            uploadArea.style.height = '15rem';
            uploadArea.style.overflow = 'hidden';
            uploadArea.style.borderStyle = 'solid';
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('setup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Update user object
    user.profileCompleted = true;
    user.name = document.getElementById('full-name').value || user.name;
    if (profilePicDataUrl) {
        user.profilePic = profilePicDataUrl;
    }
    
    localStorage.setItem('cater_user', JSON.stringify(user));
    
    // For partners, go to verification. Clients go straight to dashboard.
    if (user.role === 'user') {
        window.location.href = 'verification.html';
    } else {
        redirectDashboard();
    }
});
