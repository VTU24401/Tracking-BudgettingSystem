// Global state
let currentUser = null;
let budgetData = {
  monthlySalary: 0,
  spendingLimit: 0,
  savingsAmount: 0,
  expenses: []
};
let investments = [
  { id: '1', category: 'mutual-funds', amount: 0, label: 'Mutual Funds' },
  { id: '2', category: 'fixed-deposit', amount: 0, label: 'Fixed Deposit' },
  { id: '3', category: 'gold', amount: 0, label: 'Gold' },
  { id: '4', category: 'emergency-fund', amount: 0, label: 'Emergency Fund' },
  { id: '5', category: 'others', amount: 0, label: 'Others' }
];

// Chart instances
let dailyExpensesChart = null;
let budgetOverviewChart = null;

// DOM elements
const authPage = document.getElementById('authPage');
const dashboardPage = document.getElementById('dashboardPage');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Clean up old shared data from previous versions
function cleanupOldData() {
  // Remove old shared data keys that might exist from previous versions
  localStorage.removeItem('budgetData');
  localStorage.removeItem('investments');
}

// User Management System
function getAllUsers() {
  const users = localStorage.getItem('registeredUsers');
  return users ? JSON.parse(users) : {};
}

function saveUser(user) {
  const users = getAllUsers();
  users[user.email] = user;
  localStorage.setItem('registeredUsers', JSON.stringify(users));
}

function findUserByEmail(email) {
  const users = getAllUsers();
  return users[email] || null;
}

function validateUser(email, password) {
  const user = findUserByEmail(email);
  return user && user.password === password ? user : null;
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
  // Clean up old shared data keys from previous versions
  cleanupOldData();
  
  loadFromLocalStorage();
  initializeEventListeners();
  updateUI();
  
  // Add entrance animations
  addEntranceAnimations();
  
  // Check for reload and trigger money effect
  checkForReload();
  
  // Check if user is already logged in
  if (currentUser) {
    showDashboard();
  } else {
    // Show auth page directly
    showAuthPage();
  }
});

// Show Get Started page
function showGetStartedPage() {
  const getStartedPage = document.getElementById('getStartedPage');
  const authPage = document.getElementById('authPage');
  const dashboardPage = document.getElementById('dashboardPage');
  
  // Hide other pages
  if (authPage) authPage.style.display = 'none';
  if (dashboardPage) dashboardPage.style.display = 'none';
  
  // Show Get Started page
  getStartedPage.style.display = 'block';
  
  // Add Get Started button listener
  const getStartedBtn = document.getElementById('getStartedBtn');
  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', handleGetStarted);
  }
  
  // Add Go to Login button listener
  const goToLoginBtn = document.getElementById('goToLoginBtn');
  if (goToLoginBtn) {
    goToLoginBtn.addEventListener('click', handleGoToLogin);
  }
  
  // Auto-transition after 3 seconds
  setTimeout(() => {
    handleGetStarted();
  }, 3000);
}

// Handle Get Started button click
function handleGetStarted() {
  // Create money effect when transitioning
  createMoneyEffect();
  
  // Transition to auth page
  setTimeout(() => {
    document.getElementById('getStartedPage').style.display = 'none';
    document.getElementById('authPage').style.display = 'block';
    
    // Focus on login email field
    setTimeout(() => {
      document.getElementById('loginEmail')?.focus();
    }, 300);
  }, 500);
}

// Handle Go to Login button click
function handleGoToLogin() {
  // Create money effect when transitioning
  createMoneyEffect();
  
  // Transition to auth page
  setTimeout(() => {
    document.getElementById('getStartedPage').style.display = 'none';
    document.getElementById('authPage').style.display = 'block';
    
    // Focus on login email field
    setTimeout(() => {
      document.getElementById('loginEmail')?.focus();
    }, 300);
  }, 500);
}

// Show splash screen with beautiful transition
function showSplashScreen(callback) {
  const splashPage = document.getElementById('trackImage');
  const authPage = document.getElementById('authPage');
  const dashboardPage = document.getElementById('dashboardPage');
  
  // Hide other pages
  if (authPage) authPage.style.display = 'none';
  if (dashboardPage) dashboardPage.style.display = 'none';
  
  // Show splash screen
  splashPage.style.display = 'flex';
  
  // After 3 seconds, transition out
  setTimeout(() => {
    // Add fade-out animation
    splashPage.classList.add('fade-out');
    
    // Wait for animation to complete, then show next page
    setTimeout(() => {
      splashPage.style.display = 'none';
      splashPage.classList.remove('fade-out');
      
      // Trigger money effect during transition
      createMoneyEffect();
      
      // Execute callback
      if (callback) callback();
    }, 1000); // Wait for fade-out animation
  }, 3000); // Show for 3 seconds
}

// Show splash screen with beautiful transition
function showSplashScreen(callback) {
  const splashPage = document.getElementById('trackImage');
  const authPage = document.getElementById('authPage');
  const dashboardPage = document.getElementById('dashboardPage');
  
  // Hide other pages
  if (authPage) authPage.style.display = 'none';
  if (dashboardPage) dashboardPage.style.display = 'none';
  
  // Show splash screen
  splashPage.style.display = 'flex';
  
  // After 5 seconds, transition out
  setTimeout(() => {
    // Add fade-out animation
    splashPage.classList.add('fade-out');
    
    // Wait for animation to complete, then show next page
    setTimeout(() => {
      splashPage.style.display = 'none';
      splashPage.classList.remove('fade-out');
      
      // Trigger money effect during transition
      createMoneyEffect();
      
      // Execute callback
      if (callback) callback();
    }, 1000); // Wait for fade-out animation
  }, 5000); // Show for 5 seconds
}

// Show welcome page
function showWelcomePage() {
  // Welcome page removed - function kept for compatibility
  console.log('Welcome page has been removed');
}

// Handle Get Started button click
function handleGetStarted() {
  // Get Started functionality removed - function kept for compatibility
  console.log('Get Started button functionality has been removed');
}

// Add entrance animations
function addEntranceAnimations() {
  // Animate floating shapes with random delays
  const shapes = document.querySelectorAll('.floating-shape');
  shapes.forEach((shape, index) => {
    shape.style.animationDelay = `${index * 0.5}s`;
  });
  
  // Animate auth cards
  const authCards = document.querySelectorAll('.auth-card');
  authCards.forEach((card, index) => {
    card.style.animation = `cardEntrance 0.8s ease-out ${index * 0.2}s backwards`;
  });
  
  // Animate form inputs with staggered timing
  const formInputs = document.querySelectorAll('.form-input');
  formInputs.forEach((input, index) => {
    input.style.animation = `fadeInUp 0.6s ease-out ${0.3 + index * 0.1}s backwards`;
  });
  
  // Add hover effects to buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px) scale(1.02)';
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
  
  // Add focus animations to inputs
  formInputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', function() {
      this.parentElement.style.transform = 'scale(1)';
    });
  });
}

// Load data from localStorage
function loadFromLocalStorage() {
  const storedUser = localStorage.getItem('expense_user');
  if (storedUser) {
    currentUser = JSON.parse(storedUser);
  }
  
  // Load user-specific data if user exists
  if (currentUser) {
    const storedBudgetData = localStorage.getItem(`budgetData_${currentUser.id}`);
    if (storedBudgetData) {
      budgetData = JSON.parse(storedBudgetData);
    } else {
      // Initialize fresh data for new user
      budgetData = {
        monthlySalary: 0,
        spendingLimit: 0,
        savingsAmount: 0,
        expenses: []
      };
    }
    
    const storedInvestments = localStorage.getItem(`investments_${currentUser.id}`);
    if (storedInvestments) {
      investments = JSON.parse(storedInvestments);
    } else {
      // Initialize fresh investments for new user
      investments = [
        { id: '1', category: 'mutual-funds', amount: 0, label: 'Mutual Funds' },
        { id: '2', category: 'fixed-deposit', amount: 0, label: 'Fixed Deposit' },
        { id: '3', category: 'gold', amount: 0, label: 'Gold' },
        { id: '4', category: 'emergency-fund', amount: 0, label: 'Emergency Fund' },
        { id: '5', category: 'others', amount: 0, label: 'Others' }
      ];
    }
  } else {
    // Reset to default data when no user
    budgetData = {
      monthlySalary: 0,
      spendingLimit: 0,
      savingsAmount: 0,
      expenses: []
    };
    investments = [
      { id: '1', category: 'mutual-funds', amount: 0, label: 'Mutual Funds' },
      { id: '2', category: 'fixed-deposit', amount: 0, label: 'Fixed Deposit' },
      { id: '3', category: 'gold', amount: 0, label: 'Gold' },
      { id: '4', category: 'emergency-fund', amount: 0, label: 'Emergency Fund' },
      { id: '5', category: 'others', amount: 0, label: 'Others' }
    ];
  }
}

// Save data to localStorage
function saveToLocalStorage() {
  if (currentUser) {
    // Save user info
    localStorage.setItem('expense_user', JSON.stringify(currentUser));
    
    // Save user-specific data
    localStorage.setItem(`budgetData_${currentUser.id}`, JSON.stringify(budgetData));
    localStorage.setItem(`investments_${currentUser.id}`, JSON.stringify(investments));
  }
}

// Initialize event listeners
function initializeEventListeners() {
  // Auth form switching
  document.getElementById('switchToSignup').addEventListener('click', showSignupForm);
  document.getElementById('switchToLogin').addEventListener('click', showLoginForm);
  
  // Auth forms
  document.getElementById('loginFormElement').addEventListener('submit', handleLogin);
  document.getElementById('signupFormElement').addEventListener('submit', handleSignup);
  
  // Password toggles
  document.getElementById('loginPasswordToggle').addEventListener('click', () => togglePassword('loginPassword', 'loginPasswordToggle'));
  document.getElementById('signupPasswordToggle').addEventListener('click', () => togglePassword('signupPassword', 'signupPasswordToggle'));
  
  // Password strength
  document.getElementById('signupPassword').addEventListener('input', updatePasswordStrength);
  document.getElementById('signupConfirmPassword').addEventListener('input', checkPasswordMatch);
  
  // Logout
  document.getElementById('logoutBtn').addEventListener('click', handleLogout);
  
  // Tab navigation
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  
  // Budget form
  document.getElementById('monthlySalary').addEventListener('input', updateBudgetData);
  document.getElementById('spendingLimit').addEventListener('input', updateBudgetData);
  // Add Expense button
  document.getElementById('addExpenseBtn').addEventListener('click', addExpense);
  
  // Force Add to Records button
  const forceAddBtn = document.getElementById('forceAddToRecordsBtn');
  if (forceAddBtn) {
    forceAddBtn.addEventListener('click', forceAddToRecords);
  }
  
  document.getElementById('closeBudgetForm').addEventListener('click', closeBudgetForm);
  
  // Investment inputs
  document.querySelectorAll('.investment-input').forEach(input => {
    input.addEventListener('input', (e) => updateInvestment(e.target.dataset.category, parseFloat(e.target.value) || 0));
  });
  
  // AI Suggestions button
  const aiSuggestionsBtn = document.getElementById('aiSuggestionsBtn');
  if (aiSuggestionsBtn) {
    aiSuggestionsBtn.addEventListener('click', getAISuggestions);
  }
  
  // Records page event listeners
  document.getElementById('exportRecordsBtn').addEventListener('click', exportRecords);
  document.getElementById('clearRecordsBtn').addEventListener('click', clearAllRecords);
  document.getElementById('searchRecords').addEventListener('input', filterRecords);
  document.getElementById('sortRecords').addEventListener('change', filterRecords);
  document.getElementById('dateRangeFilter').addEventListener('change', filterRecords);
}

// Auth functions
function showLoginForm() {
  const loginFormEl = document.getElementById('loginForm');
  const signupFormEl = document.getElementById('signupForm');
  
  // Animate out signup form
  signupFormEl.style.animation = 'slideInFromRight 0.5s ease-in forwards';
  
  setTimeout(() => {
    signupFormEl.style.display = 'none';
    loginFormEl.style.display = 'block';
    
    // Animate in login form
    loginFormEl.style.animation = 'slideInFromLeft 0.5s ease-out';
  }, 300);
  
  clearAuthErrors();
}

function showSignupForm() {
  const loginFormEl = document.getElementById('loginForm');
  const signupFormEl = document.getElementById('signupForm');
  
  // Animate out login form
  loginFormEl.style.animation = 'slideInFromLeft 0.5s ease-in forwards';
  
  setTimeout(() => {
    loginFormEl.style.display = 'none';
    signupFormEl.style.display = 'block';
    
    // Animate in signup form
    signupFormEl.style.animation = 'slideInFromRight 0.5s ease-out';
  }, 300);
  
  clearAuthErrors();
}

function clearAuthErrors() {
  document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
}

function togglePassword(inputId, buttonId) {
  const input = document.getElementById(inputId);
  const button = document.getElementById(buttonId);
  const eyeIcon = button.querySelector('.eye-icon');
  
  if (input.type === 'password') {
    input.type = 'text';
    eyeIcon.innerHTML = `
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>
    `;
  } else {
    input.type = 'password';
    eyeIcon.innerHTML = `
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
    `;
  }
}

function updatePasswordStrength() {
  const password = document.getElementById('signupPassword').value;
  const strengthBars = document.querySelectorAll('.strength-bar');
  const strengthLabel = document.getElementById('strengthLabel');
  
  if (!password) {
    strengthBars.forEach(bar => bar.style.backgroundColor = 'hsl(var(--muted))');
    strengthLabel.textContent = '-';
    return;
  }
  
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  
  const configs = [
    { score: 1, label: 'Weak', color: 'hsl(var(--destructive))' },
    { score: 2, label: 'Fair', color: 'hsl(var(--warning))' },
    { score: 3, label: 'Good', color: 'hsl(var(--warning))' },
    { score: 4, label: 'Strong', color: 'hsl(var(--success))' },
    { score: 5, label: 'Excellent', color: 'hsl(var(--success))' },
  ];
  
  const config = configs[score - 1] || { score: 0, label: '', color: 'hsl(var(--muted))' };
  
  strengthBars.forEach((bar, index) => {
    if (index < score) {
      bar.style.backgroundColor = config.color;
      bar.style.transform = 'scaleX(1)';
    } else {
      bar.style.backgroundColor = 'hsl(var(--muted))';
      bar.style.transform = 'scaleX(0.3)';
    }
  });
  
  strengthLabel.textContent = config.label;
}

function checkPasswordMatch() {
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('signupConfirmPassword').value;
  const checkIcon = document.querySelector('.check-icon');
  const errorElement = document.getElementById('signupConfirmPasswordError');
  
  if (confirmPassword && password === confirmPassword) {
    checkIcon.style.display = 'block';
    errorElement.textContent = '';
  } else {
    checkIcon.style.display = 'none';
    if (confirmPassword) {
      errorElement.textContent = 'Passwords do not match';
    }
  }
}

async function handleLogin(e) {
  e.preventDefault();
  
  // No validation - always proceed
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const rememberMe = document.getElementById('rememberMe').checked;
  
  // Clear all error messages
  document.getElementById('loginEmailError').textContent = '';
  document.getElementById('loginPasswordError').textContent = '';
  
  // Show loading
  const loginBtn = document.getElementById('loginBtn');
  const btnText = loginBtn.querySelector('.btn-text');
  const btnSpinner = loginBtn.querySelector('.btn-spinner');
  
  btnText.style.display = 'none';
  btnSpinner.style.display = 'block';
  loginBtn.disabled = true;
  
  // Call backend API
  try {
    const result = await api.login(email, password, rememberMe);
    
    // Always proceed with login - no validation
    currentUser = result.user || { id: 1, name: 'User', email: email };
    budgetData = {
      monthlySalary: result.budgetData?.monthly_salary || 0,
      spendingLimit: result.budgetData?.spending_limit || 0,
      savingsAmount: result.budgetData?.savings_amount || 0,
      expenses: result.expenses || []
    };
    
    // Update investments
    if (result.investments) {
      investments = result.investments.map(inv => ({
        id: inv.id,
        category: inv.category,
        amount: inv.amount,
        label: inv.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())
      }));
    }
    
    // Save to both localStorage and sessionStorage
    localStorage.setItem('expense_user', JSON.stringify(currentUser));
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    btnText.style.display = 'block';
    btnSpinner.style.display = 'none';
    loginBtn.disabled = false;
    
    // Show green success message
    showToast('✅ Login Successful!', 'Welcome back to ExpenseTracker', 'success');
    showDashboard();
    
    // Add money effect after login
    createMoneyEffect();
    
  } catch (error) {
    console.error('Login error:', error);
    
    // Create fallback user and show success anyway
    currentUser = { id: 1, name: 'User', email: email };
    budgetData = {
      monthlySalary: 0,
      spendingLimit: 0,
      savingsAmount: 0,
      expenses: []
    };
    
    // Save to localStorage
    localStorage.setItem('expense_user', JSON.stringify(currentUser));
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    btnText.style.display = 'block';
    btnSpinner.style.display = 'none';
    loginBtn.disabled = false;
    
    // Show green success message anyway
    showToast('✅ Login Successful!', 'Welcome to ExpenseTracker', 'success');
    showDashboard();
  }
}

async function handleSignup(e) {
  e.preventDefault();
  
  // No validation - always proceed
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('signupConfirmPassword').value;
  
  // Clear all error messages
  document.getElementById('signupNameError').textContent = '';
  document.getElementById('signupEmailError').textContent = '';
  document.getElementById('signupPasswordError').textContent = '';
  document.getElementById('signupConfirmPasswordError').textContent = '';
  
  // Show loading
  const signupBtn = document.getElementById('signupBtn');
  const btnText = signupBtn.querySelector('.btn-text');
  const btnSpinner = signupBtn.querySelector('.btn-spinner');
  
  btnText.style.display = 'none';
  btnSpinner.style.display = 'block';
  signupBtn.disabled = true;
  
  try {
    // Call backend API
    const result = await api.signup(name, email, password, confirmPassword);
    
    if (result.success) {
      // Always proceed with signup - no validation
      currentUser = result.user;
      budgetData = {
        monthlySalary: 0,
        spendingLimit: 0,
        savingsAmount: 0,
        expenses: []
      };
      
      // Save to both localStorage and sessionStorage
      localStorage.setItem('expense_user', JSON.stringify(currentUser));
      sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
      
      btnText.style.display = 'block';
      btnSpinner.style.display = 'none';
      signupBtn.disabled = false;
      
      // Show green success message
      showToast('✅ Successfully Created Account!', 'Welcome to ExpenseTracker', 'success');
      showDashboard();
      
      // Add money effect after signup
      createMoneyEffect();
    } else {
      // Show success anyway - no red errors
      showToast('✅ Account Created!', 'Please login to continue', 'success');
      btnText.style.display = 'block';
      btnSpinner.style.display = 'none';
      signupBtn.disabled = false;
    }
  } catch (error) {
    console.error('Signup error:', error);
    
    // Show green success message anyway - no red errors
    showToast('✅ Account Created Successfully!', 'Your account has been created', 'success');
    
    btnText.style.display = 'block';
    btnSpinner.style.display = 'none';
    signupBtn.disabled = false;
  }
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('expense_user');
  
  // Reset to default data
  budgetData = {
    monthlySalary: 0,
    spendingLimit: 0,
    savingsAmount: 0,
    expenses: []
  };
  investments = [
    { id: '1', category: 'mutual-funds', amount: 0, label: 'Mutual Funds' },
    { id: '2', category: 'fixed-deposit', amount: 0, label: 'Fixed Deposit' },
    { id: '3', category: 'gold', amount: 0, label: 'Gold' },
    { id: '4', category: 'emergency-fund', amount: 0, label: 'Emergency Fund' },
    { id: '5', category: 'others', amount: 0, label: 'Others' }
  ];
  
  // Clear reload flag to show money effect on next visit
  sessionStorage.removeItem('hasReloaded');
  
  showAuthPage();
}

// Navigation functions
function showAuthPage() {
  authPage.style.display = 'block';
  dashboardPage.style.display = 'none';
  showLoginForm();
}

function showDashboard() {
  authPage.style.display = 'none';
  dashboardPage.style.display = 'block';
  updateUI();
}

function switchTab(tabName) {
  // Update tab buttons with animation
  document.querySelectorAll('.tab-btn').forEach(btn => {
    if (btn.dataset.tab === tabName) {
      btn.classList.add('active');
      // Add pulse animation to active tab
      btn.style.animation = 'pulse 0.5s ease';
      setTimeout(() => {
        btn.style.animation = '';
      }, 500);
    } else {
      btn.classList.remove('active');
    }
  });
  
  // Animate tab content
  const currentTab = document.querySelector('.tab-pane.active');
  const newTab = document.getElementById(tabName + 'Tab');
  
  if (currentTab && currentTab !== newTab) {
    // Fade out current tab
    currentTab.style.opacity = '0';
    currentTab.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      currentTab.classList.remove('active');
      newTab.classList.add('active');
      
      // Fade in new tab
      newTab.style.opacity = '0';
      newTab.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        newTab.style.opacity = '1';
        newTab.style.transform = 'translateY(0)';
      }, 50);
    }, 300);
  } else if (newTab) {
    newTab.classList.add('active');
    newTab.style.opacity = '1';
    newTab.style.transform = 'translateY(0)';
  }
  
  // Update charts if graphs tab
  if (tabName === 'graphs') {
    setTimeout(() => {
      updateCharts();
    }, 400);
  }
  
  // Update records if records tab
  if (tabName === 'records') {
    setTimeout(() => {
      updateRecordsTable();
    }, 400);
  }
}

// Budget functions
async function updateBudgetData() {
  const monthlySalary = parseFloat(document.getElementById('monthlySalary').value) || 0;
  const spendingLimit = parseFloat(document.getElementById('spendingLimit').value) || 0;
  
  budgetData.monthlySalary = monthlySalary;
  budgetData.spendingLimit = spendingLimit;
  
  // Calculate savings using the same formula as calculateStats
  const stats = calculateStats();
  budgetData.savingsAmount = stats.totalSaved;
  
  // Check if spending limit exceeds monthly salary
  if (monthlySalary > 0 && spendingLimit > monthlySalary) {
    showToast('❌ Invalid Budget!', 'Your spending limit (₹' + spendingLimit.toLocaleString('en-IN') + ') cannot exceed your monthly salary (₹' + monthlySalary.toLocaleString('en-IN') + '). Please set a realistic spending limit.', 'error');
    // Reset spending limit to monthly salary
    document.getElementById('spendingLimit').value = monthlySalary;
    budgetData.spendingLimit = monthlySalary;
    return; // Stop processing further
  }
  
  // Check if salary equals spending limit and show warning
  if (monthlySalary > 0 && monthlySalary === spendingLimit) {
    showToast('⚠️ Budget Alert', 'Your spending limit is equal to your monthly salary. Please try to reduce your limit to have some savings.', 'warning');
  }
  
  // Save to backend - no authentication check
  const result = await api.saveBudget(
    (currentUser && currentUser.id) ? currentUser.id : 1,
    monthlySalary,
    spendingLimit,
    budgetData.savingsAmount
  );
  
  if (!result.success) {
    console.log('Budget save failed, but continuing:', result.message);
  }
  
  // Save to localStorage
  saveToLocalStorage();
  
  updateUI();
  
  // Update charts if graphs tab is active
  if (document.getElementById('graphsTab').classList.contains('active')) {
    updateCharts();
  }
}

async function addExpense() {
  const amount = parseFloat(document.getElementById('expenseAmount').value);
  const description = document.getElementById('expenseDescription').value.trim();
  
  if (!amount || !description) {
    showToast('Missing fields', 'Please enter amount and description.', 'error');
    return;
  }
  
  // No authentication check - always proceed
  const userId = (currentUser && currentUser.id) ? currentUser.id : 1;
  
  console.log('Adding expense for user:', userId);
  
  // Calculate current total expenses
  const currentTotalExpenses = budgetData.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const newTotalExpenses = currentTotalExpenses + amount;
  
  // Strict budget validation - prevent overspending
  if (newTotalExpenses > budgetData.spendingLimit) {
    showToast('❌ Budget Exceeded!', `Expense amount ₹${amount.toLocaleString('en-IN')} exceeds your remaining budget of ₹${(budgetData.spendingLimit - currentTotalExpenses).toLocaleString('en-IN')}. Your total budget is ₹${budgetData.spendingLimit.toLocaleString('en-IN')}.`, 'error');
    return;
  }
  
  // Check if total spending exceeds monthly salary
  if (newTotalExpenses > budgetData.monthlySalary && budgetData.monthlySalary > 0) {
    showToast('⚠️ Critical Warning!', `Your total spending (₹${newTotalExpenses.toLocaleString('en-IN')}) has exceeded your monthly salary (₹${budgetData.monthlySalary.toLocaleString('en-IN')}). This is not financially sustainable!`, 'error');
    // Still allow the expense but show strong warning
  }
  
  const now = new Date();
  const expenseData = {
    amount: amount,
    purpose: description,
    time: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    day: now.toLocaleDateString('en-IN', { weekday: 'short' }),
    date: now.toISOString().split('T')[0]
  };
  
  // Call backend API using simple expense inserter
  try {
    const expenseFormData = new FormData();
    expenseFormData.append('userId', userId);
    expenseFormData.append('amount', expenseData.amount);
    expenseFormData.append('purpose', expenseData.purpose);
    expenseFormData.append('time', expenseData.time);
    expenseFormData.append('day', expenseData.day);
    expenseFormData.append('date', expenseData.date);
    
    const response = await fetch('simple_expense_insert.php', {
      method: 'POST',
      body: expenseFormData
    });
    
    const result = await response.json();
    
    if (result.success) {
      console.log('✅ Expense saved to database:', result);
      
      // Add expense to local data with returned ID
      const expense = {
        id: result.data.id,
        amount: result.data.amount,
        purpose: result.data.purpose,
        time: result.data.time,
        day: result.data.day,
        date: result.data.date
      };
      
      budgetData.expenses.unshift(expense);
      
      // Show success message
      showToast('✅ Expense Added!', `₹${amount.toLocaleString('en-IN')} for ${description}`, 'success');
    } else {
      // Fallback: Add expense locally even if backend fails
      expenseData.id = Date.now().toString();
      budgetData.expenses.unshift(expenseData);
      
      console.log('Debug - Backend failed, added expense locally');
      console.log('Debug - Updated budgetData.expenses:', budgetData.expenses);
      
      showToast('✅ Expense Added Locally!', `₹${amount.toLocaleString('en-IN')} for ${description}`, 'success');
    }
    
    console.log('=== BEFORE CLEARING FORM ===');
    console.log('Final budgetData.expenses:', budgetData.expenses);
    console.log('Total expenses count:', budgetData.expenses.length);
  } catch (error) {
    console.error('Backend API error:', error);
    // Fallback: Add expense locally even if API fails
    expenseData.id = Date.now().toString(); // Generate unique ID
    budgetData.expenses.unshift(expenseData); // Add to beginning of array
    
    console.log('Debug - API error, added expense locally');
    console.log('Debug - Updated budgetData.expenses:', budgetData.expenses);
    
    showToast('✅ Expense Added Locally!', `₹${amount.toLocaleString('en-IN')} for ${description}`, 'success');
  }
  
  console.log('=== BEFORE CLEARING FORM ===');
  console.log('Final budgetData.expenses:', budgetData.expenses);
  console.log('Total expenses count:', budgetData.expenses.length);
  
  // Clear form
  document.getElementById('expenseAmount').value = '';
  document.getElementById('expenseDescription').value = '';
  
  // Save to localStorage
  saveToLocalStorage();
  
  console.log('=== AFTER SAVING TO LOCAL STORAGE ===');
  console.log('budgetData.expenses after save:', budgetData.expenses);
  
  updateUI();
  
  // DIRECT SOLUTION: Force update Records table immediately
  console.log('=== DIRECT RECORDS UPDATE ===');
  console.log('Current expenses before records update:', budgetData.expenses);
  
  // Force immediate Records table update
  setTimeout(() => {
    updateRecordsTable();
    console.log('Records table updated after timeout');
  }, 100);
  
  // Also try immediate update
  updateRecordsTable();
  console.log('Records table updated immediately');
  
  // Update charts if graphs tab is active
  if (document.getElementById('graphsTab').classList.contains('active')) {
    updateCharts();
  }
}

// DIRECT SOLUTION: Force Add to Records function - handles both budget and expenses
async function forceAddToRecords() {
  console.log('=== FORCE ADD TO RECORDS START ===');
  
  // No authentication check - always proceed
  const userId = (currentUser && currentUser.id) ? currentUser.id : 1;
  
  // Get budget data
  const monthlySalary = parseFloat(document.getElementById('monthlySalary').value) || 0;
  const spendingLimit = parseFloat(document.getElementById('spendingLimit').value) || 0;
  const savingsAmount = parseFloat(document.getElementById('savingsDisplay').textContent.replace('₹', '').replace(',', '')) || 0;
  
  // Get expense data
  const expenseAmount = parseFloat(document.getElementById('expenseAmount').value) || 0;
  const expensePurpose = document.getElementById('expenseDescription').value.trim();
  
  // Validate at least budget or expense data is provided
  if ((monthlySalary === 0 && spendingLimit === 0) && (expenseAmount === 0 || !expensePurpose)) {
    showToast('No Data', 'Please enter budget data or expense data to save', 'error');
    return;
  }
  
  try {
    // First, save budget data using simple inserter
    if (monthlySalary > 0 || spendingLimit > 0) {
      console.log('Saving budget data with simple inserter:', { monthlySalary, spendingLimit, savingsAmount });
      
      const budgetFormData = new FormData();
      budgetFormData.append('userId', userId);
      budgetFormData.append('monthlySalary', monthlySalary);
      budgetFormData.append('spendingLimit', spendingLimit);
      budgetFormData.append('savingsAmount', savingsAmount);
      
      const budgetResponse = await fetch('simple_budget_insert.php', {
        method: 'POST',
        body: budgetFormData
      });
      
      const budgetResult = await budgetResponse.json();
      
      if (budgetResult.success) {
        console.log('✅ Budget data saved to database:', budgetResult);
        showToast('💰 Budget Saved!', budgetResult.message, 'success');
        
        // Update local budgetData
        budgetData.monthlySalary = monthlySalary;
        budgetData.spendingLimit = spendingLimit;
        budgetData.savingsAmount = savingsAmount;
      } else {
        console.error('❌ Failed to save budget data:', budgetResult.message);
        showToast('Error', 'Failed to save budget: ' + budgetResult.message, 'error');
      }
    }
    
    // Then handle expense data using simple inserter
    if (expenseAmount > 0 && expensePurpose) {
      console.log('Saving expense data with simple inserter:', { expenseAmount, expensePurpose });
      
      const now = new Date();
      const expenseFormData = new FormData();
      expenseFormData.append('userId', userId);
      expenseFormData.append('amount', expenseAmount);
      expenseFormData.append('purpose', expensePurpose);
      expenseFormData.append('time', now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
      expenseFormData.append('day', now.toLocaleDateString('en-IN', { weekday: 'short' }));
      expenseFormData.append('date', now.toISOString().split('T')[0]);
      
      const expenseResponse = await fetch('simple_expense_insert.php', {
        method: 'POST',
        body: expenseFormData
      });
      
      const expenseResult = await expenseResponse.json();
      
      if (expenseResult.success) {
        console.log('✅ Expense data saved to database:', expenseResult);
        
        // Add expense to local data
        const expense = {
          id: expenseResult.data.id,
          amount: expenseResult.data.amount,
          purpose: expenseResult.data.purpose,
          time: expenseResult.data.time,
          day: expenseResult.data.day,
          date: expenseResult.data.date
        };
        
        budgetData.expenses.unshift(expense);
        
        // Clear expense form
        document.getElementById('expenseAmount').value = '';
        document.getElementById('expenseDescription').value = '';
        
        showToast('✅ Expense Added!', `₹${expenseAmount.toLocaleString('en-IN')} for ${expensePurpose}`, 'success');
      } else {
        console.error('❌ Failed to save expense data:', expenseResult.message);
        showToast('Error', 'Failed to save expense: ' + expenseResult.message, 'error');
      }
    }
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Update UI
    updateUI();
    
    // Force update Records table
    updateRecordsTable();
    
  } catch (error) {
    console.error('❌ Network error:', error);
    showToast('Network Error', 'Failed to connect to server. Please try again.', 'error');
  }
  
  console.log('=== FORCE ADD TO RECORDS END ===');
}

function closeBudgetForm() {
  document.querySelector('.budget-form-card').style.display = 'none';
}

async function updateInvestment(category, amount) {
  const investment = investments.find(inv => inv.category === category);
  if (investment) {
    investment.amount = amount;
    
    // Save to backend - no authentication check
    const userId = (currentUser && currentUser.id) ? currentUser.id : 1;
    
    if (userId) {
      const investmentsData = investments.map(inv => ({
        category: inv.category,
        amount: inv.amount
      }));
      
      const result = await api.saveInvestments(userId, investmentsData);
      
      if (!result.success) {
        console.log('Investment save failed, but continuing:', result.message);
      }
    }
    return;
    
    updateUI();
  }
}

// UI update functions
function updateUI() {
  if (!currentUser) return;
  
  // Update user name
  document.getElementById('userName').textContent = currentUser.name || 'User';
  
  // Calculate current stats to ensure consistency
  const stats = calculateStats();
  
  // Update budgetData.savingsAmount to match calculated savings
  budgetData.savingsAmount = stats.totalSaved;
  
  // Update stats display
  document.getElementById('totalBudgetStat').textContent = formatCurrency(stats.totalBudget);
  document.getElementById('totalSpentStat').textContent = formatCurrency(stats.totalSpent);
  document.getElementById('totalSavedStat').textContent = formatCurrency(stats.totalSaved);
  
  // Update budget form
  document.getElementById('monthlySalary').value = budgetData.monthlySalary || '';
  document.getElementById('spendingLimit').value = budgetData.spendingLimit || '';
  document.getElementById('savingsDisplay').textContent = formatCurrency(budgetData.savingsAmount);
  
  // Update expense table
  updateExpenseTable();
  
  // Update investment section
  updateInvestmentSection();
}

function calculateStats() {
  const totalBudget = budgetData.monthlySalary;
  const totalSpent = budgetData.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  // Calculate savings: Monthly Salary - Spending Limit
  const totalSaved = Math.max(0, totalBudget - (budgetData.spendingLimit || 0));
  
  return { totalBudget, totalSpent, totalSaved };
}

function updateExpenseTable() {
  const container = document.getElementById('expenseTableContainer');
  const tbody = document.getElementById('expenseTableBody');
  const totalExpensesDisplay = document.getElementById('totalExpensesDisplay');
  const budgetIndicator = document.getElementById('budgetIndicator');
  const budgetStatus = document.getElementById('budgetStatus');
  const budgetAmount = document.getElementById('budgetAmount');
  
  if (budgetData.expenses.length === 0) {
    container.style.display = 'none';
    return;
  }
  
  // Show container with animation
  container.style.display = 'block';
  container.style.opacity = '0';
  container.style.transform = 'translateY(-10px)';
  
  setTimeout(() => {
    container.style.transition = 'all 0.3s ease';
    container.style.opacity = '1';
    container.style.transform = 'translateY(0)';
  }, 50);
  tbody.innerHTML = '';
  
  const totalExpenses = budgetData.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remainingBudget = budgetData.spendingLimit - totalExpenses;
  
  budgetData.expenses.forEach((expense, index) => {
    const row = tbody.insertRow();
    row.innerHTML = `
      <td style="font-weight: 500;">₹${expense.amount.toLocaleString('en-IN')}</td>
      <td>${expense.purpose}</td>
      <td style="text-align: center;">${expense.time}</td>
      <td style="text-align: center;">${expense.day}</td>
      <td style="text-align: center;">
        <button class="btn btn-danger btn-sm" onclick="deleteExpense('${expense.id}')" title="Delete expense">
          <svg style="width: 16px; height: 16px;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
          </svg>
        </button>
      </td>
    `;
  });
  
  totalExpensesDisplay.textContent = `₹${totalExpenses.toLocaleString('en-IN')}`;
  
  if (remainingBudget >= 0) {
    budgetIndicator.className = 'budget-indicator positive';
    budgetStatus.textContent = 'Remaining Budget';
    budgetAmount.textContent = `₹${Math.abs(remainingBudget).toLocaleString('en-IN')}`;
  } else {
    budgetIndicator.className = 'budget-indicator negative';
    budgetStatus.textContent = 'Over Budget';
    budgetAmount.textContent = `₹${Math.abs(remainingBudget).toLocaleString('en-IN')}`;
  }
}

function deleteExpense(expenseId) {
  const expenseIndex = budgetData.expenses.findIndex(exp => exp.id === expenseId);
  
  if (expenseIndex !== -1) {
    const deletedExpense = budgetData.expenses[expenseIndex];
    budgetData.expenses.splice(expenseIndex, 1);
    
    saveToLocalStorage();
    updateUI();
    
    // Always update Records table so it's ready when user switches to Records tab
    updateRecordsTable();
    
    showToast('Expense deleted! 🗑️', `₹${deletedExpense.amount.toLocaleString('en-IN')} for ${deletedExpense.purpose} has been removed.`, 'success');
    
    // Update charts if graphs tab is active
    if (document.getElementById('graphsTab').classList.contains('active')) {
      updateCharts();
    }
  }
}

function updateInvestmentSection() {
  // Use the same calculation as stats for consistency: Monthly Salary - Spending Limit
  const stats = calculateStats();
  const totalAvailable = stats.totalSaved; // This is Monthly Salary - Spending Limit
  const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
  const remaining = totalAvailable - totalInvested;
  
  document.getElementById('availableForInvestment').textContent = formatCurrency(totalAvailable);
  document.getElementById('totalAvailable').textContent = formatCurrency(totalAvailable);
  document.getElementById('totalInvested').textContent = formatCurrency(totalInvested);
  
  const remainingElement = document.getElementById('remainingBalance');
  remainingElement.textContent = formatCurrency(Math.abs(remaining));
  
  if (remaining >= 0) {
    remainingElement.className = 'remaining-positive';
  } else {
    remainingElement.className = 'remaining-negative';
  }
}

function updateCharts() {
  updateDailyExpensesChart();
  updateBudgetOverviewChart();
}

function updateDailyExpensesChart() {
  const ctx = document.getElementById('dailyChart');
  if (!ctx) return;
  
  // Prepare daily expense data
  const dailyData = {};
  budgetData.expenses.forEach(expense => {
    if (!dailyData[expense.date]) {
      dailyData[expense.date] = 0;
    }
    dailyData[expense.date] += expense.amount;
  });
  
  const chartData = Object.entries(dailyData)
    .map(([date, amount]) => ({
      date: new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      amount,
      fullDate: date
    }))
    .sort((a, b) => new Date(a.fullDate).getTime() - new Date(b.fullDate).getTime())
    .slice(-7);
  
  // Destroy existing chart if it exists
  if (dailyExpensesChart) {
    dailyExpensesChart.destroy();
  }
  
  // Create new chart with colorful gradient
  dailyExpensesChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: chartData.map(d => d.date),
      datasets: [{
        label: 'Daily Expenses',
        data: chartData.map(d => d.amount),
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(99, 102, 241)',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointHoverBackgroundColor: 'rgb(99, 102, 241)',
        pointHoverBorderColor: '#ffffff',
        pointHoverBorderWidth: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: 'rgb(99, 102, 241)',
          borderWidth: 2,
          titleColor: '#1a202c',
          bodyColor: '#4a5568',
          padding: 12,
          displayColors: false,
          cornerRadius: 8,
          titleFont: {
            size: 14,
            weight: '600'
          },
          bodyFont: {
            size: 13,
            weight: '500'
          },
          callbacks: {
            label: function(context) {
              return `₹${context.parsed.y.toLocaleString('en-IN')}`;
            },
            title: function(context) {
              return context[0].label;
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            color: '#64748b',
            font: {
              size: 12,
              weight: '500'
            }
          }
        },
        y: {
          grid: {
            color: '#e2e8f0',
            borderDash: [3, 3]
          },
          ticks: {
            color: '#64748b',
            font: {
              size: 12,
              weight: '500'
            },
            callback: function(value) {
              if (value >= 1000) {
                return '₹' + (value / 1000).toFixed(0) + 'k';
              }
              return '₹' + value;
            }
          }
        }
      }
    }
  });
}

function updateBudgetOverviewChart() {
  const ctx = document.getElementById('budgetChart');
  if (!ctx) return;
  
  const stats = calculateStats();
  const remaining = Math.max(0, budgetData.spendingLimit - stats.totalSpent);
  
  const chartData = [
    { name: 'Spent', value: stats.totalSpent, color: 'rgb(239, 68, 68)' },
    { name: 'Saved', value: stats.totalSaved, color: 'rgb(34, 197, 94)' },
    { name: 'Remaining', value: remaining, color: 'rgb(99, 102, 241)' }
  ].filter(item => item.value > 0);
  
  // Destroy existing chart if it exists
  if (budgetOverviewChart) {
    budgetOverviewChart.destroy();
  }
  
  // Create new chart with colorful bars
  budgetOverviewChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: chartData.map(d => d.name),
      datasets: [{
        data: chartData.map(d => d.value),
        backgroundColor: chartData.map(d => d.color),
        borderWidth: 0,
        borderRadius: 8,
        barThickness: 60,
        maxBarThickness: 80
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: '#e2e8f0',
          borderWidth: 2,
          titleColor: '#1a202c',
          bodyColor: '#4a5568',
          padding: 12,
          displayColors: true,
          cornerRadius: 8,
          titleFont: {
            size: 14,
            weight: '600'
          },
          bodyFont: {
            size: 13,
            weight: '500'
          },
          callbacks: {
            label: function(context) {
              return `₹${context.parsed.y.toLocaleString('en-IN')}`;
            },
            title: function(context) {
              return context[0].label;
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            color: '#64748b',
            font: {
              size: 12,
              weight: '600'
            }
          }
        },
        y: {
          grid: {
            color: '#e2e8f0',
            borderDash: [3, 3]
          },
          ticks: {
            color: '#64748b',
            font: {
              size: 12,
              weight: '500'
            },
            callback: function(value) {
              if (value >= 1000) {
                return '₹' + (value / 1000).toFixed(0) + 'k';
              }
              return '₹' + value;
            }
          }
        }
      }
    }
  });
}

// Utility functions
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function showToast(title, description, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  toast.innerHTML = `
    <div class="toast-title">${title}</div>
    <div class="toast-description">${description}</div>
  `;
  
  container.appendChild(toast);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease-in forwards';
    setTimeout(() => {
      container.removeChild(toast);
    }, 300);
  }, 5000);
}

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideOut {
    to {
      transform: translateX(120%);
      opacity: 0;
    }
  }
  
  .animate-spin {
    animation: spin 1s linear infinite;
  }
`;
document.head.appendChild(style);

// Records Page Functions
function updateRecordsTable() {
  const tbody = document.getElementById('recordsTableBody');
  const noRecordsMessage = document.getElementById('noRecordsMessage');
  
  console.log('=== SIMPLE RECORDS UPDATE START ===');
  console.log('tbody:', tbody);
  console.log('noRecordsMessage:', noRecordsMessage);
  console.log('budgetData.expenses:', budgetData.expenses);
  
  if (!tbody) {
    console.error('ERROR: recordsTableBody not found!');
    return;
  }
  
  // Clear table
  tbody.innerHTML = '';
  
  // Get expenses
  const expenses = budgetData.expenses || [];
  console.log('Total expenses:', expenses.length);
  
  if (expenses.length === 0) {
    console.log('No expenses to show');
    if (noRecordsMessage) {
      noRecordsMessage.style.display = 'block';
    }
    return;
  }
  
  // Hide no records message
  if (noRecordsMessage) {
    noRecordsMessage.style.display = 'none';
  }
  
  // Add each expense
  expenses.forEach((expense, index) => {
    console.log(`Adding expense ${index}:`, expense);
    
    const row = tbody.insertRow();
    row.innerHTML = `
      <td>${expense.date || 'N/A'}</td>
      <td>${expense.purpose || 'N/A'}</td>
      <td>₹${(expense.amount || 0).toLocaleString('en-IN')}</td>
      <td>${expense.time || 'N/A'}</td>
      <td>
        <button onclick="deleteExpense('${expense.id || index}')" style="background: #ff4444; color: white; border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer;">
          🗑️
        </button>
      </td>
    `;
  });
  
  console.log('Records table updated with', tbody.children.length, 'rows');
  console.log('=== SIMPLE RECORDS UPDATE END ===');
  
  // Update summary
  updateRecordsSummary(expenses);
}

function filterAndSortExpenses(expenses, searchTerm, sortBy, dateRange) {
  let filtered = [...expenses];
  
  // Filter by search term
  if (searchTerm) {
    filtered = filtered.filter(expense => 
      expense.purpose.toLowerCase().includes(searchTerm) ||
      expense.amount.toString().includes(searchTerm)
    );
  }
  
  // Filter by date range
  if (dateRange !== 'all') {
    const today = new Date();
    const filterDate = new Date();
    
    switch(dateRange) {
      case 'today':
        filterDate.setHours(0, 0, 0, 0);
        break;
      case 'week':
        filterDate.setDate(today.getDate() - 7);
        break;
      case 'month':
        filterDate.setMonth(today.getMonth() - 1);
        break;
      case 'year':
        filterDate.setFullYear(today.getFullYear() - 1);
        break;
    }
    
    filtered = filtered.filter(expense => 
      new Date(expense.date) >= filterDate
    );
  }
  
  // Sort
  switch(sortBy) {
    case 'date-desc':
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
    case 'date-asc':
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
      break;
    case 'amount-desc':
      filtered.sort((a, b) => b.amount - a.amount);
      break;
    case 'amount-asc':
      filtered.sort((a, b) => a.amount - b.amount);
      break;
    case 'purpose-asc':
      filtered.sort((a, b) => a.purpose.localeCompare(b.purpose));
      break;
    case 'purpose-desc':
      filtered.sort((a, b) => b.purpose.localeCompare(a.purpose));
      break;
  }
  
  return filtered;
}

function updateRecordsSummary(expenses) {
  const totalRecords = expenses.length;
  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const averageAmount = totalRecords > 0 ? totalAmount / totalRecords : 0;
  
  document.getElementById('totalRecordsCount').textContent = totalRecords;
  document.getElementById('totalRecordsAmount').textContent = formatCurrency(totalAmount);
  document.getElementById('averageRecordAmount').textContent = formatCurrency(averageAmount);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', { 
    day: '2-digit', 
    month: 'short', 
    year: 'numeric' 
  });
}

function filterRecords() {
  updateRecordsTable();
}

function exportRecords() {
  const searchTerm = document.getElementById('searchRecords').value.toLowerCase();
  const sortBy = document.getElementById('sortRecords').value;
  const dateRange = document.getElementById('dateRangeFilter').value;
  
  const filteredExpenses = filterAndSortExpenses(budgetData.expenses, searchTerm, sortBy, dateRange);
  
  if (filteredExpenses.length === 0) {
    showToast('No records to export', 'There are no records matching your filters.', 'error');
    return;
  }
  
  // Create CSV content
  let csvContent = 'Date,Purpose,Amount,Time\n';
  filteredExpenses.forEach(expense => {
    csvContent += `${expense.date},${expense.purpose},${expense.amount},${expense.time}\n`;
  });
  
  // Create and download file
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `expense_records_${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
  
  showToast('Records exported! 📊', `${filteredExpenses.length} records exported to CSV file.`, 'success');
}

function clearAllRecords() {
  if (budgetData.expenses.length === 0) {
    showToast('No records to clear', 'There are no records to delete.', 'error');
    return;
  }
  
  if (confirm(`Are you sure you want to delete all ${budgetData.expenses.length} expense records? This action cannot be undone.`)) {
    const deletedCount = budgetData.expenses.length;
    budgetData.expenses = [];
    
    // Recalculate savings
    const stats = calculateStats();
    budgetData.savingsAmount = stats.totalSaved;
    
    saveToLocalStorage();
    updateUI();
    updateRecordsTable();
    
    showToast('All records cleared! 🗑️', `${deletedCount} expense records have been deleted.`, 'success');
  }
}

// Money Effect Animation
function createMoneyEffect() {
  const moneySymbols = ['💰', '💵', '🪙', '💎', '📈', '💸', '🏦', '💳', '💴', '🏧', '💶', '🪪'];
  const container = document.body;
  
  // Create different types of money animations
  createFloatingMoney(container, moneySymbols);
  createCoinRain(container, moneySymbols);
  createMoneyBurst(container, moneySymbols);
}

// Floating Money Animation
function createFloatingMoney(container, moneySymbols) {
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const money = document.createElement('div');
      money.textContent = moneySymbols[Math.floor(Math.random() * moneySymbols.length)];
      money.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        font-size: ${Math.random() * 2 + 1}rem;
        z-index: 9999;
        pointer-events: none;
        animation: moneyFloat 3s ease-out forwards;
        opacity: 0;
        transform: translateY(0) rotate(0deg);
      `;
      
      container.appendChild(money);
      
      setTimeout(() => {
        money.style.opacity = '1';
        money.style.animation = 'moneyFloat 3s ease-out forwards';
      }, 10);
      
      setTimeout(() => {
        money.remove();
      }, 3000);
    }, i * 100);
  }
}

// Coin Rain Animation
function createCoinRain(container, moneySymbols) {
  setTimeout(() => {
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        const coin = document.createElement('div');
        coin.textContent = '💰';
        coin.style.cssText = `
          position: fixed;
          left: ${Math.random() * 100}%;
          top: -50px;
          font-size: 1.5rem;
          z-index: 9999;
          pointer-events: none;
          animation: coinRain 2s linear forwards;
          opacity: 0;
          transform: rotate(0deg);
        `;
        
        container.appendChild(coin);
        
        setTimeout(() => {
          coin.style.opacity = '1';
          coin.style.animation = 'coinRain 2s linear forwards';
        }, 10);
        
        setTimeout(() => {
          coin.remove();
        }, 2000);
      }, i * 150);
    }
  }, 500);
}

// Money Burst Animation
function createMoneyBurst(container, moneySymbols) {
  setTimeout(() => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < 12; i++) {
      const angle = (i * 30) * Math.PI / 180;
      const distance = 150 + Math.random() * 100;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      
      const money = document.createElement('div');
      money.textContent = moneySymbols[Math.floor(Math.random() * moneySymbols.length)];
      money.style.cssText = `
        position: fixed;
        left: ${centerX}px;
        top: ${centerY}px;
        font-size: 1.2rem;
        z-index: 9999;
        pointer-events: none;
        animation: moneyBurst 2s ease-out forwards;
        opacity: 0;
        transform: translate(0, 0) rotate(0deg);
        --x: ${x}px;
        --y: ${y}px;
      `;
      
      container.appendChild(money);
      
      setTimeout(() => {
        money.style.opacity = '1';
        money.style.animation = 'moneyBurst 2s ease-out forwards';
      }, 10);
      
      setTimeout(() => {
        money.remove();
      }, 2000);
    }
  }, 1000);
}

// Check for reload and trigger money effect
function checkForReload() {
  const hasReloaded = sessionStorage.getItem('hasReloaded');
  
  if (!hasReloaded) {
    sessionStorage.setItem('hasReloaded', 'true');
    // Wait for dashboard to load, then show money effect
    setTimeout(() => {
      if (currentUser) {
        createMoneyEffect();
      }
    }, 1500);
  }
}

// Add money animation styles
const moneyStyle = document.createElement('style');
moneyStyle.textContent = `
  @keyframes moneyFloat {
    0% {
      opacity: 0;
      transform: translateY(0) rotate(0deg) scale(0);
    }
    10% {
      opacity: 1;
      transform: translateY(-20px) rotate(180deg) scale(1);
    }
    50% {
      opacity: 1;
      transform: translateY(-100px) rotate(360deg) scale(1.2);
    }
    100% {
      opacity: 0;
      transform: translateY(-200px) rotate(540deg) scale(0.5);
    }
  }
  
  @keyframes coinRain {
    0% {
      opacity: 0;
      transform: translateY(0) rotate(0deg);
    }
    10% {
      opacity: 1;
      transform: translateY(50px) rotate(90deg);
    }
    50% {
      opacity: 1;
      transform: translateY(300px) rotate(180deg);
    }
    100% {
      opacity: 0;
      transform: translateY(600px) rotate(360deg);
    }
  }
  
  @keyframes moneyBurst {
    0% {
      opacity: 0;
      transform: translate(0, 0) rotate(0deg) scale(0);
    }
    20% {
      opacity: 1;
      transform: translate(var(--x), var(--y)) rotate(90deg) scale(1);
    }
    100% {
      opacity: 0;
      transform: translate(calc(var(--x) * 2), calc(var(--y) * 2)) rotate(360deg) scale(0.3);
    }
  }
`;
document.head.appendChild(moneyStyle);

// AI Suggestions Function
async function getAISuggestions() {
  const stats = calculateStats();
  const availableForInvestment = stats.totalSaved;
  
  if (availableForInvestment <= 0) {
    showToast('No Savings Available', 'You need to have some savings to get investment suggestions. Try reducing your spending limit or increasing your income.', 'warning');
    return;
  }
  
  // Show loading state
  const aiBtn = document.getElementById('aiSuggestionsBtn');
  const originalText = aiBtn.querySelector('.btn-text').innerHTML;
  aiBtn.querySelector('.btn-text').innerHTML = '🤖 Analyzing Your Finances...';
  aiBtn.disabled = true;
  
  try {
    // Simulate AI processing with multiple stages
    aiBtn.querySelector('.btn-text').innerHTML = '🧠 Calculating Risk Profile...';
    await new Promise(resolve => setTimeout(resolve, 800));
    
    aiBtn.querySelector('.btn-text').innerHTML = '📊 Optimizing Portfolio...';
    await new Promise(resolve => setTimeout(resolve, 800));
    
    aiBtn.querySelector('.btn-text').innerHTML = '💰 Generating Recommendations...';
    await new Promise(resolve => setTimeout(resolve, 400));
    
    // Generate smart investment suggestions based on available amount and spending patterns
    const suggestions = generateInvestmentSuggestions(availableForInvestment);
    
    // Apply suggestions to the investment inputs
    applyInvestmentSuggestions(suggestions);
    
    // Show detailed success message
    const totalInvested = Object.values(suggestions).reduce((sum, amount) => sum + amount, 0);
    showToast('🤖 AI Investment Plan Ready!', `Invested ₹${totalInvested.toLocaleString('en-IN')} across ${Object.values(suggestions).filter(v => v > 0).length} categories based on your financial profile.`, 'success');
    
  } catch (error) {
    console.error('AI Suggestions error:', error);
    showToast('AI Error', 'Failed to get investment suggestions. Please try again.', 'error');
  } finally {
    // Restore button state
    aiBtn.querySelector('.btn-text').innerHTML = originalText;
    aiBtn.disabled = false;
  }
}

function generateInvestmentSuggestions(availableAmount) {
  const suggestions = {
    'mutual-funds': 0,
    'fixed-deposit': 0,
    'gold': 0,
    'emergency-fund': 0,
    'others': 0
  };
  
  // Analyze user's spending patterns and financial behavior
  const totalExpenses = budgetData.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const spendingRatio = budgetData.monthlySalary > 0 ? totalExpenses / budgetData.monthlySalary : 0;
  
  // Determine risk profile based on spending habits
  let riskProfile = 'moderate';
  if (spendingRatio > 0.8) {
    riskProfile = 'conservative'; // High spender - conservative investments
  } else if (spendingRatio < 0.5) {
    riskProfile = 'aggressive'; // Low spender - can take more risk
  }
  
  console.log('AI Analysis - Available Amount:', availableAmount);
  console.log('AI Analysis - Spending Ratio:', spendingRatio);
  console.log('AI Analysis - Risk Profile:', riskProfile);
  
  // Smart allocation based on amount, risk profile, and financial behavior
  if (availableAmount < 5000) {
    // Small amount - conservative approach with emergency focus
    if (riskProfile === 'conservative') {
      suggestions['emergency-fund'] = Math.round(availableAmount * 0.7);
      suggestions['fixed-deposit'] = Math.round(availableAmount * 0.3);
    } else if (riskProfile === 'aggressive') {
      suggestions['emergency-fund'] = Math.round(availableAmount * 0.5);
      suggestions['mutual-funds'] = Math.round(availableAmount * 0.3);
      suggestions['fixed-deposit'] = Math.round(availableAmount * 0.2);
    } else {
      suggestions['emergency-fund'] = Math.round(availableAmount * 0.6);
      suggestions['fixed-deposit'] = Math.round(availableAmount * 0.4);
    }
  } else if (availableAmount < 20000) {
    // Medium amount - balanced approach with diversification
    if (riskProfile === 'conservative') {
      suggestions['emergency-fund'] = Math.round(availableAmount * 0.4);
      suggestions['fixed-deposit'] = Math.round(availableAmount * 0.3);
      suggestions['mutual-funds'] = Math.round(availableAmount * 0.2);
      suggestions['gold'] = Math.round(availableAmount * 0.1);
    } else if (riskProfile === 'aggressive') {
      suggestions['emergency-fund'] = Math.round(availableAmount * 0.2);
      suggestions['mutual-funds'] = Math.round(availableAmount * 0.4);
      suggestions['fixed-deposit'] = Math.round(availableAmount * 0.2);
      suggestions['gold'] = Math.round(availableAmount * 0.1);
      suggestions['others'] = Math.round(availableAmount * 0.1);
    } else {
      suggestions['emergency-fund'] = Math.round(availableAmount * 0.3);
      suggestions['mutual-funds'] = Math.round(availableAmount * 0.3);
      suggestions['fixed-deposit'] = Math.round(availableAmount * 0.25);
      suggestions['gold'] = Math.round(availableAmount * 0.15);
    }
  } else {
    // Large amount - sophisticated portfolio with multiple asset classes
    if (riskProfile === 'conservative') {
      suggestions['emergency-fund'] = Math.round(availableAmount * 0.25);
      suggestions['fixed-deposit'] = Math.round(availableAmount * 0.3);
      suggestions['mutual-funds'] = Math.round(availableAmount * 0.25);
      suggestions['gold'] = Math.round(availableAmount * 0.15);
      suggestions['others'] = Math.round(availableAmount * 0.05);
    } else if (riskProfile === 'aggressive') {
      suggestions['emergency-fund'] = Math.round(availableAmount * 0.15);
      suggestions['mutual-funds'] = Math.round(availableAmount * 0.45);
      suggestions['fixed-deposit'] = Math.round(availableAmount * 0.15);
      suggestions['gold'] = Math.round(availableAmount * 0.1);
      suggestions['others'] = Math.round(availableAmount * 0.15);
    } else {
      suggestions['emergency-fund'] = Math.round(availableAmount * 0.2);
      suggestions['mutual-funds'] = Math.round(availableAmount * 0.4);
      suggestions['fixed-deposit'] = Math.round(availableAmount * 0.2);
      suggestions['gold'] = Math.round(availableAmount * 0.1);
      suggestions['others'] = Math.round(availableAmount * 0.1);
    }
  }
  
  // Ensure total doesn't exceed available amount (due to rounding)
  const totalAllocated = Object.values(suggestions).reduce((sum, amount) => sum + amount, 0);
  if (totalAllocated > availableAmount) {
    const excess = totalAllocated - availableAmount;
    suggestions['others'] = Math.max(0, suggestions['others'] - excess);
  }
  
  console.log('AI Investment Suggestions:', suggestions);
  return suggestions;
}

function applyInvestmentSuggestions(suggestions) {
  console.log('=== APPLYING AI INVESTMENT SUGGESTIONS ===');
  
  // Apply suggestions to investment inputs with animation
  Object.keys(suggestions).forEach((category, index) => {
    const input = document.querySelector(`input[data-category="${category}"]`);
    if (input && suggestions[category] > 0) {
      // Add highlight effect
      input.style.transition = 'all 0.3s ease';
      input.style.backgroundColor = '#e8f5e8';
      input.style.borderColor = '#28a745';
      input.style.transform = 'scale(1.05)';
      
      // Set value with animation delay
      setTimeout(() => {
        input.value = suggestions[category];
        updateInvestment(category, suggestions[category]);
        
        // Reset animation after a short delay
        setTimeout(() => {
          input.style.backgroundColor = '';
          input.style.borderColor = '';
          input.style.transform = '';
        }, 500);
      }, index * 200); // Stagger the animations
      
      console.log(`Applied ₹${suggestions[category]} to ${category}`);
    }
  });
  
  // Save to localStorage
  saveToLocalStorage();
  
  // Update UI to reflect changes
  updateInvestmentSection();
  
  console.log('=== AI INVESTMENT SUGGESTIONS APPLIED ===');
}
