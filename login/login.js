// Kerala Health Records - Login JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // Tab switching functionality
  const tabLogin = document.getElementById("tabLogin");
  const tabRegister = document.getElementById("tabRegister");
  const loginPanel = document.getElementById("loginPanel");
  const registerPanel = document.getElementById("registerPanel");

  // Switch to Login tab
  function showLoginTab() {
    tabLogin.classList.add("active");
    tabLogin.setAttribute("aria-selected", "true");
    tabRegister.classList.remove("active");
    tabRegister.setAttribute("aria-selected", "false");

    loginPanel.style.display = "block";
    loginPanel.setAttribute("aria-hidden", "false");
    registerPanel.style.display = "none";
    registerPanel.setAttribute("aria-hidden", "true");
  }

  // Switch to Register tab
  function showRegisterTab() {
    tabRegister.classList.add("active");
    tabRegister.setAttribute("aria-selected", "true");
    tabLogin.classList.remove("active");
    tabLogin.setAttribute("aria-selected", "false");

    registerPanel.style.display = "block";
    registerPanel.setAttribute("aria-hidden", "false");
    loginPanel.style.display = "none";
    loginPanel.setAttribute("aria-hidden", "true");
  }

  // Add event listeners for tabs
  tabLogin.addEventListener("click", showLoginTab);
  tabRegister.addEventListener("click", showRegisterTab);

  // Language selector functionality
  const languageSelect = document.getElementById("language");
  languageSelect.addEventListener("change", function () {
    const selectedLanguage = this.value;
    console.log("Language changed to:", selectedLanguage);
    // Here you would implement language switching logic
    // For now, we'll just show an alert
    switch (selectedLanguage) {
      case "ml":
        alert("മലയാളം ഭാഷ തിരഞ്ഞെടുത്തു");
        break;
      case "hi":
        alert("हिन्दी भाषा चुनी गई");
        break;
      default:
        alert("English language selected");
    }
  });

  // Form validation functions
  function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  function validateWorkerID(id) {
    // Assuming worker ID format: KER-XXXX-XXXX or similar
    const workerIdRegex = /^[A-Z]{3}-\d{4}-\d{4}$/;
    return workerIdRegex.test(id) || id.length >= 6;
  }

  function validatePhone(phone) {
    // Indian phone number validation (10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ""));
  }

  function validatePassword(password) {
    // Minimum 8 characters, at least one letter and one number
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
    return passwordRegex.test(password);
  }

  // Show error message
  function showError(element, message) {
    // Remove any existing error
    const existingError = element.parentNode.querySelector(".error-message");
    if (existingError) {
      existingError.remove();
    }

    // Create and show new error
    const errorDiv = document.createElement("div");
    errorDiv.className = "error-message";
    errorDiv.style.color = "#dc2626";
    errorDiv.style.fontSize = "12px";
    errorDiv.style.marginTop = "4px";
    errorDiv.textContent = message;
    element.parentNode.appendChild(errorDiv);

    // Add error styling to input
    element.style.borderColor = "#dc2626";
    element.style.boxShadow = "0 0 0 2px rgba(220, 38, 38, 0.1)";
  }

  // Clear error message
  function clearError(element) {
    const errorMessage = element.parentNode.querySelector(".error-message");
    if (errorMessage) {
      errorMessage.remove();
    }
    element.style.borderColor = "";
    element.style.boxShadow = "";
  }

  // Login form handling
  const loginBtn = document.getElementById("loginBtn");
  const roleLogin = document.getElementById("roleLogin");
  const userId = document.getElementById("userId");
  const pwd = document.getElementById("pwd");

  loginBtn.addEventListener("click", function (e) {
    e.preventDefault();

    let isValid = true;

    // Clear previous errors
    [roleLogin, userId, pwd].forEach(clearError);

    // Validate role selection
    if (roleLogin.value === "Choose your role") {
      showError(roleLogin, "Please select your role");
      isValid = false;
    }

    // Validate user ID/email
    if (!userId.value.trim()) {
      showError(userId, "Please enter your email or worker ID");
      isValid = false;
    } else {
      const userIdValue = userId.value.trim();
      // Check if it's an email or worker ID
      if (!validateEmail(userIdValue) && !validateWorkerID(userIdValue)) {
        showError(userId, "Please enter a valid email or worker ID");
        isValid = false;
      }
    }

    // Validate password
    if (!pwd.value) {
      showError(pwd, "Please enter your password");
      isValid = false;
    } else if (pwd.value.length < 6) {
      showError(pwd, "Password must be at least 6 characters long");
      isValid = false;
    }

    if (isValid) {
      console.log("Form validation passed, proceeding with login");
      // Show loading state
      loginBtn.textContent = "Signing In...";
      loginBtn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        // Here you would make an actual API call to authenticate
        console.log("Login attempt:", {
          role: roleLogin.value,
          userId: userId.value,
          password: pwd.value,
        });

        // For demo purposes, simulate successful login
        console.log("Role selected:", roleLogin.value);
        console.log("Role value comparison:", roleLogin.value === "Health Center");

        if (roleLogin.value === "Health Center") {
          alert(
            "Welcome to Health Center! Redirecting to healthcare centre dashboard..."
          );
          console.log("Redirecting to Health Center dashboard...");
          window.location.href = "../healthcare_center/healthcentre.html"; // Redirect to dashboard
        } else if (roleLogin.value === "Worker") {
          alert("Welcome Worker! Redirecting to your health records...");
          console.log("Redirecting to Worker dashboard...");
          window.location.href = "../worker/worker-dashboard.html"; // Redirect to worker dashboard
        } else {
          console.log("No valid role selected, resetting button state");
          // Reset button state only if no redirect happens
          loginBtn.textContent = "Access Health Records";
          loginBtn.disabled = false;
        }
      }, 2000);
    }
  });

  // Register form handling
  const registerForm = document.getElementById("registerPanel");

  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(this);
    const inputs = this.querySelectorAll("input, select");
    let isValid = true;

    // Clear previous errors
    inputs.forEach(clearError);

    // Get form values
    const role = this.querySelector("select").value;
    const firstName = this.querySelector(
      'input[placeholder="First name"]'
    ).value;
    const lastName = this.querySelector('input[placeholder="Last name"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const phone = this.querySelector("#phone").value;
    const password = this.querySelector('input[type="password"]').value;

    // Validate role
    if (role === "Choose your role") {
      showError(this.querySelector("select"), "Please select your role");
      isValid = false;
    }

    // Validate first name
    if (!firstName.trim()) {
      showError(
        this.querySelector('input[placeholder="First name"]'),
        "First name is required"
      );
      isValid = false;
    }

    // Validate last name
    if (!lastName.trim()) {
      showError(
        this.querySelector('input[placeholder="Last name"]'),
        "Last name is required"
      );
      isValid = false;
    }

    // Validate email
    if (!email.trim()) {
      showError(this.querySelector('input[type="email"]'), "Email is required");
      isValid = false;
    } else if (!validateEmail(email)) {
      showError(
        this.querySelector('input[type="email"]'),
        "Please enter a valid email address"
      );
      isValid = false;
    }

    // Validate phone
    if (!phone.trim()) {
      showError(this.querySelector("#phone"), "Phone number is required");
      isValid = false;
    } else if (!validatePhone(phone)) {
      showError(
        this.querySelector("#phone"),
        "Please enter a valid 10-digit phone number"
      );
      isValid = false;
    }

    // Validate password
    if (!password) {
      showError(
        this.querySelector('input[type="password"]'),
        "Password is required"
      );
      isValid = false;
    } else if (!validatePassword(password)) {
      showError(
        this.querySelector('input[type="password"]'),
        "Password must be at least 8 characters with letters and numbers"
      );
      isValid = false;
    }

    if (isValid) {
      const submitBtn = this.querySelector('button[type="submit"]');
      submitBtn.textContent = "Creating Account...";
      submitBtn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        console.log("Registration attempt:", {
          role: role,
          firstName: firstName,
          lastName: lastName,
          email: email,
          phone: phone,
          password: password,
        });

        alert(
          "Account created successfully! Please check your email for verification."
        );

        // Redirect to appropriate dashboard based on role
        setTimeout(() => {
          if (role === "Worker") {
            window.location.href = "../worker/worker-dashboard.html";
          } else if (role === "Health Center") {
            window.location.href = "../healthcare_center/healthcentre.html";
          } else {
            window.location.href = "../healthcare_center/healthcentre.html";
          }
        }, 1000);

        // Reset form and switch to login tab (this won't execute due to redirect)
        // this.reset();
        // showLoginTab();

        // Reset button state
        submitBtn.textContent = "Create Health Account";
        submitBtn.disabled = false;
      }, 2000);
    }
  });

  // Phone number formatting
  const phoneInput = document.getElementById("phone");
  phoneInput.addEventListener("input", function () {
    let value = this.value.replace(/\D/g, ""); // Remove non-digits
    if (value.length > 10) {
      value = value.substring(0, 10);
    }

    // Format as XXXXX XXXXX
    if (value.length > 5) {
      value = value.substring(0, 5) + " " + value.substring(5);
    }

    this.value = value;
  });

  // Add input event listeners to clear errors on user input
  document.querySelectorAll("input, select").forEach((input) => {
    input.addEventListener("input", function () {
      clearError(this);
    });

    input.addEventListener("change", function () {
      clearError(this);
    });
  });

  // Add keyboard navigation for tabs
  document.addEventListener("keydown", function (e) {
    if (e.target.role === "tab") {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const tabs = [tabLogin, tabRegister];
        const currentIndex = tabs.indexOf(e.target);
        const nextIndex =
          e.key === "ArrowRight"
            ? (currentIndex + 1) % tabs.length
            : (currentIndex - 1 + tabs.length) % tabs.length;

        tabs[nextIndex].focus();
        tabs[nextIndex].click();
      }
    }
  });

  // Handle Enter key for login
  loginPanel.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      loginBtn.click();
    }
  });

  console.log("Kerala Health Records login system initialized");
});
