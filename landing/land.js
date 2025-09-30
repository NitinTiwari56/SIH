// Kerala Health Records - Admin Portal JavaScript

document.addEventListener('DOMContentLoaded', function () {
  console.log('Admin portal initialized');

  // Initialize all components
  initializeSidebar();
  initializeNavigation();
  initializeSearch();
  initializeNotifications();
  initializeStickyHeader();
  initializeCharts();
  initializeLanguageSelector();
  initializeDataTables();
  initializeModals();
  initializeCardButtons();
  initializeNavigation();
});

// Sidebar functionality
function initializeSidebar() {
  const sidebarToggle = document.querySelector('.sidebar-toggle');
  const sidebar = document.querySelector('.admin-sidebar');
  const mainContent = document.querySelector('.admin-main-content');

  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', function () {
      sidebar.classList.toggle('sidebar-open');
      mainContent.classList.toggle('sidebar-open');
    });
  }

  // Close sidebar when clicking outside on mobile
  document.addEventListener('click', function (e) {
    if (window.innerWidth <= 1024) {
      if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
        sidebar.classList.remove('sidebar-open');
        mainContent.classList.remove('sidebar-open');
      }
    }
  });
}

// Navigation functionality
function initializeNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const contentSections = document.querySelectorAll('.content-section');
  const pageTitle = document.getElementById('page-title');

  navLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      const targetSection = this.getAttribute('data-section');

      // Update active nav item
      navLinks.forEach((nav) => nav.parentElement.classList.remove('active'));
      this.parentElement.classList.add('active');

      // Show target section
      contentSections.forEach((section) => {
        section.classList.remove('active');
      });

      const targetElement = document.getElementById(targetSection + '-section');
      if (targetElement) {
        targetElement.classList.add('active');

        // Update page title
        const sectionTitles = {
          dashboard: 'Dashboard Overview',
          workers: 'Worker Management',
          doctors: 'Doctor Management',
          records: 'Health Records',
          centers: 'Health Centers',
          reports: 'Reports & Analytics',
          settings: 'System Settings',
        };

        if (pageTitle && sectionTitles[targetSection]) {
          pageTitle.textContent = sectionTitles[targetSection];
        }
      }
    });
  });
}

// Search functionality
function initializeSearch() {
  const searchInputs = document.querySelectorAll(
    '.search-input, .search-box input'
  );

  searchInputs.forEach((input) => {
    input.addEventListener('input', function () {
      const searchTerm = this.value.toLowerCase();
      const table = this.closest('.data-table')?.querySelector('tbody');

      if (table) {
        const rows = table.querySelectorAll('tr');
        rows.forEach((row) => {
          const text = row.textContent.toLowerCase();
          row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
      }
    });
  });

  // Initialize search tabs functionality
  initializeSearchTabs();

  // Initialize FAQ functionality
  initializeFAQ();

  // Initialize SDG popup functionality
  initializeSDGPopup();

  // Initialize language manager after a short delay to ensure it loads
  setTimeout(() => {
    if (window.languageManager) {
      console.log('Language manager initialized');
    }
  }, 100);
}

// Search tabs functionality
function initializeSearchTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  const pinCodeInput = document.getElementById('pinCode');
  const searchByPinBtn = document.getElementById('searchByPin');

  // Tab switching functionality
  tabButtons.forEach((button) => {
    button.addEventListener('click', function () {
      const targetTab = this.getAttribute('data-tab');

      // Remove active class from all buttons and contents
      tabButtons.forEach((btn) => btn.classList.remove('active'));
      tabContents.forEach((content) => content.classList.remove('active'));

      // Add active class to clicked button and corresponding content
      this.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });

  // PIN code input validation
  if (pinCodeInput) {
    pinCodeInput.addEventListener('input', function () {
      // Only allow numbers
      this.value = this.value.replace(/[^0-9]/g, '');

      // Limit to 6 digits
      if (this.value.length > 6) {
        this.value = this.value.slice(0, 6);
      }
    });

    pinCodeInput.addEventListener('keypress', function (e) {
      // Only allow numbers
      if (
        !/[0-9]/.test(e.key) &&
        !['Backspace', 'Delete', 'Tab', 'Enter'].includes(e.key)
      ) {
        e.preventDefault();
      }
    });
  }

  // PIN code search functionality
  if (searchByPinBtn) {
    searchByPinBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const pinCode = pinCodeInput.value.trim();

      if (pinCode.length === 6) {
        searchHealthCentersByPin(pinCode);
      } else {
        alert('Please enter a valid 6-digit PIN code');
        pinCodeInput.focus();
      }
    });
  }
}

// Search health centers by PIN code
function searchHealthCentersByPin(pinCode) {
  console.log('Searching health centers for PIN code:', pinCode);

  // Sample health centers data for different PIN codes
  const healthCentersData = {
    695001: [
      {
        name: 'Thiruvananthapuram Medical College',
        type: 'District Hospital',
        distance: '2.5 km',
      },
      {
        name: 'Primary Health Center, Thycaud',
        type: 'Primary Health Center',
        distance: '1.2 km',
      },
      {
        name: 'Community Health Center, Pettah',
        type: 'Community Health Center',
        distance: '3.1 km',
      },
    ],
    682001: [
      {
        name: 'Ernakulam General Hospital',
        type: 'District Hospital',
        distance: '1.8 km',
      },
      {
        name: 'Primary Health Center, Fort Kochi',
        type: 'Primary Health Center',
        distance: '2.3 km',
      },
      {
        name: 'Specialty Clinic, MG Road',
        type: 'Specialty Clinic',
        distance: '0.9 km',
      },
    ],
    673001: [
      {
        name: 'Kozhikode Medical College',
        type: 'District Hospital',
        distance: '3.2 km',
      },
      {
        name: 'Primary Health Center, Beach Road',
        type: 'Primary Health Center',
        distance: '1.5 km',
      },
      {
        name: 'Community Health Center, Mavoor',
        type: 'Community Health Center',
        distance: '4.1 km',
      },
    ],
    680001: [
      {
        name: 'Thrissur Medical College',
        type: 'District Hospital',
        distance: '2.8 km',
      },
      {
        name: 'Primary Health Center, Round',
        type: 'Primary Health Center',
        distance: '1.1 km',
      },
      {
        name: 'Specialty Clinic, Sakthan Thampuran',
        type: 'Specialty Clinic',
        distance: '2.0 km',
      },
    ],
  };

  const centers = healthCentersData[pinCode] || [
    {
      name: 'No health centers found for this PIN code',
      type: 'N/A',
      distance: 'N/A',
    },
  ];

  displaySearchResults(centers, `Health Centers near PIN Code ${pinCode}`);
}

// Display search results
function displaySearchResults(centers, title) {
  // Create results container if it doesn't exist
  let resultsContainer = document.querySelector('.search-results');
  if (!resultsContainer) {
    resultsContainer = document.createElement('div');
    resultsContainer.className = 'search-results';
    resultsContainer.style.cssText = `
            margin-top: 30px;
            padding: 20px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            border: 1px solid #e2e8f0;
        `;

    const searchContent = document.querySelector('.search-content');
    searchContent.appendChild(resultsContainer);
  }

  // Clear previous results
  resultsContainer.innerHTML = '';

  // Add title
  const titleElement = document.createElement('h3');
  titleElement.textContent = title;
  titleElement.style.cssText = `
        color: #017e7e;
        margin-bottom: 20px;
        font-size: 18px;
        font-weight: 600;
    `;
  resultsContainer.appendChild(titleElement);

  // Add centers
  centers.forEach((center) => {
    const centerElement = document.createElement('div');
    centerElement.className = 'health-center-card';
    centerElement.style.cssText = `
            padding: 15px;
            margin-bottom: 15px;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            background: #f8fafc;
            transition: all 0.3s ease;
        `;

    centerElement.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                <h4 style="color: #1e293b; margin: 0; font-size: 16px; font-weight: 600;">${center.name}</h4>
                <span style="background: #017e7e; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">${center.type}</span>
            </div>
            <p style="color: #64748b; margin: 0; font-size: 14px;">Distance: ${center.distance}</p>
        `;

    centerElement.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-2px)';
      this.style.boxShadow = '0 4px 12px rgba(1, 126, 126, 0.15)';
    });

    centerElement.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = 'none';
    });

    resultsContainer.appendChild(centerElement);
  });

  // Scroll to results
  resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// FAQ functionality
function initializeFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  const faqTabs = document.querySelectorAll('.faq-tab');

  // Initialize with only General questions visible
  faqItems.forEach((item) => {
    const itemCategory = item.getAttribute('data-category');
    if (itemCategory === 'general') {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });

  // FAQ item click functionality
  faqItems.forEach((item) => {
    item.addEventListener('click', function () {
      // Close all other FAQ items
      faqItems.forEach((otherItem) => {
        if (otherItem !== this) {
          otherItem.classList.remove('active');
        }
      });

      // Toggle current item
      this.classList.toggle('active');
    });
  });

  // FAQ tab filtering functionality
  faqTabs.forEach((tab) => {
    tab.addEventListener('click', function () {
      const category = this.textContent.toLowerCase().replace(' ', '-');

      // Update active tab
      faqTabs.forEach((t) => t.classList.remove('active'));
      this.classList.add('active');

      // Filter FAQ items
      faqItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');

        if (itemCategory === category) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
          item.classList.remove('active'); // Close filtered items
        }
      });
    });
  });
}

// SDG Popup functionality
function initializeSDGPopup() {
  const sdgBtn = document.getElementById('sdgImpactBtn');
  const sdgPopup = document.getElementById('sdgPopup');
  const closeBtn = document.getElementById('closeSdgPopup');

  if (sdgBtn && sdgPopup) {
    // Open popup
    sdgBtn.addEventListener('click', function (e) {
      e.preventDefault();
      sdgPopup.classList.add('active');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });

    // Close popup
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        sdgPopup.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
      });
    }

    // Close popup when clicking outside
    sdgPopup.addEventListener('click', function (e) {
      if (e.target === sdgPopup) {
        sdgPopup.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
      }
    });

    // Close popup with Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sdgPopup.classList.contains('active')) {
        sdgPopup.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
      }
    });
  }
}

// Notifications functionality
function initializeNotifications() {
  const notificationBtn = document.querySelector('.notification-btn');
  const notificationCount = document.querySelector('.notification-count');

  if (notificationBtn) {
    notificationBtn.addEventListener('click', function () {
      showNotifications();
    });
  }
}

function showNotifications() {
  const notifications = [
    {
      type: 'info',
      message: 'New worker registered: Ansh Kumar',
      time: '2 min ago',
    },
    {
      type: 'success',
      message: 'Health record updated successfully',
      time: '15 min ago',
    },
    {
      type: 'warning',
      message: 'System backup in progress',
      time: '1 hour ago',
    },
    {
      type: 'error',
      message: 'Failed to sync with external API',
      time: '2 hours ago',
    },
    {
      type: 'info',
      message: 'Dr. Sumitra Nair logged in',
      time: '3 hours ago',
    },
  ];

  // Create notification modal
  const modal = document.createElement('div');
  modal.className = 'notification-modal';
  modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Notifications</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                ${notifications
                  .map(
                    (notif) => `
                    <div class="notification-item ${notif.type}">
                        <div class="notification-icon">
                            <i class="fas fa-${getNotificationIcon(
                              notif.type
                            )}"></i>
                        </div>
                        <div class="notification-content">
                            <p>${notif.message}</p>
                            <span class="notification-time">${notif.time}</span>
                        </div>
                    </div>
                `
                  )
                  .join('')}
            </div>
        </div>
    `;

  document.body.appendChild(modal);

  // Close modal functionality
  modal.querySelector('.close-btn').addEventListener('click', () => {
    modal.remove();
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

function getNotificationIcon(type) {
  const icons = {
    info: 'info-circle',
    success: 'check-circle',
    warning: 'exclamation-triangle',
    error: 'times-circle',
  };
  return icons[type] || 'info-circle';
}

// Charts functionality
function initializeCharts() {
  // Initialize worker registration chart
  const workerChart = document.getElementById('workerChart');
  if (workerChart) {
    createWorkerChart(workerChart);
  }

  // Initialize health status chart
  const healthChart = document.getElementById('healthChart');
  if (healthChart) {
    createHealthChart(healthChart);
  }
}

function createWorkerChart(canvas) {
  const ctx = canvas.getContext('2d');
  const data = [120, 150, 180, 200, 220, 250]; // Sample data
  const labels = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Simple bar chart implementation
  const maxValue = Math.max(...data);
  const barWidth = (canvas.width / data.length) * 0.8;
  const barSpacing = (canvas.width / data.length) * 0.2;

  ctx.fillStyle = '#3b82f6';
  data.forEach((value, index) => {
    const barHeight = (value / maxValue) * (canvas.height - 40);
    const x = index * (barWidth + barSpacing) + barSpacing / 2;
    const y = canvas.height - barHeight - 20;

    ctx.fillRect(x, y, barWidth, barHeight);

    // Add labels
    ctx.fillStyle = '#64748b';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(labels[index], x + barWidth / 2, canvas.height - 5);
    ctx.fillText(value.toString(), x + barWidth / 2, y - 5);
    ctx.fillStyle = '#3b82f6';
  });
}

function createHealthChart(canvas) {
  const ctx = canvas.getContext('2d');
  const data = [
    { label: 'Healthy', value: 65, color: '#10b981' },
    { label: 'Minor Issues', value: 20, color: '#f59e0b' },
    { label: 'Serious Issues', value: 10, color: '#ef4444' },
    { label: 'Critical', value: 5, color: '#dc2626' },
  ];

  // Simple pie chart implementation
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = Math.min(centerX, centerY) - 20;

  let currentAngle = 0;
  const total = data.reduce((sum, item) => sum + item.value, 0);

  data.forEach((item, index) => {
    const sliceAngle = (item.value / total) * 2 * Math.PI;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
    ctx.closePath();
    ctx.fillStyle = item.color;
    ctx.fill();

    // Add labels
    const labelAngle = currentAngle + sliceAngle / 2;
    const labelX = centerX + Math.cos(labelAngle) * (radius + 30);
    const labelY = centerY + Math.sin(labelAngle) * (radius + 30);

    ctx.fillStyle = '#1e293b';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(item.label, labelX, labelY);
    ctx.fillText(item.value + '%', labelX, labelY + 15);

    currentAngle += sliceAngle;
  });
}

// Language selector functionality
function initializeLanguageSelector() {
  const languageSelect = document.getElementById('language');

  if (languageSelect) {
    languageSelect.addEventListener('change', function () {
      const selectedLanguage = this.value;
      console.log('Language changed to:', selectedLanguage);

      // Here you would implement actual language switching
      switch (selectedLanguage) {
        case 'ml':
          showLanguageAlert('മലയാളം ഭാഷ തിരഞ്ഞെടുത്തു');
          break;
        case 'hi':
          showLanguageAlert('हिन्दी भाषा चुनी गई');
          break;
        default:
          showLanguageAlert('English language selected');
      }
    });
  }
}

function showLanguageAlert(message) {
  // Create a toast notification instead of alert
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #3b82f6;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Data tables functionality
function initializeDataTables() {
  const tableRows = document.querySelectorAll('.data-table-content tbody tr');

  tableRows.forEach((row) => {
    const actionButtons = row.querySelectorAll('.btn-icon');

    actionButtons.forEach((button) => {
      button.addEventListener('click', function (e) {
        e.stopPropagation();
        const action = this.getAttribute('title');
        const workerId = row.querySelector('td:first-child').textContent;

        handleTableAction(action, workerId, row);
      });
    });
  });
}

function handleTableAction(action, workerId, row) {
  switch (action) {
    case 'View Details':
      showWorkerDetails(workerId);
      break;
    case 'Edit':
      editWorker(workerId, row);
      break;
    case 'Delete':
      deleteWorker(workerId, row);
      break;
  }
}

function showWorkerDetails(workerId) {
  // Create modal with worker details
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Worker Details - ${workerId}</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <div class="detail-grid">
                    <div class="detail-item">
                        <label>Name:</label>
                        <span>Ansh Kumar</span>
                    </div>
                    <div class="detail-item">
                        <label>Contact:</label>
                        <span>+91 98765 43210</span>
                    </div>
                    <div class="detail-item">
                        <label>Location:</label>
                        <span>Kochi Construction Site</span>
                    </div>
                    <div class="detail-item">
                        <label>Status:</label>
                        <span class="status-badge active">Active</span>
                    </div>
                    <div class="detail-item">
                        <label>Last Checkup:</label>
                        <span>Dec 8, 2024</span>
                    </div>
                </div>
            </div>
        </div>
    `;

  document.body.appendChild(modal);

  // Close modal functionality
  modal.querySelector('.close-btn').addEventListener('click', () => {
    modal.remove();
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

function editWorker(workerId, row) {
  console.log('Editing worker:', workerId);
  // Implement edit functionality
  showToast('Edit functionality coming soon!');
}

function deleteWorker(workerId, row) {
  if (confirm(`Are you sure you want to delete worker ${workerId}?`)) {
    row.style.opacity = '0.5';
    row.style.pointerEvents = 'none';
    showToast('Worker deleted successfully!');
  }
}

// Modal functionality
function initializeModals() {
  // Add modal styles if not already present
  if (!document.querySelector('#modal-styles')) {
    const style = document.createElement('style');
    style.id = 'modal-styles';
    style.textContent = `
            .modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
            }
            
            .modal-content {
                background: white;
                border-radius: 16px;
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
            }
            
            .modal-header {
                padding: 1.5rem;
                border-bottom: 1px solid #e2e8f0;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .modal-header h3 {
                margin: 0;
                color: #1e293b;
            }
            
            .close-btn {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #64748b;
            }
            
            .modal-body {
                padding: 1.5rem;
            }
            
            .detail-grid {
                display: grid;
                gap: 1rem;
            }
            
            .detail-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0.75rem;
                background: #f8fafc;
                border-radius: 8px;
            }
            
            .detail-item label {
                font-weight: 600;
                color: #1e293b;
            }
            
            .notification-modal .modal-content {
                max-width: 400px;
            }
            
            .notification-item {
                display: flex;
                align-items: center;
                gap: 1rem;
                padding: 1rem;
                border-radius: 8px;
                margin-bottom: 0.5rem;
            }
            
            .notification-item.info {
                background: #e0f2fe;
                border-left: 4px solid #3b82f6;
            }
            
            .notification-item.success {
                background: #dcfce7;
                border-left: 4px solid #10b981;
            }
            
            .notification-item.warning {
                background: #fef3c7;
                border-left: 4px solid #f59e0b;
            }
            
            .notification-item.error {
                background: #fee2e2;
                border-left: 4px solid #ef4444;
            }
            
            .notification-icon {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(255, 255, 255, 0.5);
            }
            
            .notification-content p {
                margin: 0 0 0.25rem 0;
                font-weight: 500;
            }
            
            .notification-time {
                font-size: 0.75rem;
                color: #64748b;
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
    document.head.appendChild(style);
  }
}

// Utility functions
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;

  const colors = {
    info: '#3b82f6',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
  };

  toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Navigation functions for landing page
function navigateToDashboard() {
  window.location.href = 'adminDashboard.html';
}

function manageWorkers() {
  window.location.href = 'adminDashboard.html#workers';
}

function manageDoctors() {
  window.location.href = 'adminDashboard.html#doctors';
}

function viewReports() {
  window.location.href = 'adminDashboard.html#reports';
}

function systemSettings() {
  window.location.href = 'adminDashboard.html#settings';
}

function viewLogs() {
  showToast('System logs functionality coming soon!');
}

// Scroll functionality
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
}

// Show/hide scroll to top button based on scroll position
function toggleScrollToTop() {
  const scrollToTopBtn = document.getElementById('scrollToTop');
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.add('show');
  } else {
    scrollToTopBtn.classList.remove('show');
  }
}

// Update scroll progress indicator
function updateScrollProgress() {
  const scrollProgress = document.getElementById('scrollProgress');
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  scrollProgress.style.width = scrollPercent + '%';
}

// Initialize scroll features
document.addEventListener('DOMContentLoaded', function () {
  // Add scroll event listeners
  window.addEventListener('scroll', function () {
    toggleScrollToTop();
    updateScrollProgress();
  });

  // Initialize scroll progress
  updateScrollProgress();
});

// Test function removed - no longer needed

// Sticky Header Functionality
function initializeStickyHeader() {
  const mainHeader = document.querySelector('.main-header');
  const topHeader = document.querySelector('.top-header');
  
  if (!mainHeader || !topHeader) return;
  
  let isSticky = false;
  let ticking = false;
  
  function updateStickyHeader() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const topHeaderHeight = topHeader.offsetHeight;
    const threshold = topHeaderHeight;
    
    if (scrollTop > threshold && !isSticky) {
      mainHeader.classList.add('sticky');
      isSticky = true;
    } else if (scrollTop <= threshold && isSticky) {
      mainHeader.classList.remove('sticky');
      isSticky = false;
    }
    
    ticking = false;
  }
  
  function handleScroll() {
    if (!ticking) {
      requestAnimationFrame(updateStickyHeader);
      ticking = true;
    }
  }
  
  window.addEventListener('scroll', handleScroll, { passive: true });
}

// Card Button Functionality
function initializeCardButtons() {
  // Register Now button
  const registerBtn = document.querySelector('.step-card:nth-child(1) .btn-primary');
  if (registerBtn) {
    registerBtn.addEventListener('click', function() {
      // Redirect to login page
      window.location.href = '../login/login.html';
    });
  }

  // Download App button
  const downloadBtn = document.querySelector('.step-card:nth-child(2) .btn-primary');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function() {
      // Show app download information
      showAppDownloadModal();
    });
  }

  // Health Alerts button
  const alertsBtn = document.querySelector('.step-card:nth-child(3) .btn-primary');
  if (alertsBtn) {
    alertsBtn.addEventListener('click', function() {
      // Show health alerts information
      showHealthAlertsModal();
    });
  }
}

// App Download Modal
function showAppDownloadModal() {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h3>Download Mobile Health App</h3>
        <button class="modal-close">&times;</button>
      </div>
      <div class="modal-body">
        <div class="app-download-info">
          <div class="app-icon">
            <i class="fas fa-mobile-alt"></i>
          </div>
          <h4>SEHAT Mobile App</h4>
          <p>Access your health records, emergency alerts, and health services on-the-go</p>
          <div class="download-buttons">
            <a href="#" class="download-btn android">
              <i class="fab fa-google-play"></i>
              <span>Download for Android</span>
            </a>
            <a href="#" class="download-btn ios">
              <i class="fab fa-apple"></i>
              <span>Download for iOS</span>
            </a>
          </div>
          <p class="coming-soon">Coming Soon - Available in all app stores</p>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Close modal functionality
  modal.querySelector('.modal-close').addEventListener('click', () => {
    document.body.removeChild(modal);
  });
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      document.body.removeChild(modal);
    }
  });
}

// Health Alerts Modal
function showHealthAlertsModal() {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h3>Health Alerts & Notifications</h3>
        <button class="modal-close">&times;</button>
      </div>
      <div class="modal-body">
        <div class="alerts-info">
          <div class="alert-icon">
            <i class="fas fa-bell"></i>
          </div>
          <h4>Stay Informed</h4>
          <p>Get real-time health alerts and important notifications</p>
          <div class="alert-features">
            <div class="feature-item">
              <i class="fas fa-virus"></i>
              <span>Disease outbreak alerts</span>
            </div>
            <div class="feature-item">
              <i class="fas fa-calendar-check"></i>
              <span>Vaccination reminders</span>
            </div>
            <div class="feature-item">
              <i class="fas fa-ambulance"></i>
              <span>Emergency health notifications</span>
            </div>
            <div class="feature-item">
              <i class="fas fa-shield-alt"></i>
              <span>Preventive health tips</span>
            </div>
          </div>
          <div class="alert-actions">
            <button class="btn btn-primary">Subscribe to Alerts</button>
            <button class="btn btn-secondary">View Current Alerts</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Close modal functionality
  modal.querySelector('.modal-close').addEventListener('click', () => {
    document.body.removeChild(modal);
  });
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      document.body.removeChild(modal);
    }
  });
}

// Navigation functionality
function initializeNavigation() {
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        // Calculate offset for sticky header
        const headerHeight = document.querySelector('.main-header').offsetHeight;
        const topHeaderHeight = document.querySelector('.top-header').offsetHeight;
        const totalOffset = headerHeight + topHeaderHeight + 20; // 20px extra spacing
        
        const targetPosition = targetSection.offsetTop - totalOffset;
        
        // Smooth scroll to target
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Add visual feedback
        this.style.color = '#017e7e';
        setTimeout(() => {
          this.style.color = '';
        }, 1000);
      }
    });
  });
}

// Export functions for global access
window.navigateToDashboard = navigateToDashboard;
window.manageWorkers = manageWorkers;
window.manageDoctors = manageDoctors;
window.viewReports = viewReports;
window.systemSettings = systemSettings;
window.initializeNavigation = initializeNavigation;
window.viewLogs = viewLogs;
window.scrollToTop = scrollToTop;
// testContentChange function removed
