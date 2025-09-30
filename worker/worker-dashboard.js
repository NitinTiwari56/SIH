// Worker Dashboard JavaScript

console.log('=== Worker Dashboard JavaScript Loading ===');
alert('JavaScript is loading! Check console for details.');

// ============ API Configuration ============
const API_BASE_URL = 'https://api.keralahealthrecords.com'; // Replace with actual API URL
const API_ENDPOINTS = {
  workerProfile: '/api/worker/profile',
  healthStatus: '/api/worker/health-status',
  appointments: '/api/worker/appointments',
  medicalRecords: '/api/worker/medical-records',
  notifications: '/api/worker/notifications',
  healthcareProviders: '/api/healthcare/providers',
  doctors: '/api/healthcare/doctors',
  appointmentSlots: '/api/healthcare/appointment-slots',
  bookAppointment: '/api/healthcare/book-appointment',
  updateWorker: '/api/worker/update',
};

// ============ API Utility Functions ============
async function apiCall(endpoint, method = 'GET', data = null) {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const options = {
      method: method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getAuthToken()}`, // Get from localStorage or session
      },
    };

    if (data && method !== 'GET') {
      options.body = JSON.stringify(data);
    }

    console.log(`API Call: ${method} ${url}`, data);
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log(`API Response:`, result);
    return result;
  } catch (error) {
    console.error(`API Error for ${endpoint}:`, error);
    // Return fallback data or show error message
    return getFallbackData(endpoint);
  }
}
// coursal
const images = [
  '../assets/ad1.jpg',
  '../assets/ad2.jpg',
  '../assets/ad3.jpg',
  '../assets/ad4.jpg',
];

let index = 0;
const slide = document.getElementById('slide');

// Show first image
slide.src = images[index];

// Change image every 3 seconds
setInterval(() => {
  index = (index + 1) % images.length;
  slide.src = images[index];
}, 3000);

function getAuthToken() {
  // Get authentication token from localStorage or session
  return localStorage.getItem('authToken') || 'demo-token';
}

function getFallbackData(endpoint) {
  // Return fallback data when API fails
  const fallbackData = {
    '/api/worker/profile': {
      fullName: 'Ansh Kumar',
      workerId: 'KL2024-MW-00123',
      age: 28,
      gender: 'Male',
      bloodGroup: 'O+',
      maritalStatus: 'Married',
      mobile: '+91 98765 43210',
      emergencyContact: '+91 87654 32109',
      address: 'Worker Camp, Kochi Construction Site',
      homeState: 'Bihar',
      jobRole: 'Construction Worker',
      workSite: 'Kochi Construction Site',
      startDate: '2024-01-15',
      contractor: 'ABC Construction Ltd.',
      workHours: '8:00 AM - 5:00 PM',
      safetyTraining: 'Completed (Nov 2024)',
      allergies: 'None known',
      chronicConditions: 'None',
      currentStatus: 'Healthy',
      lastCheckup: '2024-12-08',
      nextAppointment: '2024-12-28',
      vaccinationStatus: 'Up to Date',
    },
    '/api/worker/health-status': {
      status: 'Healthy',
      lastCheckup: '2024-12-08',
      daysSinceLastCheckup: 15,
      issues: [],
    },
    '/api/worker/appointments': {
      nextAppointment: {
        date: '2024-12-28',
        type: 'Routine Health Checkup',
        daysUntil: 5,
      },
    },
    '/api/worker/medical-records': [],
    '/api/worker/notifications': [],
    '/api/healthcare/providers': [
      { value: 'primary', label: 'Primary Health Center' },
      { value: 'community', label: 'Community Health Center' },
      { value: 'district', label: 'District Hospital' },
      { value: 'specialty', label: 'Specialty Clinic' },
    ],
    '/api/healthcare/doctors': [
      { value: 'dr1', label: 'Dr. സുമിത്ര നായർ (General Physician)' },
      { value: 'dr2', label: 'Dr. Rajesh Kumar (Occupational Health)' },
      { value: 'dr3', label: 'Dr. Priya Sharma (Internal Medicine)' },
      { value: 'dr4', label: 'Dr. Anil Menon (Pulmonology)' },
    ],
    '/api/healthcare/appointment-slots': [
      { value: '09:00-10:00', label: '09:00 AM - 10:00 AM' },
      { value: '10:00-11:00', label: '10:00 AM - 11:00 AM' },
      { value: '11:00-12:00', label: '11:00 AM - 12:00 PM' },
      { value: '14:00-15:00', label: '02:00 PM - 03:00 PM' },
      { value: '15:00-16:00', label: '03:00 PM - 04:00 PM' },
      { value: '16:00-17:00', label: '04:00 PM - 05:00 PM' },
    ],
  };

  return fallbackData[endpoint] || null;
}

// Global popup functions (available immediately)
function openPopup(popupId) {
  console.log('Attempting to open popup:', popupId);
  const popup = document.getElementById(popupId);
  console.log('Popup element found:', !!popup);

  if (popup) {
    popup.classList.add('active');
    popup.style.display = 'flex'; // Ensure it's visible
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    console.log('Popup opened successfully');

    // Populate data based on popup type
    if (popupId === 'notificationPopup') {
      populateNotifications();
    } else if (popupId === 'bookCheckupPopup') {
      populatePatientInfo();
    } else if (popupId === 'viewRecordPopup') {
      console.log(
        'Opening viewRecordPopup, calling populateRecentHealthRecords'
      );
      populateRecentHealthRecords();
    } else if (popupId === 'migrantWorkerPopup') {
      // Data is already static in HTML
    }
  } else {
    console.error('Popup not found:', popupId);
  }
}

function closePopup(popupId) {
  console.log('Attempting to close popup:', popupId);
  const popup = document.getElementById(popupId);
  if (popup) {
    popup.classList.remove('active');
    popup.style.display = 'none'; // Ensure it's hidden
    document.body.style.overflow = 'auto'; // Restore scrolling
    console.log('Popup closed successfully');
  } else {
    console.error('Popup not found for closing:', popupId);
  }
}

// Dynamic data variables (will be populated from API)
let workerProfile = null;
let healthStatus = null;
let appointments = null;
let medicalRecords = [];
let notifications = [];
let healthcareProviders = [];
let doctors = [];
let appointmentSlots = [];

// Legacy variables for backward compatibility
let sampleNotifications = [];
let patientData = {};
let healthRecords = [];

// ============ Data Loading Functions ============

async function loadWorkerProfile() {
  console.log('Loading worker profile...');
  try {
    workerProfile = await apiCall(API_ENDPOINTS.workerProfile);

    // Update patient data for backward compatibility
    patientData = {
      name: workerProfile.fullName,
      workerId: workerProfile.workerId,
      age: `${workerProfile.age} years`,
      contact: workerProfile.mobile,
      bloodGroup: workerProfile.bloodGroup,
      allergies: workerProfile.allergies,
      chronicConditions: workerProfile.chronicConditions,
    };

    // Update UI elements
    updateWorkerProfileUI();
    console.log('Worker profile loaded successfully');
  } catch (error) {
    console.error('Error loading worker profile:', error);
  }
}

async function loadHealthStatus() {
  console.log('Loading health status...');
  try {
    healthStatus = await apiCall(API_ENDPOINTS.healthStatus);
    updateHealthStatusUI();
    console.log('Health status loaded successfully');
  } catch (error) {
    console.error('Error loading health status:', error);
  }
}

async function loadAppointments() {
  console.log('Loading appointments...');
  try {
    appointments = await apiCall(API_ENDPOINTS.appointments);
    updateAppointmentsUI();
    console.log('Appointments loaded successfully');
  } catch (error) {
    console.error('Error loading appointments:', error);
  }
}

async function loadMedicalRecords() {
  console.log('Loading medical records...');
  try {
    medicalRecords = await apiCall(API_ENDPOINTS.medicalRecords);

    // Update healthRecords for backward compatibility
    healthRecords = medicalRecords.map((record) => ({
      id: record.id,
      date: formatDate(record.date),
      type: record.type,
      doctor: record.doctor,
      diagnosis: record.diagnosis,
      treatment: record.treatment,
      vitalSigns: record.vitalSigns,
      notes: record.notes,
      status: record.status,
      icon: getRecordIcon(record.type),
    }));

    updateMedicalRecordsUI();
    console.log('Medical records loaded successfully');
  } catch (error) {
    console.error('Error loading medical records:', error);
  }
}

async function loadNotifications() {
  console.log('Loading notifications...');
  try {
    notifications = await apiCall(API_ENDPOINTS.notifications);

    // Update sampleNotifications for backward compatibility
    sampleNotifications = notifications.map((notification) => ({
      id: notification.id,
      icon: notification.icon,
      title: notification.title,
      message: notification.message,
      time: notification.time,
      type: notification.type,
    }));

    updateNotificationsUI();
    console.log('Notifications loaded successfully');
  } catch (error) {
    console.error('Error loading notifications:', error);
  }
}

async function loadHealthcareProviders() {
  console.log('Loading healthcare providers...');
  try {
    healthcareProviders = await apiCall(API_ENDPOINTS.healthcareProviders);
    updateHealthcareProvidersUI();
    console.log('Healthcare providers loaded successfully');
  } catch (error) {
    console.error('Error loading healthcare providers:', error);
  }
}

async function loadDoctors() {
  console.log('Loading doctors...');
  try {
    doctors = await apiCall(API_ENDPOINTS.doctors);
    updateDoctorsUI();
    console.log('Doctors loaded successfully');
  } catch (error) {
    console.error('Error loading doctors:', error);
  }
}

async function loadAppointmentSlots() {
  console.log('Loading appointment slots...');
  try {
    appointmentSlots = await apiCall(API_ENDPOINTS.appointmentSlots);
    updateAppointmentSlotsUI();
    console.log('Appointment slots loaded successfully');
  } catch (error) {
    console.error('Error loading appointment slots:', error);
  }
}

// ============ UI Update Functions ============

function updateWorkerProfileUI() {
  if (!workerProfile) return;

  // Update header user info
  const userNameElement = document.querySelector('.user-name');
  if (userNameElement) {
    userNameElement.textContent = workerProfile.fullName.split(' ')[0];
  }

  // Update welcome section
  const welcomeTitle = document.querySelector('.welcome-content h2');
  if (welcomeTitle) {
    welcomeTitle.textContent = `Welcome, ${workerProfile.fullName}`;
  }

  const workerIdElement = document.querySelector('.welcome-content p');
  if (workerIdElement) {
    workerIdElement.textContent = `Worker ID: ${workerProfile.workerId} ${workerProfile.workSite}`;
  }

  // Update migrant worker popup
  updateMigrantWorkerPopup();
}

function updateHealthStatusUI() {
  if (!healthStatus) return;

  const statusMain = document.querySelector('.status-main');
  const statusDetail = document.querySelector('.status-detail');
  const statusBtn = document.querySelector('.status-btn');

  if (statusMain) {
    statusMain.textContent = healthStatus.status;
  }

  if (statusDetail) {
    statusDetail.textContent = `Last checkup: ${healthStatus.daysSinceLastCheckup} days ago`;
  }

  if (statusBtn) {
    statusBtn.textContent =
      healthStatus.issues.length > 0
        ? `${healthStatus.issues.length} Issues Found`
        : 'No Issues Found';
  }
}

function updateAppointmentsUI() {
  if (!appointments || !appointments.nextAppointment) return;

  const appointmentDate = document.querySelector('.appointment-date');
  const appointmentType = document.querySelector('.appointment-type');
  const countdown = document.querySelector('.countdown span:last-child');

  if (appointmentDate) {
    appointmentDate.textContent = formatDateShort(
      appointments.nextAppointment.date
    );
  }

  if (appointmentType) {
    appointmentType.textContent = appointments.nextAppointment.type;
  }

  if (countdown) {
    countdown.textContent = `In ${appointments.nextAppointment.daysUntil} days`;
  }
}

function updateMedicalRecordsUI() {
  // This will be handled by the existing showRecentRecords and showAllRecords functions
  // which use the healthRecords array that gets updated in loadMedicalRecords
}

function updateNotificationsUI() {
  // This will be handled by the existing populateNotifications function
  // which uses the sampleNotifications array that gets updated in loadNotifications
}

function updateHealthcareProvidersUI() {
  if (!healthcareProviders.length) return;

  const healthProviderSelect = document.getElementById('healthProvider');
  if (healthProviderSelect) {
    // Clear existing options except the first one
    while (healthProviderSelect.children.length > 1) {
      healthProviderSelect.removeChild(healthProviderSelect.lastChild);
    }

    // Add new options
    healthcareProviders.forEach((provider) => {
      const option = document.createElement('option');
      option.value = provider.value;
      option.textContent = provider.label;
      healthProviderSelect.appendChild(option);
    });
  }
}

function updateDoctorsUI() {
  if (!doctors.length) return;

  const doctorSelect = document.getElementById('doctor');
  if (doctorSelect) {
    // Clear existing options except the first one
    while (doctorSelect.children.length > 1) {
      doctorSelect.removeChild(doctorSelect.lastChild);
    }

    // Add new options
    doctors.forEach((doctor) => {
      const option = document.createElement('option');
      option.value = doctor.value;
      option.textContent = doctor.label;
      doctorSelect.appendChild(option);
    });
  }
}

function updateAppointmentSlotsUI() {
  if (!appointmentSlots.length) return;

  const timeSlotSelect = document.getElementById('timeSlot');
  if (timeSlotSelect) {
    // Clear existing options except the first one
    while (timeSlotSelect.children.length > 1) {
      timeSlotSelect.removeChild(timeSlotSelect.lastChild);
    }

    // Add new options
    appointmentSlots.forEach((slot) => {
      const option = document.createElement('option');
      option.value = slot.value;
      option.textContent = slot.label;
      timeSlotSelect.appendChild(option);
    });
  }
}

function updateMigrantWorkerPopup() {
  if (!workerProfile) return;

  // Update all the detail elements in the migrant worker popup
  const elements = {
    workerName: workerProfile.fullName,
    workerRole: workerProfile.jobRole,
    workerId: `ID: ${workerProfile.workerId}`,
    fullName: workerProfile.fullName,
    dateOfBirth: formatDateLong(workerProfile.startDate),
    age: `${workerProfile.age} years`,
    gender: workerProfile.gender,
    bloodGroup: workerProfile.bloodGroup,
    maritalStatus: workerProfile.maritalStatus,
    mobile: workerProfile.mobile,
    emergencyContact: `${workerProfile.emergencyContact} (Wife)`,
    address: workerProfile.address,
    homeState: workerProfile.homeState,
    jobRole: workerProfile.jobRole,
    workSite: workerProfile.workSite,
    startDate: formatDateLong(workerProfile.startDate),
    contractor: workerProfile.contractor,
    workHours: workerProfile.workHours,
    safetyTraining: workerProfile.safetyTraining,
    currentStatus: workerProfile.currentStatus,
    lastCheckup: formatDateShort(workerProfile.lastCheckup),
    nextAppointment: formatDateShort(workerProfile.nextAppointment),
    vaccinationStatus: workerProfile.vaccinationStatus,
    allergies: workerProfile.allergies,
    chronicConditions: workerProfile.chronicConditions,
  };

  Object.entries(elements).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = value;
    }
  });
}

// ============ Utility Functions ============

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatDateShort(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

function formatDateLong(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function getRecordIcon(type) {
  const iconMap = {
    'General Checkup': '❤️',
    'Occupational Health Assessment': '🏗️',
    'Vaccination Update': '💉',
    'Minor Injury Treatment': '🩹',
    'Pre-employment Medical': '✅',
    'Emergency Visit': '🚨',
    'Follow-up': '🔄',
  };
  return iconMap[type] || '📋';
}

// ============ Main Data Loading Function ============

async function loadAllData() {
  console.log('Loading all data from APIs...');

  try {
    // Load all data in parallel for better performance
    await Promise.all([
      loadWorkerProfile(),
      loadHealthStatus(),
      loadAppointments(),
      loadMedicalRecords(),
      loadNotifications(),
      loadHealthcareProviders(),
      loadDoctors(),
      loadAppointmentSlots(),
    ]);

    // Initialize UI after data is loaded
    setTimeout(() => {
      populateRecentHealthRecords();
      populateNotifications();
      updateNotificationCount();
    }, 500);

    console.log('All data loaded successfully');
  } catch (error) {
    console.error('Error loading data:', error);
  }
}

function populateNotifications() {
  const notificationList = document.getElementById('notificationList');
  if (!notificationList) return;

  notificationList.innerHTML = '';

  sampleNotifications.forEach((notification) => {
    const notificationItem = document.createElement('div');
    notificationItem.className = 'notification-item';
    notificationItem.innerHTML = `
            <div class="notification-icon">${notification.icon}</div>
            <div class="notification-content">
                <h5>${notification.title}</h5>
                <p>${notification.message}</p>
                <div class="notification-time">${notification.time}</div>
            </div>
        `;
    notificationList.appendChild(notificationItem);
  });

  // Update notification count
  updateNotificationCount();
}

function updateNotificationCount() {
  const notificationCountElement = document.getElementById('notificationCount');
  if (notificationCountElement) {
    const count = sampleNotifications.length;
    notificationCountElement.textContent = count;

    // Hide badge if no notifications
    if (count === 0) {
      notificationCountElement.style.display = 'none';
    } else {
      notificationCountElement.style.display = 'block';
    }
  }
}

// Function to add a new notification
function addNotification(notification) {
  const newId = Math.max(...sampleNotifications.map((n) => n.id)) + 1;
  notification.id = newId;
  sampleNotifications.unshift(notification); // Add to beginning
  updateNotificationCount();

  // Refresh the notification list if popup is open
  const popup = document.getElementById('notificationPopup');
  if (popup && popup.classList.contains('active')) {
    populateNotifications();
  }
}

// Function to remove a notification
function removeNotification(notificationId) {
  const index = sampleNotifications.findIndex((n) => n.id === notificationId);
  if (index > -1) {
    sampleNotifications.splice(index, 1);
    updateNotificationCount();

    // Refresh the notification list if popup is open
    const popup = document.getElementById('notificationPopup');
    if (popup && popup.classList.contains('active')) {
      populateNotifications();
    }
  }
}

// Function to handle worker photo upload
function uploadWorkerPhoto() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = function (e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        // Update both welcome section and popup photo
        const photoPlaceholders = document.querySelectorAll(
          '.photo-placeholder, .photo-placeholder-large'
        );
        photoPlaceholders.forEach((placeholder) => {
          placeholder.classList.add('has-photo');
          placeholder.innerHTML = `<img src="${e.target.result}" alt="Worker Photo">`;
        });
      };
      reader.readAsDataURL(file);
    }
  };
  input.click();
}

// Function to generate QR code
function generateQRCode(workerId) {
  const qrElement = document.getElementById('workerQRCode');
  if (qrElement) {
    // Create QR code using a simple pattern (simulated QR code)
    const qrSize = 120;
    const moduleSize = 4;
    const modules = Math.floor(qrSize / moduleSize);

    // Create canvas for QR code
    const canvas = document.createElement('canvas');
    canvas.width = qrSize;
    canvas.height = qrSize;
    const ctx = canvas.getContext('2d');

    // Clear canvas
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, qrSize, qrSize);

    // Generate QR-like pattern based on worker ID
    const hash = workerId.split('').reduce((a, b) => {
      a = (a << 5) - a + b.charCodeAt(0);
      return a & a;
    }, 0);

    // Draw QR-like pattern
    ctx.fillStyle = '#000000';
    for (let i = 0; i < modules; i++) {
      for (let j = 0; j < modules; j++) {
        // Create deterministic pattern based on position and hash
        const shouldFill =
          (i * modules + j + hash) % 3 === 0 ||
          (i < 3 && j < 3) || // Top-left corner
          (i < 3 && j >= modules - 3) || // Top-right corner
          (i >= modules - 3 && j < 3) || // Bottom-left corner
          (i === 6 && j < 9) || // Left timing pattern
          (j === 6 && i < 9); // Top timing pattern

        if (shouldFill) {
          ctx.fillRect(j * moduleSize, i * moduleSize, moduleSize, moduleSize);
        }
      }
    }

    // Add corner squares (finder patterns)
    const cornerSize = 7;
    const drawCorner = (x, y) => {
      // Outer square
      ctx.fillStyle = '#000000';
      ctx.fillRect(x, y, cornerSize * moduleSize, cornerSize * moduleSize);
      // Inner white square
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(
        x + moduleSize,
        y + moduleSize,
        5 * moduleSize,
        5 * moduleSize
      );
      // Center black square
      ctx.fillStyle = '#000000';
      ctx.fillRect(
        x + 2 * moduleSize,
        y + 2 * moduleSize,
        3 * moduleSize,
        3 * moduleSize
      );
    };

    // Draw finder patterns at corners
    drawCorner(0, 0);
    drawCorner((modules - 7) * moduleSize, 0);
    drawCorner(0, (modules - 7) * moduleSize);

    // Convert canvas to image and display
    const img = new Image();
    img.onload = function () {
      qrElement.innerHTML = '';
      qrElement.appendChild(img);
    };
    img.src = canvas.toDataURL();
  }
}

function populatePatientInfo() {
  const patientName = document.getElementById('patientName');
  const workerId = document.getElementById('workerId');
  const patientAge = document.getElementById('patientAge');
  const patientContact = document.getElementById('patientContact');

  if (patientName) patientName.textContent = patientData.name;
  if (workerId) workerId.textContent = patientData.workerId;
  if (patientAge) patientAge.textContent = patientData.age;
  if (patientContact) patientContact.textContent = patientData.contact;
}

function populateRecentHealthRecords() {
  console.log('populateRecentHealthRecords called');
  showSingleRecord();
}

function showRecentRecords() {
  const recordsList = document.querySelector('.records-list');
  console.log('showRecentRecords called, recordsList found:', !!recordsList);

  if (!recordsList) {
    console.error('records-list container not found');
    return;
  }

  // Clear existing records
  recordsList.innerHTML = '';
  console.log('Cleared existing records');

  // Get the 3 most recent records
  const recentRecords = healthRecords.slice(0, 3);
  console.log('Recent records:', recentRecords);

  recentRecords.forEach((record, index) => {
    console.log(`Creating record ${index + 1}:`, record.type);
    const recordItem = document.createElement('div');
    recordItem.className = 'record-item';
    recordItem.innerHTML = `
            <span class="record-icon">${record.icon}</span>
            <div class="record-details">
                <h4>${record.type}</h4>
                <p>${record.doctor}</p>
                <span class="record-date">${record.date}</span>
            </div>
            <span class="status-badge ${record.status
              .toLowerCase()
              .replace(' ', '-')}">${record.status}</span>
        `;

    // Add click event to show full record details
    recordItem.addEventListener('click', () => {
      showRecordDetails(record);
    });

    recordsList.appendChild(recordItem);
    console.log(`Added record ${index + 1} to DOM`);
  });

  // Ensure records are visible when populated
  recordsList.style.display = 'block';

  // Update button states
  const showBtn = document.getElementById('showRecordsBtn');
  const hideBtn = document.getElementById('hideRecordsBtn');
  if (showBtn) {
    showBtn.textContent = 'Show All Records';
    showBtn.classList.remove('btn-primary');
    showBtn.classList.add('btn-outline');
  }
  if (hideBtn) {
    hideBtn.textContent = 'Hide Records';
    hideBtn.classList.remove('btn-primary');
    hideBtn.classList.add('btn-secondary');
  }

  console.log('showRecentRecords completed');
}

function showAllRecords() {
  const recordsList = document.querySelector('.records-list');
  console.log('showAllRecords called, recordsList found:', !!recordsList);

  if (!recordsList) {
    console.error('records-list container not found');
    return;
  }

  // Clear existing records
  recordsList.innerHTML = '';
  console.log('Cleared existing records');

  // Get all 5 records
  console.log('All records:', healthRecords);

  healthRecords.forEach((record, index) => {
    console.log(`Creating record ${index + 1}:`, record.type);
    const recordItem = document.createElement('div');
    recordItem.className = 'record-item';
    recordItem.innerHTML = `
            <span class="record-icon">${record.icon}</span>
            <div class="record-details">
                <h4>${record.type}</h4>
                <p>${record.doctor}</p>
                <span class="record-date">${record.date}</span>
            </div>
            <span class="status-badge ${record.status
              .toLowerCase()
              .replace(' ', '-')}">${record.status}</span>
        `;

    // Add click event to show full record details
    recordItem.addEventListener('click', () => {
      showRecordDetails(record);
    });

    recordsList.appendChild(recordItem);
    console.log(`Added record ${index + 1} to DOM`);
  });

  // Ensure records are visible when populated
  recordsList.style.display = 'block';

  // Update button states
  const showBtn = document.getElementById('showRecordsBtn');
  const hideBtn = document.getElementById('hideRecordsBtn');
  if (showBtn) {
    showBtn.textContent = 'Show All Records';
    showBtn.classList.remove('btn-primary');
    showBtn.classList.add('btn-outline');
  }
  if (hideBtn) {
    hideBtn.textContent = 'Hide Records';
    hideBtn.classList.remove('btn-primary');
    hideBtn.classList.add('btn-secondary');
  }

  console.log('showAllRecords completed');
}

function showSingleRecord() {
  const recordsList = document.querySelector('.records-list');
  console.log('showSingleRecord called, recordsList found:', !!recordsList);

  if (!recordsList) {
    console.error('records-list container not found');
    return;
  }

  // Clear existing records
  recordsList.innerHTML = '';
  console.log('Cleared existing records');

  // Get only the most recent record
  const singleRecord = healthRecords.slice(0, 1);
  console.log('Single record:', singleRecord);

  singleRecord.forEach((record, index) => {
    console.log(`Creating record ${index + 1}:`, record.type);
    const recordItem = document.createElement('div');
    recordItem.className = 'record-item';
    recordItem.innerHTML = `
            <span class="record-icon">${record.icon}</span>
            <div class="record-details">
                <h4>${record.type}</h4>
                <p>${record.doctor}</p>
                <span class="record-date">${record.date}</span>
            </div>
            <span class="status-badge ${record.status
              .toLowerCase()
              .replace(' ', '-')}">${record.status}</span>
        `;

    // Add click event to show full record details
    recordItem.addEventListener('click', () => {
      showRecordDetails(record);
    });

    recordsList.appendChild(recordItem);
    console.log(`Added record ${index + 1} to DOM`);
  });

  // Ensure records are visible when populated
  recordsList.style.display = 'block';

  // Update button states
  const showBtn = document.getElementById('showRecordsBtn');
  const hideBtn = document.getElementById('hideRecordsBtn');
  if (showBtn) {
    showBtn.textContent = 'Show Recent Records';
    showBtn.classList.remove('btn-outline');
    showBtn.classList.add('btn-primary');
  }
  if (hideBtn) {
    hideBtn.textContent = 'Hide Records';
    hideBtn.classList.remove('btn-primary');
    hideBtn.classList.add('btn-secondary');
  }

  console.log('showSingleRecord completed');
}

function showRecordDetails(record) {
  // Create a modal or expand the record to show full details
  const modal = document.createElement('div');
  modal.className = 'record-details-modal';
  modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3000;
    `;

  modal.innerHTML = `
        <div style="
            background: white;
            padding: 24px;
            border-radius: 12px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        ">
            <div style="
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
                padding-bottom: 12px;
                border-bottom: 2px solid #e5e7eb;
            ">
                <h3 style="margin: 0; color: #008080; display: flex; align-items: center; gap: 8px;">
                    ${record.icon} ${record.type}
                </h3>
                <button onclick="this.closest('.record-details-modal').remove()" style="
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    color: #666;
                ">&times;</button>
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 12px;">
                <div style="display: flex; justify-content: space-between;">
                    <strong>Date:</strong>
                    <span>${record.date}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                    <strong>Doctor:</strong>
                    <span>${record.doctor}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                    <strong>Diagnosis:</strong>
                    <span>${record.diagnosis}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                    <strong>Treatment:</strong>
                    <span>${record.treatment}</span>
                </div>
                ${
                  record.vitalSigns
                    ? `
                <div style="display: flex; justify-content: space-between;">
                    <strong>Vital Signs:</strong>
                    <span>${record.vitalSigns}</span>
                </div>
                `
                    : ''
                }
                ${
                  record.notes
                    ? `
                <div style="display: flex; justify-content: space-between;">
                    <strong>Notes:</strong>
                    <span>${record.notes}</span>
                </div>
                `
                    : ''
                }
                <div style="display: flex; justify-content: space-between;">
                    <strong>Status:</strong>
                    <span class="status-badge ${record.status
                      .toLowerCase()
                      .replace(' ', '-')}" style="
                        padding: 4px 8px;
                        border-radius: 4px;
                        font-size: 0.8rem;
                        font-weight: 600;
                        background: #e0f2f1;
                        color: #008080;
                    ">${record.status}</span>
                </div>
            </div>
        </div>
    `;

  document.body.appendChild(modal);

  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

document.addEventListener('DOMContentLoaded', function () {
  console.log('=== DOMContentLoaded Event Fired ===');

  // Initialize notification count
  updateNotificationCount();

  // Add click event to photo placeholders
  const photoPlaceholders = document.querySelectorAll(
    '.photo-placeholder, .photo-placeholder-large'
  );
  photoPlaceholders.forEach((placeholder) => {
    placeholder.addEventListener('click', uploadWorkerPhoto);
  });

  // Generate QR code for worker ID
  generateQRCode('KL2024-MW-00123');

  // Load all data from APIs
  loadAllData();

  // Initialize floating headlines
  initializeFloatingHeadlines();

  // Initialize record buttons with a small delay to ensure DOM is ready
  setTimeout(() => {
    initializeRecordButtons();
  }, 500);

  // Language dropdown functionality
  const langSelect = document.querySelector('.lang-select');
  const langTrigger = document.querySelector('.lang-trigger');
  const langDropdown = document.querySelector('.lang-dropdown');
  const langOptions = document.querySelectorAll('.lang-option');
  const langText = document.querySelector('.lang-text');

  // Toggle dropdown on click
  langTrigger.addEventListener('click', function (e) {
    e.stopPropagation();
    langDropdown.classList.toggle('active');
  });

  // Handle language option selection
  langOptions.forEach((option) => {
    option.addEventListener('click', function (e) {
      e.stopPropagation();

      // Remove selected class from all options
      langOptions.forEach((opt) => opt.classList.remove('selected'));

      // Add selected class to clicked option
      this.classList.add('selected');

      // Update the trigger text
      const selectedText = this.querySelector('span').textContent;
      langText.textContent = selectedText;

      // Get the language value
      const langValue = this.getAttribute('data-value');

      // Close dropdown
      langDropdown.classList.remove('active');

      // Update chatbot language
      currentLanguage = langValue;
      console.log('Selected language:', langValue);

      // Update chatbot welcome message in new language
      const welcomeMessage = chatbotResponses[langValue].greetings[0];
      addChatbotMessage(welcomeMessage, 'bot');

      // You can add actual language switching functionality here
      // For example, changing the page content based on selected language
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', function (e) {
    if (!langSelect.contains(e.target)) {
      langDropdown.classList.remove('active');
    }
  });

  // Prevent dropdown from closing when clicking inside it
  langDropdown.addEventListener('click', function (e) {
    e.stopPropagation();
  });

  // Enhanced Chatbot functionality
  const chatbotInput = document.querySelector('.chatbot-input input');
  const chatbotButton = document.querySelector('.chatbot-input button');
  const chatbotMessages = document.querySelector('.chatbot-messages');
  let currentLanguage = 'en'; // Default language

  // Debug: Check if elements are found
  console.log('Chatbot elements found:', {
    input: !!chatbotInput,
    button: !!chatbotButton,
    messages: !!chatbotMessages,
  });

  // Health-specific responses in multiple languages
  const chatbotResponses = {
    en: {
      greetings: [
        "Hello! I'm your health assistant. How can I help you today?",
        "Hi there! I'm here to help with your health queries.",
        'Welcome! What health information do you need?',
      ],
      health: {
        symptoms:
          "If you're experiencing symptoms, please describe them clearly. For serious symptoms, contact emergency services immediately. Common construction site health concerns include heat exhaustion, respiratory issues, and injuries.",
        appointment:
          "To book an appointment, click the 'Book Checkup' button on your dashboard or contact your site health officer. You can also call the health helpline at +91-XXX-XXXX-XXXX.",
        records:
          "You can view your health records by clicking 'View Full Record' or 'View All Records' on your dashboard. Your records include medical history, vaccinations, and workplace health assessments.",
        emergency:
          'For medical emergencies, call 108 immediately. Your emergency contacts are available in the right panel. For workplace accidents, also contact your supervisor immediately.',
        medication:
          'Please consult with your doctor before taking any medication. Keep track of your prescriptions in your health records. Never share medications with other workers.',
        checkup:
          'Your next checkup is scheduled for Dec 28. Regular checkups help maintain your health and safety at work. Bring your health card and any previous reports.',
        vaccination:
          "Make sure you're up to date with all required vaccinations. Check your vaccination records in your health profile.",
        safety:
          'Always wear PPE (Personal Protective Equipment), stay hydrated, take regular breaks, and report unsafe conditions immediately.',
        mental_health:
          "Mental health is important. If you're feeling stressed, anxious, or depressed, speak to your supervisor or contact the employee assistance program.",
      },
      general: {
        help: 'I can help you with: health information, appointment booking, emergency contacts, health records, and general health tips.',
        work: 'Your work location is Kochi Construction Site. Make sure to follow all safety protocols and report any health concerns immediately.',
        safety:
          'Always wear your safety equipment, stay hydrated, and report any workplace hazards to your supervisor.',
        thank_you:
          "You're welcome! I'm here to help with any health questions you have. Stay safe and healthy!",
        goodbye:
          "Take care! Remember to stay hydrated, wear your safety equipment, and don't hesitate to reach out if you need any health assistance.",
        first_aid:
          'For basic first aid: 1) Stop bleeding with clean cloth, 2) Clean wounds with water, 3) Apply bandage, 4) For serious injuries, call 108 immediately. Always have a first aid kit at your work site.',
        hydration:
          'Stay hydrated! Drink at least 8-10 glasses of water daily, especially in hot weather. Dehydration can cause dizziness, fatigue, and heat stroke.',
        nutrition:
          'Eat balanced meals with fruits, vegetables, proteins, and carbohydrates. Avoid skipping meals during work hours. Pack healthy snacks like nuts and fruits.',
        rest: 'Get 7-8 hours of sleep daily. Take regular breaks during work. Fatigue can lead to accidents and health problems.',
        hygiene:
          'Maintain good hygiene: wash hands frequently, keep work clothes clean, shower after work, and keep your living area clean to prevent infections.',
      },
      fallback:
        "I understand you're asking about health matters. Could you be more specific? I can help with appointments, records, emergencies, or general health information.",
    },
    ml: {
      greetings: [
        'നമസ്കാരം! ഞാൻ നിങ്ങളുടെ ആരോഗ്യ സഹായിയാണ്. ഇന്ന് എങ്ങനെ സഹായിക്കാം?',
        'ഹലോ! നിങ്ങളുടെ ആരോഗ്യ ചോദ്യങ്ങൾക്ക് ഞാൻ ഇവിടെയുണ്ട്.',
        'സ്വാഗതം! എന്ത് ആരോഗ്യ വിവരങ്ങളാണ് നിങ്ങൾക്ക് വേണ്ടത്?',
      ],
      health: {
        symptoms:
          'നിങ്ങൾ ലക്ഷണങ്ങൾ അനുഭവിക്കുന്നുവെങ്കിൽ, അവ വ്യക്തമായി വിവരിക്കുക. ഗുരുതരമായ ലക്ഷണങ്ങൾക്ക് ഉടനെ അടിയന്തിര സേവനങ്ങളെ ബന്ധപ്പെടുക. കൺസ്ട്രക്ഷൻ സൈറ്റിലെ പൊതുവായ ആരോഗ്യ പ്രശ്നങ്ങൾ ചൂട് ക്ഷീണം, ശ്വസന പ്രശ്നങ്ങൾ, പരിക്കുകൾ എന്നിവയാണ്.',
        appointment:
          "അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യാൻ, നിങ്ങളുടെ ഡാഷ്ബോർഡിലെ 'Book Checkup' ബട്ടൺ ക്ലിക്ക് ചെയ്യുക. നിങ്ങൾക്ക് ഹെൽത്ത് ഹെൽപ്ലൈനിൽ +91-XXX-XXXX-XXXX വിളിക്കാനും കഴിയും.",
        records:
          "നിങ്ങളുടെ ആരോഗ്യ റെക്കോർഡുകൾ കാണാൻ ഡാഷ്ബോർഡിലെ 'View Full Record' ക്ലിക്ക് ചെയ്യുക. നിങ്ങളുടെ റെക്കോർഡുകളിൽ മെഡിക്കൽ ഹിസ്റ്ററി, വാക്സിനേഷനുകൾ, ജോലിസ്ഥല ആരോഗ്യ വിലയിരുത്തലുകൾ എന്നിവ ഉൾപ്പെടുന്നു.",
        emergency:
          'ആരോഗ്യ അടിയന്തിര സാഹചര്യങ്ങൾക്ക് 108-നെ ഉടനെ വിളിക്കുക. നിങ്ങളുടെ അടിയന്തിര കോൺടാക്റ്റുകൾ വലത് പാനലിൽ ലഭ്യമാണ്. ജോലിസ്ഥല അപകടങ്ങൾക്ക്, നിങ്ങളുടെ സൂപ്പർവൈസറെയും ഉടനെ ബന്ധപ്പെടുക.',
        medication:
          'ഏതെങ്കിലും മരുന്ന് കഴിക്കുന്നതിന് മുമ്പ് നിങ്ങളുടെ ഡോക്ടറുമായി കൂടിയാലോചിക്കുക. നിങ്ങളുടെ ആരോഗ്യ റെക്കോർഡുകളിൽ നിങ്ങളുടെ പ്രിസ്ക്രിപ്ഷനുകൾ ട്രാക്ക് ചെയ്യുക. മറ്റ് തൊഴിലാളികളുമായി മരുന്നുകൾ പങ്കിടരുത്.',
        checkup:
          'നിങ്ങളുടെ അടുത്ത ചെക്കപ്പ് ഡിസംബർ 28-ന് ഷെഡ്യൂൾ ചെയ്തിരിക്കുന്നു. ക്രമമായ ചെക്കപ്പുകൾ ജോലിയിൽ നിങ്ങളുടെ ആരോഗ്യവും സുരക്ഷയും നിലനിർത്താൻ സഹായിക്കുന്നു. നിങ്ങളുടെ ആരോഗ്യ കാർഡും മുമ്പത്തെ റിപ്പോർട്ടുകളും കൊണ്ടുവരുക.',
        vaccination:
          'എല്ലാ ആവശ്യമായ വാക്സിനേഷനുകളും നിങ്ങൾ അപ്ഡേറ്റ് ചെയ്തിരിക്കുന്നുവെന്ന് ഉറപ്പാക്കുക. നിങ്ങളുടെ ആരോഗ്യ പ്രൊഫൈലിൽ നിങ്ങളുടെ വാക്സിനേഷൻ റെക്കോർഡുകൾ പരിശോധിക്കുക.',
        safety:
          'എപ്പോഴും PPE (വ്യക്തിഗത സംരക്ഷണ ഉപകരണങ്ങൾ) ധരിക്കുക, ഹൈഡ്രേറ്റഡ് ആയിരിക്കുക, ക്രമമായ ബ്രേക്കുകൾ എടുക്കുക, അസുരക്ഷിതമായ അവസ്ഥകൾ ഉടനെ റിപ്പോർട്ട് ചെയ്യുക.',
        mental_health:
          'മാനസികാരോഗ്യം പ്രധാനമാണ്. നിങ്ങൾ സമ്മർദ്ദം, വിഷാദം അല്ലെങ്കിൽ ഉത്കണ്ഠ അനുഭവിക്കുന്നുവെങ്കിൽ, നിങ്ങളുടെ സൂപ്പർവൈസറുമായി സംസാരിക്കുക അല്ലെങ്കിൽ എംപ്ലോയി അസിസ്റ്റൻസ് പ്രോഗ്രാമിൽ ബന്ധപ്പെടുക.',
      },
      general: {
        help: 'ഞാൻ സഹായിക്കാനാകുന്നത്: ആരോഗ്യ വിവരങ്ങൾ, അപ്പോയിന്റ്മെന്റ് ബുക്കിംഗ്, അടിയന്തിര കോൺടാക്റ്റുകൾ, ആരോഗ്യ റെക്കോർഡുകൾ.',
        work: 'നിങ്ങളുടെ ജോലി സ്ഥലം കൊച്ചി കൺസ്ട്രക്ഷൻ സൈറ്റാണ്. എല്ലാ സുരക്ഷാ നടപടികളും പാലിക്കുക.',
        safety: 'എപ്പോഴും സുരക്ഷാ ഉപകരണങ്ങൾ ധരിക്കുക, ഹൈഡ്രേറ്റഡ് ആയിരിക്കുക.',
        thank_you:
          'നിങ്ങൾക്ക് സ്വാഗതം! നിങ്ങളുടെ ആരോഗ്യ ചോദ്യങ്ങൾക്ക് ഞാൻ ഇവിടെയുണ്ട്. സുരക്ഷിതവും ആരോഗ്യവും നിലനിർത്തുക!',
        goodbye:
          'ശ്രദ്ധയോടെ! ഹൈഡ്രേറ്റഡ് ആയിരിക്കുക, സുരക്ഷാ ഉപകരണങ്ങൾ ധരിക്കുക, ആരോഗ്യ സഹായം വേണമെങ്കിൽ ബന്ധപ്പെടുക.',
        first_aid:
          'അടിസ്ഥാന ആദ്യ സഹായം: 1) വൃത്തിയായ തുണി കൊണ്ട് രക്തസ്രാവം നിർത്തുക, 2) വെള്ളം കൊണ്ട് മുറിവുകൾ വൃത്തിയാക്കുക, 3) ബാൻഡേജ് ഇടുക, 4) ഗുരുതരമായ പരിക്കുകൾക്ക് ഉടനെ 108 വിളിക്കുക.',
        hydration:
          'ഹൈഡ്രേറ്റഡ് ആയിരിക്കുക! പ്രതിദിനം കുറഞ്ഞത് 8-10 ഗ്ലാസ് വെള്ളം കുടിക്കുക, പ്രത്യേകിച്ച് ചൂടുള്ള കാലാവസ്ഥയിൽ. ഡിഹൈഡ്രേഷൻ തലവേദന, ക്ഷീണം, ചൂട് സ്ട്രോക്ക് എന്നിവയ്ക്ക് കാരണമാകും.',
        nutrition:
          'ഫലങ്ങൾ, പച്ചക്കറികൾ, പ്രോട്ടീനുകൾ, കാർബോഹൈഡ്രേറ്റുകൾ എന്നിവ ഉൾപ്പെടുത്തിയ സമതുലിതമായ ഭക്ഷണം കഴിക്കുക. ജോലി സമയത്ത് ഭക്ഷണം ഒഴിവാക്കരുത്.',
        rest: 'പ്രതിദിനം 7-8 മണിക്കൂർ ഉറക്കം എടുക്കുക. ജോലി സമയത്ത് ക്രമമായ ബ്രേക്കുകൾ എടുക്കുക. ക്ഷീണം അപകടങ്ങൾക്കും ആരോഗ്യ പ്രശ്നങ്ങൾക്കും കാരണമാകും.',
        hygiene:
          'നല്ല ശുചിത്വം പാലിക്കുക: കൈകൾ പതിവായി കഴുകുക, ജോലി വസ്ത്രങ്ങൾ വൃത്തിയായി സൂക്ഷിക്കുക, ജോലിക്ക് ശേഷം കുളിക്കുക, അണുബാധകൾ തടയാൻ നിങ്ങളുടെ താമസസ്ഥലം വൃത്തിയായി സൂക്ഷിക്കുക.',
      },
      fallback:
        'നിങ്ങൾ ആരോഗ്യ കാര്യങ്ങളെക്കുറിച്ചാണ് ചോദിക്കുന്നതെന്ന് മനസ്സിലാകുന്നു. കൂടുതൽ വിശദമായി പറയാമോ?',
    },
  };

  // Quick action buttons
  const quickActions = [
    { text: 'Book Appointment', action: 'appointment' },
    { text: 'View Records', action: 'records' },
    { text: 'Emergency Help', action: 'emergency' },
    { text: 'First Aid', action: 'first_aid' },
    { text: 'Hydration Tips', action: 'hydration' },
    { text: 'Nutrition', action: 'nutrition' },
    { text: 'Rest & Sleep', action: 'rest' },
    { text: 'Hygiene', action: 'hygiene' },
  ];

  if (chatbotButton) {
    console.log('Adding click listener to chatbot button');
    chatbotButton.addEventListener('click', function () {
      console.log('Chatbot button clicked');
      const message = chatbotInput.value.trim();
      console.log('Message:', message);
      if (message) {
        addChatbotMessage(message, 'user');
        chatbotInput.value = '';

        // Show typing indicator
        showTypingIndicator();

        // Generate intelligent response
        setTimeout(() => {
          hideTypingIndicator();
          const response = generateResponse(message);
          addChatbotMessage(response, 'bot');
        }, 1500);
      }
    });
  } else {
    console.error('Chatbot button not found!');
  }

  if (chatbotInput) {
    chatbotInput.addEventListener('keypress', function (e) {
      if (e.key === 'Enter') {
        chatbotButton.click();
      }
    });
  }

  // Add quick action buttons
  addQuickActionButtons();

  // Add clear chat button
  addClearChatButton();

  // Initialize carousel
  initializeCarousel();

  function addQuickActionButtons() {
    const quickActionsContainer = document.createElement('div');
    quickActionsContainer.className = 'quick-actions';
    quickActionsContainer.style.cssText = `
            padding: 8px;
            border-top: 1px solid #e5e7eb;
            background: #f9fafb;
            display: flex;
            flex-wrap: wrap;
            gap: 4px;
        `;

    quickActions.forEach((action) => {
      const button = document.createElement('button');
      button.textContent = action.text;
      button.style.cssText = `
                padding: 4px 8px;
                font-size: 0.75rem;
                background: #e5e7eb;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                transition: background 0.2s;
            `;
      button.addEventListener('click', () => {
        addChatbotMessage(action.text, 'user');
        showTypingIndicator();
        setTimeout(() => {
          hideTypingIndicator();
          const response = generateResponse(action.action);
          addChatbotMessage(response, 'bot');
        }, 1000);
      });
      button.addEventListener('mouseenter', () => {
        button.style.background = '#d1d5db';
      });
      button.addEventListener('mouseleave', () => {
        button.style.background = '#e5e7eb';
      });
      quickActionsContainer.appendChild(button);
    });

    chatbotMessages.parentNode.insertBefore(
      quickActionsContainer,
      chatbotInput
    );
  }

  function addClearChatButton() {
    const clearButton = document.createElement('button');
    clearButton.innerHTML = '🗑️ Clear Chat';
    clearButton.style.cssText = `
            position: absolute;
            top: 8px;
            right: 8px;
            padding: 4px 8px;
            font-size: 0.7rem;
            background: #f3f4f6;
            border: 1px solid #d1d5db;
            border-radius: 6px;
            cursor: pointer;
            color: #6b7280;
            transition: all 0.2s;
        `;

    clearButton.addEventListener('click', clearChatHistory);
    clearButton.addEventListener('mouseenter', () => {
      clearButton.style.background = '#e5e7eb';
      clearButton.style.color = '#374151';
    });
    clearButton.addEventListener('mouseleave', () => {
      clearButton.style.background = '#f3f4f6';
      clearButton.style.color = '#6b7280';
    });

    // Add to chatbot header
    const chatbotHeader = document.querySelector('.chatbot-header');
    if (chatbotHeader) {
      chatbotHeader.style.position = 'relative';
      chatbotHeader.appendChild(clearButton);
    }
  }

  function generateResponse(message) {
    const lang = currentLanguage;
    const responses = chatbotResponses[lang];
    const lowerMessage = message.toLowerCase();

    // Check for greetings
    if (
      lowerMessage.includes('hello') ||
      lowerMessage.includes('hi') ||
      lowerMessage.includes('hey')
    ) {
      return responses.greetings[
        Math.floor(Math.random() * responses.greetings.length)
      ];
    }

    // Check for health-related queries
    if (
      lowerMessage.includes('symptom') ||
      lowerMessage.includes('pain') ||
      lowerMessage.includes('sick') ||
      lowerMessage.includes('fever') ||
      lowerMessage.includes('headache')
    ) {
      return responses.health.symptoms;
    }
    if (
      lowerMessage.includes('appointment') ||
      lowerMessage.includes('book') ||
      lowerMessage.includes('schedule') ||
      lowerMessage.includes('visit')
    ) {
      return responses.health.appointment;
    }
    if (
      lowerMessage.includes('record') ||
      lowerMessage.includes('report') ||
      lowerMessage.includes('history') ||
      lowerMessage.includes('medical')
    ) {
      return responses.health.records;
    }
    if (
      lowerMessage.includes('emergency') ||
      lowerMessage.includes('urgent') ||
      lowerMessage.includes('help') ||
      lowerMessage.includes('accident')
    ) {
      return responses.health.emergency;
    }
    if (
      lowerMessage.includes('medication') ||
      lowerMessage.includes('medicine') ||
      lowerMessage.includes('drug') ||
      lowerMessage.includes('pill') ||
      lowerMessage.includes('tablet')
    ) {
      return responses.health.medication;
    }
    if (
      lowerMessage.includes('checkup') ||
      lowerMessage.includes('check-up') ||
      lowerMessage.includes('examination') ||
      lowerMessage.includes('test')
    ) {
      return responses.health.checkup;
    }
    if (
      lowerMessage.includes('vaccination') ||
      lowerMessage.includes('vaccine') ||
      lowerMessage.includes('immunization') ||
      lowerMessage.includes('injection')
    ) {
      return responses.health.vaccination;
    }
    if (
      lowerMessage.includes('safety') ||
      lowerMessage.includes('ppe') ||
      lowerMessage.includes('equipment') ||
      lowerMessage.includes('helmet') ||
      lowerMessage.includes('gloves')
    ) {
      return responses.health.safety;
    }
    if (
      lowerMessage.includes('mental') ||
      lowerMessage.includes('stress') ||
      lowerMessage.includes('anxiety') ||
      lowerMessage.includes('depression') ||
      lowerMessage.includes('sad')
    ) {
      return responses.health.mental_health;
    }

    // Check for general queries
    if (
      lowerMessage.includes('help') ||
      lowerMessage.includes('what can you do')
    ) {
      return responses.general.help;
    }
    if (
      lowerMessage.includes('work') ||
      lowerMessage.includes('job') ||
      lowerMessage.includes('site')
    ) {
      return responses.general.work;
    }
    if (
      lowerMessage.includes('safety') ||
      lowerMessage.includes('equipment') ||
      lowerMessage.includes('hazard')
    ) {
      return responses.general.safety;
    }

    // Check for gratitude and politeness
    if (
      lowerMessage.includes('thank') ||
      lowerMessage.includes('thanks') ||
      lowerMessage.includes('appreciate')
    ) {
      return responses.general.thank_you;
    }
    if (
      lowerMessage.includes('bye') ||
      lowerMessage.includes('goodbye') ||
      lowerMessage.includes('see you')
    ) {
      return responses.general.goodbye;
    }

    // Check for basic health aids and general health
    if (
      lowerMessage.includes('first aid') ||
      lowerMessage.includes('firstaid') ||
      lowerMessage.includes('injury') ||
      lowerMessage.includes('wound') ||
      lowerMessage.includes('cut')
    ) {
      return responses.general.first_aid;
    }
    if (
      lowerMessage.includes('water') ||
      lowerMessage.includes('hydrat') ||
      lowerMessage.includes('thirst') ||
      lowerMessage.includes('dehydrat')
    ) {
      return responses.general.hydration;
    }
    if (
      lowerMessage.includes('food') ||
      lowerMessage.includes('eat') ||
      lowerMessage.includes('meal') ||
      lowerMessage.includes('nutrition') ||
      lowerMessage.includes('diet')
    ) {
      return responses.general.nutrition;
    }
    if (
      lowerMessage.includes('sleep') ||
      lowerMessage.includes('rest') ||
      lowerMessage.includes('tired') ||
      lowerMessage.includes('fatigue')
    ) {
      return responses.general.rest;
    }
    if (
      lowerMessage.includes('clean') ||
      lowerMessage.includes('hygiene') ||
      lowerMessage.includes('wash') ||
      lowerMessage.includes('shower') ||
      lowerMessage.includes('bath')
    ) {
      return responses.general.hygiene;
    }

    // Handle quick action responses
    if (message === 'Book Appointment') return responses.health.appointment;
    if (message === 'View Records') return responses.health.records;
    if (message === 'Emergency Help') return responses.health.emergency;
    if (message === 'First Aid') return responses.general.first_aid;
    if (message === 'Hydration Tips') return responses.general.hydration;
    if (message === 'Nutrition') return responses.general.nutrition;
    if (message === 'Rest & Sleep') return responses.general.rest;
    if (message === 'Hygiene') return responses.general.hygiene;
    if (message === 'Health Tips') {
      const tips =
        currentLanguage === 'ml'
          ? 'ആരോഗ്യ ടിപ്പുകൾ: ഹൈഡ്രേറ്റഡ് ആയിരിക്കുക, സമതുലിതമായ ഭക്ഷണം കഴിക്കുക, മതിയായ വിശ്രമം എടുക്കുക, സുരക്ഷാ ഉപകരണങ്ങൾ ധരിക്കുക. നിങ്ങളുടെ അടുത്ത ചെക്കപ്പ് 5 ദിവസത്തിനുള്ളിൽ!'
          : 'Here are some health tips: Stay hydrated, eat balanced meals, get adequate rest, wear safety equipment, and report any health concerns immediately. Your next checkup is in 5 days!';
      return tips;
    }

    // Fallback response
    return responses.fallback;
  }

  function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chatbot-message bot typing-indicator';
    typingDiv.innerHTML = '<span class="typing-dots">● ● ●</span>';
    typingDiv.style.cssText = `
            font-style: italic;
            color: #666;
            animation: typing 1.5s infinite;
        `;
    chatbotMessages.appendChild(typingDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function hideTypingIndicator() {
    const typingIndicator = chatbotMessages.querySelector('.typing-indicator');
    if (typingIndicator) {
      typingIndicator.remove();
    }
  }

  function addChatbotMessage(message, sender) {
    console.log('Adding message:', message, 'from:', sender);

    if (!chatbotMessages) {
      console.error('chatbotMessages element not found!');
      return;
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${sender}`;

    // Add timestamp
    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    messageDiv.innerHTML = `
            <div class="message-content">${message}</div>
            <div class="message-time">${timestamp}</div>
        `;

    // Add styles for timestamp
    const style = document.createElement('style');
    style.textContent = `
            .message-time {
                font-size: 0.7rem;
                color: #999;
                margin-top: 2px;
                text-align: right;
            }
            .chatbot-message.user .message-time {
                text-align: left;
            }
            @keyframes typing {
                0%, 60%, 100% { opacity: 0.3; }
                30% { opacity: 1; }
            }
            .typing-dots {
                display: inline-block;
            }
        `;
    if (!document.head.querySelector('style[data-chatbot]')) {
      style.setAttribute('data-chatbot', 'true');
      document.head.appendChild(style);
    }

    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    // Save chat history after adding message
    saveChatHistory();
  }

  // Only initialize chatbot if elements exist
  if (chatbotInput && chatbotButton && chatbotMessages) {
    // Load chat history from localStorage
    loadChatHistory();

    // Add welcome message with health tips (only if no history exists)
    if (!localStorage.getItem('chatbot_history')) {
      setTimeout(() => {
        const welcomeMessage =
          currentLanguage === 'ml'
            ? 'നിങ്ങളുടെ ആരോഗ്യ സഹായിയിലേക്ക് സ്വാഗതം! ഞാൻ അപ്പോയിന്റ്മെന്റുകൾ, റെക്കോർഡുകൾ, അടിയന്തിര സാഹചര്യങ്ങൾ, ആരോഗ്യ വിവരങ്ങൾ എന്നിവയിൽ സഹായിക്കാനാകും. നിങ്ങളുടെ അടുത്ത ചെക്കപ്പ് അല്ലെങ്കിൽ ആരോഗ്യ റെക്കോർഡുകളെക്കുറിച്ച് ചോദിക്കുക.'
            : 'Welcome to your health assistant! I can help you with appointments, records, emergencies, and health information. Try asking me about your next checkup or health records.';
        addChatbotMessage(welcomeMessage, 'bot');
      }, 1000);
    }
  } else {
    console.error('Chatbot elements not found. Please check HTML structure.');
  }

  // Save chat history to localStorage
  function saveChatHistory() {
    const messages = Array.from(
      chatbotMessages.querySelectorAll('.chatbot-message')
    ).map((msg) => ({
      content: msg.querySelector('.message-content').textContent,
      sender: msg.classList.contains('user') ? 'user' : 'bot',
      timestamp: msg.querySelector('.message-time').textContent,
    }));
    localStorage.setItem('chatbot_history', JSON.stringify(messages));
  }

  // Load chat history from localStorage
  function loadChatHistory() {
    if (!chatbotMessages) return;

    const savedHistory = localStorage.getItem('chatbot_history');
    if (savedHistory) {
      try {
        const messages = JSON.parse(savedHistory);
        messages.forEach((msg) => {
          const messageDiv = document.createElement('div');
          messageDiv.className = `chatbot-message ${msg.sender}`;
          messageDiv.innerHTML = `
                        <div class="message-content">${msg.content}</div>
                        <div class="message-time">${msg.timestamp}</div>
                    `;
          chatbotMessages.appendChild(messageDiv);
        });
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
      } catch (error) {
        console.error('Error loading chat history:', error);
        localStorage.removeItem('chatbot_history');
      }
    }
  }

  // Clear chat history
  function clearChatHistory() {
    chatbotMessages.innerHTML = '';
    localStorage.removeItem('chatbot_history');
    const welcomeMessage =
      currentLanguage === 'ml'
        ? 'ചാറ്റ് ക്ലിയർ ചെയ്തു. എങ്ങനെ സഹായിക്കാം?'
        : 'Chat cleared. How can I help you?';
    addChatbotMessage(welcomeMessage, 'bot');
  }

  // Carousel functionality
  // JavaScript

  // Initialize when DOM content is loaded
  document.addEventListener('DOMContentLoaded', initializeCarousel);

  //   // Initialize on DOM ready
  //   document.addEventListener('DOMContentLoaded', initializeCarousel);

  // ============ Popup Functionality ============

  // Initialize popup functionality after a short delay to ensure DOM is ready
  setTimeout(() => {
    initializePopups();
  }, 100);

  function initializePopups() {
    // Add click listeners to buttons
    const notificationBell = document.querySelector('.notification-bell');
    const bookCheckupBtn = document.querySelector('.btn-secondary');
    const viewRecordBtn = document.querySelector('.btn-primary');
    const userProfile = document.querySelector('.user-profile');

    console.log('Initializing popups...');
    console.log('Elements found:', {
      notificationBell: !!notificationBell,
      bookCheckupBtn: !!bookCheckupBtn,
      viewRecordBtn: !!viewRecordBtn,
      userProfile: !!userProfile,
    });

    if (notificationBell) {
      notificationBell.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('Notification bell clicked');
        openPopup('notificationPopup');
      });
    } else {
      console.error('Notification bell not found!');
    }

    if (bookCheckupBtn) {
      bookCheckupBtn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('Book checkup button clicked');
        openPopup('bookCheckupPopup');
      });
    } else {
      console.error('Book checkup button not found!');
    }

    if (viewRecordBtn) {
      viewRecordBtn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('View record button clicked');
        openPopup('viewRecordPopup');
      });
    } else {
      console.error('View record button not found!');
    }

    // Record buttons are now initialized separately in initializeRecordButtons()

    if (userProfile) {
      userProfile.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('User profile clicked');
        openPopup('migrantWorkerPopup');
      });
    } else {
      console.error('User profile not found!');
    }

    // Initialize notification list
    populateNotifications();

    // Initialize form
    initializeBookCheckupForm();
  }

  // Close popup when clicking outside
  document.addEventListener('click', function (e) {
    if (e.target.classList.contains('popup-overlay')) {
      const activePopup = e.target;
      activePopup.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });

  // Close popup with Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      const activePopup = document.querySelector('.popup-overlay.active');
      if (activePopup) {
        activePopup.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    }
  });

  function initializeBookCheckupForm() {
    const form = document.getElementById('bookCheckupForm');
    if (!form) return;

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      // Get form data
      const formData = {
        healthProvider: document.getElementById('healthProvider').value,
        doctor: document.getElementById('doctor').value,
        appointmentDate: document.getElementById('appointmentDate').value,
        timeSlot: document.getElementById('timeSlot').value,
        reason: document.getElementById('reason').value,
      };

      // Validate form
      if (
        !formData.healthProvider ||
        !formData.doctor ||
        !formData.appointmentDate ||
        !formData.timeSlot
      ) {
        alert('Please fill in all required fields.');
        return;
      }

      // Book appointment via API
      console.log('Booking appointment with data:', formData);

      try {
        const response = await apiCall(
          API_ENDPOINTS.bookAppointment,
          'POST',
          formData
        );

        if (response.success) {
          // Show success message
          alert(
            'Appointment booked successfully! You will receive a confirmation SMS shortly.'
          );

          // Close popup
          closePopup('bookCheckupPopup');

          // Reset form
          form.reset();

          // Reload appointments to update the UI
          loadAppointments();
        } else {
          alert('Failed to book appointment. Please try again.');
        }
      } catch (error) {
        console.error('Error booking appointment:', error);
        alert('Failed to book appointment. Please try again.');
      }
    });

    // Set minimum date to today
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }
  }

  // Function to load data from backend (placeholder for future implementation)
  async function loadNotificationsFromBackend() {
    try {
      // Example API call
      // const response = await fetch('/api/notifications');
      // const notifications = await response.json();
      // return notifications;

      // For now, return sample data
      return sampleNotifications;
    } catch (error) {
      console.error('Error loading notifications:', error);
      return sampleNotifications;
    }
  }

  async function loadPatientDataFromBackend() {
    try {
      // Example API call
      // const response = await fetch('/api/patient-data');
      // const patientData = await response.json();
      // return patientData;

      // For now, return sample data
      return patientData;
    } catch (error) {
      console.error('Error loading patient data:', error);
      return patientData;
    }
  }

  async function loadMigrantWorkerDataFromBackend() {
    try {
      // Example API call
      // const response = await fetch('/api/migrant-worker-data');
      // const workerData = await response.json();
      // return workerData;

      // For now, return sample data
      return migrantWorkerData;
    } catch (error) {
      console.error('Error loading migrant worker data:', error);
      return migrantWorkerData;
    }
  }

  // Make functions globally available
  window.openPopup = openPopup;
  window.closePopup = closePopup;
  window.updateNotificationCount = updateNotificationCount;
  window.addNotification = addNotification;
  window.removeNotification = removeNotification;
  window.uploadWorkerPhoto = uploadWorkerPhoto;
  window.generateQRCode = generateQRCode;
  window.editWorkerDetails = editWorkerDetails;

  // Immediate test function
  window.testBasicFunctionality = function () {
    console.log('=== Testing Basic Functionality ===');
    console.log('Document ready state:', document.readyState);
    console.log('Window loaded:', window.loaded);

    console.log('Basic functionality test completed');
  };

  // Test function for debugging
  window.testNotificationPopup = () => openPopup('notificationPopup');
  window.testBookCheckupPopup = () => openPopup('bookCheckupPopup');
  window.testViewRecordPopup = () => openPopup('viewRecordPopup');
  window.testMigrantWorkerPopup = () => openPopup('migrantWorkerPopup');
  window.testPopulateRecords = () => populateRecentHealthRecords();
  window.testShowAllRecords = () => showAllRecords();
  window.testShowRecentRecords = () => showRecentRecords();
});

// ============ Floating Headlines Functionality ============

function initializeFloatingHeadlines() {
  console.log('Initializing floating headlines...');

  const headlineItems = document.querySelectorAll('.headline-item');

  headlineItems.forEach((item, index) => {
    item.addEventListener('click', function () {
      const headlineText = this.querySelector('.headline-text').textContent;
      console.log('Headline clicked:', headlineText);

      // Show a notification or popup about the health camp
      showHealthCampNotification(headlineText);
    });

    // Add hover effects
    item.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-3px) scale(1.02)';
    });

    item.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });

  console.log(
    'Floating headlines initialized with',
    headlineItems.length,
    'items'
  );
}

function showHealthCampNotification(headlineText) {
  // Create a notification popup for the health camp
  const notification = document.createElement('div');
  notification.className = 'health-camp-notification';
  notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #008080, #006666);
        color: white;
        padding: 24px;
        border-radius: 12px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        z-index: 2000;
        max-width: 400px;
        text-align: center;
        animation: slideIn 0.3s ease-out;
    `;

  notification.innerHTML = `
        <div style="font-size: 24px; margin-bottom: 12px;">🏥</div>
        <h3 style="margin: 0 0 12px 0; color: white; font-size: 18px;">Health Camp Information</h3>
        <p style="margin: 0 0 16px 0; line-height: 1.5; font-size: 14px;">${headlineText}</p>
        <div style="display: flex; gap: 12px; justify-content: center;">
            <button onclick="this.closest('.health-camp-notification').remove()" style="
                background: rgba(255, 255, 255, 0.2);
                border: 1px solid rgba(255, 255, 255, 0.3);
                color: white;
                padding: 8px 16px;
                border-radius: 6px;
                cursor: pointer;
                font-size: 14px;
                transition: all 0.2s;
            " onmouseover="this.style.background='rgba(255, 255, 255, 0.3)'" onmouseout="this.style.background='rgba(255, 255, 255, 0.2)'">
                Close
            </button>
            <button onclick="bookHealthCamp('${headlineText}')" style="
                background: #ffffff;
                border: none;
                color: #008080;
                padding: 8px 16px;
                border-radius: 6px;
                cursor: pointer;
                font-size: 14px;
                font-weight: 600;
                transition: all 0.2s;
            " onmouseover="this.style.background='#f0f0f0'" onmouseout="this.style.background='#ffffff'">
                Register
            </button>
        </div>
    `;

  // Add CSS animation
  const style = document.createElement('style');
  style.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translate(-50%, -60%);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
        }
    `;
  if (!document.head.querySelector('style[data-health-camp]')) {
    style.setAttribute('data-health-camp', 'true');
    document.head.appendChild(style);
  }

  document.body.appendChild(notification);

  // Auto-remove after 10 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 10000);

  // Close on background click
  notification.addEventListener('click', (e) => {
    if (e.target === notification) {
      notification.remove();
    }
  });
}

function bookHealthCamp(campInfo) {
  console.log('Booking health camp:', campInfo);

  // Show booking confirmation
  alert(
    `Registration for ${campInfo} has been initiated! You will receive a confirmation SMS shortly.`
  );

  // Close the notification
  const notification = document.querySelector('.health-camp-notification');
  if (notification) {
    notification.remove();
  }

  // Here you would typically integrate with a booking system
  // Example: openPopup('bookCheckupPopup') with pre-filled camp information
}

// ============ Worker Edit Navigation ============

function editWorkerDetails() {
  console.log('Navigating to edit worker details page...');
  window.location.href = 'edit-worker.html';
}

// ============ Record Buttons Initialization ============

function initializeRecordButtons() {
  console.log('Initializing record buttons...');

  // Add click listeners for record buttons
  const showRecordsBtn = document.getElementById('showRecordsBtn');
  const hideRecordsBtn = document.getElementById('hideRecordsBtn');
  const recordsList = document.querySelector('.records-list');

  console.log('Record buttons found:', {
    show: !!showRecordsBtn,
    hide: !!hideRecordsBtn,
    recordsList: !!recordsList,
  });

  // Additional debugging
  if (showRecordsBtn) {
    console.log('Show button text:', showRecordsBtn.textContent);
    console.log('Show button classes:', showRecordsBtn.className);
  }
  if (hideRecordsBtn) {
    console.log('Hide button text:', hideRecordsBtn.textContent);
    console.log('Hide button classes:', hideRecordsBtn.className);
  }

  if (showRecordsBtn) {
    showRecordsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      console.log('Show Records button clicked');

      // Check current button text to determine action
      if (showRecordsBtn.textContent === 'Show Recent Records') {
        // Show recent records (3 records)
        showRecentRecords();
        console.log('Recent records shown');
      } else if (showRecordsBtn.textContent === 'Show All Records') {
        // Show all records (5 records)
        showAllRecords();
        console.log('All records shown');
      }
    });
  } else {
    console.error('Show Records button not found!');
  }

  if (hideRecordsBtn && recordsList) {
    hideRecordsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      console.log('Hide Records button clicked');

      // Hide all records
      recordsList.style.display = 'none';

      // Reset show button to initial state
      const showBtn = document.getElementById('showRecordsBtn');
      if (showBtn) {
        showBtn.textContent = 'Show Recent Records';
        showBtn.classList.remove('btn-outline');
        showBtn.classList.add('btn-primary');
      }

      console.log('Records hidden');
    });
  } else {
    console.error('Hide Records button or records list not found!');
  }

  console.log('Record buttons initialized successfully');
}
