/ its a mock database whos give real project backend/server
const mockDatabase = {
    ali: { password: 'admin123', role: 'Admin', fullName: 'Ali Zafar' },
    yazdan: { password: 'manager123', role: 'Manager', fullName: 'Yazdan Baig' },
    izhan: { password: 'emp123', role: 'Employee', fullName: 'Izhan Siddiqui' }
};

// Acess logs there
// firstly give some entries due to not look table empty
let accessLogs = [
    { username: 'yazdan', role: 'Manager', action: 'Login', time: '7/11/2026, 9:10:05 AM' },
    { username: 'izhan', role: 'Employee', action: 'Logout', time: '7/11/2026, 8:47:22 AM' },
    { username: 'izhan', role: 'Employee', action: 'Login', time: '7/11/2026, 8:40:03 AM' },
    { username: 'ali', role: 'Admin', action: 'Login', time: '7/10/2026, 6:15:47 PM' },
    { username: 'yazdan', role: 'Manager', action: 'Logout', time: '7/10/2026, 5:58:30 PM' },
    { username: 'yazdan', role: 'Manager', action: 'Login', time: '7/10/2026, 5:30:12 PM' },
    { username: 'izhan', role: 'Employee', action: 'Login', time: '7/10/2026, 9:02:41 AM' }
];
let currentUser = null;

// there is get page elements
const loginForm = document.getElementById('loginForm');
const loginPage = document.getElementById('loginPage');
const dashboardPage = document.getElementById('dashboardPage');
const brandLogo = document.getElementById('brandLogo');
const errorMsg = document.getElementById('errorMsg');

const fullNameText = document.getElementById('fullNameText');
const roleBadge = document.getElementById('roleBadge');

const adminCard = document.getElementById('adminCard');
const meetingCard = document.getElementById('meetingCard');
const picnicCard = document.getElementById('picnicCard');

const logoutBtn = document.getElementById('logoutBtn');
const logsTableBody = document.getElementById('logsTableBody');
const accessLogsSection = document.getElementById('accessLogsSection');

// login form submission
loginForm.addEventListener('submit', function (e) {
    e.preventDefault(); // stops the page from reloading

    const username = document.getElementById('username').value.toLowerCase().trim();
    const password = document.getElementById('password').value;

    const user = mockDatabase[username];

    if (user && user.password === password) {
        errorMsg.textContent = '';
        currentUser = { username: username, ...user };
        addLogEntry(currentUser, 'Login');
        showDashboard(currentUser);
    } else {
        errorMsg.textContent = 'Invalid Credentials! Please try again.';
    }
});

function showDashboard(user) {
    // after login redirect to dashboard
    loginPage.style.display = 'none';
    brandLogo.style.display = 'none';
    dashboardPage.classList.add('visible');

    fullNameText.textContent = user.fullName;
    roleBadge.textContent = user.role;

    // there is give logic rbac 
    toggleCard(adminCard, user.role === 'Admin');
    toggleCard(meetingCard, user.role === 'Admin' || user.role === 'Manager' || user.role === 'Employee');
    toggleCard(picnicCard, user.role === 'Admin' || user.role === 'Manager');

    // employee did not have access log section only admin/manager can see it
    if (user.role === 'Admin' || user.role === 'Manager') {
        accessLogsSection.style.display = 'block';
    } else {
        accessLogsSection.style.display = 'none';
    }
}

function toggleCard(card, shouldShow) {
    if (shouldShow) {
        card.classList.add('visible');
    } else {
        card.classList.remove('visible');
    }
}

// there is add new log entry who come first to login 
function addLogEntry(user, action) {
    const entry = {
        username: user.username,
        role: user.role,
        action: action,
        time: new Date().toLocaleString()
    };

    accessLogs.unshift(entry);
    renderLogsTable();
}

// there is access logs array convert to row table for render
// admin/manager see all access log section
function renderLogsTable() {
    logsTableBody.innerHTML = '';

    accessLogs.forEach(function (log) {
        const row = document.createElement('tr');
        const actionClass = log.action === 'Login' ? 'log-action-login' : 'log-action-logout';

        row.innerHTML =
            '<td>' + log.username + '</td>' +
            '<td>' + log.role + '</td>' +
            '<td class="' + actionClass + '">' + log.action + '</td>' +
            '<td>' + log.time + '</td>';

        logsTableBody.appendChild(row);
    });
}

// when somebody logout give entity and show login page
logoutBtn.addEventListener('click', function (e) {
    e.preventDefault();

    if (currentUser) {
        addLogEntry(currentUser, 'Logout');
    }

    showLoginPage();
});

function showLoginPage() {
    dashboardPage.classList.remove('visible');
    loginPage.style.display = 'flex';
    brandLogo.style.display = 'block';

    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    currentUser = null;
}