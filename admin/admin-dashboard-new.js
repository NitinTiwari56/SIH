// Admin Dashboard JavaScript
console.log('Admin Dashboard JavaScript loaded successfully');

// Global Variables
let currentPage = 'dashboard';
let sidebarOpen = false;

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing admin dashboard...');
    
    initializeNavigation();
    initializeModals();
    initializeSidebar();
    initializeSearch();
    initializeNotifications();
    
    console.log('Admin dashboard initialized successfully');
});

// Navigation System
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-page]');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            
            if (page === 'logout') {
                handleLogout();
                return;
            }
            
            navigateToPage(page);
        });
    });
}

function navigateToPage(page) {
    console.log(`Navigating to page: ${page}`);
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`[data-page="${page}"]`);
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }
    
    // Hide all pages with smooth transition
    document.querySelectorAll('.page-content').forEach(pageContent => {
        pageContent.style.opacity = '0';
        pageContent.style.transform = 'translateY(20px)';
        setTimeout(() => {
            pageContent.classList.remove('active');
        }, 150);
    });
    
    // Show target page with smooth transition
    setTimeout(() => {
        const targetPage = document.getElementById(`${page}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
            targetPage.style.opacity = '0';
            targetPage.style.transform = 'translateY(20px)';
            setTimeout(() => {
                targetPage.style.opacity = '1';
                targetPage.style.transform = 'translateY(0)';
            }, 50);
        } else {
            // If page doesn't exist, show dashboard
            const dashboardPage = document.getElementById('dashboard-page');
            dashboardPage.classList.add('active');
            dashboardPage.style.opacity = '0';
            dashboardPage.style.transform = 'translateY(20px)';
            setTimeout(() => {
                dashboardPage.style.opacity = '1';
                dashboardPage.style.transform = 'translateY(0)';
            }, 50);
        }
    }, 150);
    
    currentPage = page;
    
    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
        closeSidebar();
    }
    
    // Show navigation feedback
    showNotification(`Navigated to ${page.replace('-', ' ')}`, 'success');
}

// Sidebar Management
function initializeSidebar() {
    const sidebar = document.getElementById('sidebar');
    
    // Mobile menu toggle (if exists)
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            toggleSidebar();
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 && sidebarOpen) {
            if (!sidebar.contains(e.target) && !mobileMenuToggle?.contains(e.target)) {
                closeSidebar();
            }
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('open');
            sidebarOpen = false;
        }
    });
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
    sidebarOpen = !sidebarOpen;
}

function openSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.add('open');
    sidebarOpen = true;
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.remove('open');
    sidebarOpen = false;
}

// Modal Management
function initializeModals() {
    // Notification Modal
    const notificationTrigger = document.getElementById('notificationTrigger');
    const notificationModal = document.getElementById('notificationModal');
    const notificationClose = notificationModal?.querySelector('.modal-close');
    
    if (notificationTrigger && notificationModal) {
        notificationTrigger.addEventListener('click', function() {
            showModal('notificationModal');
        });
    }
    
    if (notificationClose) {
        notificationClose.addEventListener('click', function() {
            hideModal('notificationModal');
        });
    }
    
    // User Profile Modal
    const userProfileTrigger = document.getElementById('userProfileTrigger');
    const userProfileModal = document.getElementById('userProfileModal');
    const userProfileClose = userProfileModal?.querySelector('.modal-close');
    
    if (userProfileTrigger && userProfileModal) {
        userProfileTrigger.addEventListener('click', function() {
            showModal('userProfileModal');
        });
    }
    
    if (userProfileClose) {
        userProfileClose.addEventListener('click', function() {
            hideModal('userProfileModal');
        });
    }
    
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            hideModal(e.target.id);
        }
    });
    
    // Close modals with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            hideAllModals();
        }
    });
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function hideAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = '';
}

// Search Functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-bar input');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            performSearch(query);
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.toLowerCase();
                performSearch(query);
            }
        });
    }
}

function performSearch(query) {
    console.log(`Searching for: ${query}`);
    
    if (query.length < 2) {
        return;
    }
    
    // Search functionality can be implemented here
    // For now, just log the search query
    console.log(`Search results for "${query}" would be displayed here`);
}

// Notification System
function initializeNotifications() {
    const notificationCount = document.getElementById('notificationCount');
    
    // Update notification count
    updateNotificationCount();
    
    // Simulate real-time notifications
    setInterval(updateNotificationCount, 30000); // Update every 30 seconds
}

function updateNotificationCount() {
    const notificationCount = document.getElementById('notificationCount');
    if (notificationCount) {
        // Simulate dynamic notification count
        const count = Math.floor(Math.random() * 10) + 1;
        notificationCount.textContent = count;
        
        // Add animation for new notifications
        if (count > 5) {
            notificationCount.style.background = 'var(--error)';
            notificationCount.style.animation = 'pulse 1s infinite';
        } else {
            notificationCount.style.background = 'var(--error)';
            notificationCount.style.animation = 'none';
        }
    }
}

// Dashboard Widgets
function initializeDashboardWidgets() {
    // Initialize any dashboard-specific widgets
    console.log('Dashboard widgets initialized');
}

// Action Buttons
function initializeActionButtons() {
    const actionButtons = document.querySelectorAll('.action-btn');
    
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.querySelector('span').textContent;
            console.log(`Action clicked: ${action}`);
            
            // Handle different actions
            switch(action) {
                case 'Add Health Center':
                    handleAddHealthCenter();
                    break;
                case 'Generate Report':
                    handleGenerateReport();
                    break;
                case 'Export Data':
                    handleExportData();
                    break;
                case 'System Settings':
                    navigateToPage('system-settings');
                    break;
                default:
                    console.log(`Action "${action}" not implemented yet`);
            }
        });
    });
}

function handleAddHealthCenter() {
    console.log('Opening add health center form...');
    // Implementation for adding health center
}

function handleGenerateReport() {
    console.log('Generating report...');
    // Implementation for report generation
}

function handleExportData() {
    console.log('Exporting data...');
    // Implementation for data export
}

// Logout Functionality
function handleLogout() {
    console.log('Logging out...');
    
    // Show confirmation dialog
    if (confirm('Are you sure you want to logout?')) {
        // Clear any stored data
        localStorage.clear();
        sessionStorage.clear();
        
        // Redirect to login page
        window.location.href = '../landing/land.html';
    }
}

// Utility Functions
function showNotification(message, type = 'info') {
    console.log(`Notification: ${message} (${type})`);
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function formatNumber(num) {
    return new Intl.NumberFormat().format(num);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(new Date(date));
}

// Chart.js Integration (for future use)
function initializeCharts() {
    console.log('Chart.js integration ready for implementation');
    
    // Chart.js can be implemented here when needed
    // Example:
    // const ctx = document.getElementById('myChart').getContext('2d');
    // const chart = new Chart(ctx, { ... });
}

// Data Management
function loadDashboardData() {
    console.log('Loading dashboard data...');
    
    // Simulate loading data
    setTimeout(() => {
        console.log('Dashboard data loaded');
        updateDashboardStats();
    }, 1000);
}

function updateDashboardStats() {
    // Update statistics with real or simulated data
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const currentValue = parseInt(stat.textContent.replace(/,/g, ''));
        if (!isNaN(currentValue)) {
            animateNumber(stat, currentValue);
        }
    });
}

function animateNumber(element, targetValue) {
    let currentValue = 0;
    const increment = targetValue / 50;
    
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            currentValue = targetValue;
            clearInterval(timer);
        }
        
        element.textContent = formatNumber(Math.floor(currentValue));
    }, 20);
}

// Language Selector
function initializeLanguageSelector() {
    const languageSelect = document.querySelector('.language-selector select');
    
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            const selectedLanguage = this.value;
            console.log(`Language changed to: ${selectedLanguage}`);
            
            // Language switching logic can be implemented here
            showNotification(`Language changed to ${selectedLanguage}`, 'success');
        });
    }
}

// Initialize language selector
initializeLanguageSelector();

// Export functions for global access
window.navigateToPage = navigateToPage;
window.showModal = showModal;
window.hideModal = hideModal;
window.showNotification = showNotification;

console.log('Admin dashboard JavaScript loaded and ready');
