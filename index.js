// Initialize Lucide icons
lucide.createIcons();

// Parallax Effect
const heroBg = document.getElementById('hero-bg');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (heroBg && scrollY < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrollY * 0.35}px)`;
    }
});

// Navigation
function goToLogin(role) {
    // Save intended role to localStorage
    localStorage.setItem('intendedRole', role);
    
    // Check if an account exists for this role in our mock "database"
    const registeredUsers = JSON.parse(localStorage.getItem('cater_registered_users') || '[]');
    const accountExists = registeredUsers.some(u => u.role === role);
    
    const mode = accountExists ? 'login' : 'signup';
    window.location.href = `login.html?role=${role}&mode=${mode}`;
}

// Redirect if already logged in
document.addEventListener('DOMContentLoaded', () => {
    const user = localStorage.getItem('cater_user');
    if (user) {
        try {
            const parsedUser = JSON.parse(user);
            if (parsedUser.role === 'client') {
                window.location.href = 'dashboard-client.html';
            } else if (parsedUser.role === 'user') {
                window.location.href = 'dashboard-partner.html';
            } else if (parsedUser.role === 'admin') {
                window.location.href = 'dashboard-admin.html';
            }
        } catch (e) {
            console.error("Invalid user data in localStorage");
        }
    }
});
