// ==UserScript==
// @name         AutoForm Genie
// @namespace    https://github.com/webcodelabb/
// @version      1.0.0
// @description  Auto-fill forms with dummy data for testing and speed
// @author       Muhammad Aminu Umar
// @match        *://*/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addStyle
// @run-at       document-end
// ==/UserScript==

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    HOTKEY: 'F',
    TOGGLE_KEY: 'T',
    AUTO_SUBMIT: false,
    DELAY: 1500,
    BUTTON_SIZE: 50,
    BUTTON_POSITION: 'top-right'
  };

  // Default profiles
  const DEFAULT_PROFILES = {
    default: {
      firstname: "John",
      lastname: "Doe",
      email: "john.doe@example.com",
      password: "Test@12345",
      confirmPassword: "Test@12345",
      address: "123 Main Street",
      city: "Lagos",
      state: "Lagos",
      country: "Nigeria",
      phone: "+2348100000000",
      mobile: "+2348100000000",
      zip: "100001",
      postal: "100001",
      company: "Test Company",
      website: "https://example.com",
      username: "johndoe",
      bio: "This is a test bio for automation purposes.",
      cardNumber: "4111111111111111",
      cardExpiry: "12/25",
      cardCvv: "123",
      cardName: "John Doe"
    },
    test: {
      firstname: "Test",
      lastname: "User",
      email: "test.user@example.com",
      password: "Test@12345",
      confirmPassword: "Test@12345",
      address: "456 Test Avenue",
      city: "Abuja",
      state: "FCT",
      country: "Nigeria",
      phone: "+2348200000000",
      mobile: "+2348200000000",
      zip: "900001",
      postal: "900001",
      company: "Test Corp",
      website: "https://test.com",
      username: "testuser",
      bio: "Test user for automation.",
      cardNumber: "5555555555554444",
      cardExpiry: "12/25",
      cardCvv: "123",
      cardName: "Test User"
    }
  };

  // Site-specific rules
  const SITE_RULES = {
    'facebook.com': {
      firstname: "John",
      lastname: "Doe",
      email: "john.doe@example.com",
      password: "Test@12345",
      confirmPassword: "Test@12345",
      phone: "+2348100000000",
      birthday: "01/01/1990",
      gender: "male"
    },
    'linkedin.com': {
      firstname: "John",
      lastname: "Doe",
      email: "john.doe@example.com",
      password: "Test@12345",
      company: "Test Company",
      title: "Software Developer",
      location: "Lagos, Nigeria"
    },
    'twitter.com': {
      username: "johndoe",
      email: "john.doe@example.com",
      password: "Test@12345",
      phone: "+2348100000000"
    },
    'github.com': {
      username: "johndoe",
      email: "john.doe@example.com",
      password: "Test@12345",
      confirmPassword: "Test@12345"
    }
  };

  // State management
  let isEnabled = true;
  let currentProfile = 'default';
  let profiles = {};

  // Initialize
  function init() {
    loadProfiles();
    createToggleButton();
    setupEventListeners();
    setupMutationObserver();
    
    if (isEnabled) {
      setTimeout(autoFillForms, CONFIG.DELAY);
    }
  }

  // Load profiles from storage
  function loadProfiles() {
    const savedProfiles = GM_getValue('autoform_profiles', DEFAULT_PROFILES);
    profiles = { ...DEFAULT_PROFILES, ...savedProfiles };
    currentProfile = GM_getValue('autoform_current_profile', 'default');
  }

  // Save profiles to storage
  function saveProfiles() {
    GM_setValue('autoform_profiles', profiles);
    GM_setValue('autoform_current_profile', currentProfile);
  }

  // Get current site rules
  function getSiteRules() {
    const hostname = window.location.hostname;
    return SITE_RULES[hostname] || {};
  }

  // Get data for field
  function getFieldData(fieldName) {
    const siteRules = getSiteRules();
    const profileData = profiles[currentProfile] || profiles.default;
    
    // Check site-specific rules first, then profile data
    return siteRules[fieldName] || profileData[fieldName];
  }

  // Smart field detection
  function detectFieldType(input) {
    const name = (input.name || '').toLowerCase();
    const id = (input.id || '').toLowerCase();
    const placeholder = (input.placeholder || '').toLowerCase();
    const type = input.type || 'text';
    const className = (input.className || '').toLowerCase();
    
    const fieldText = `${name} ${id} ${placeholder} ${className}`;
    
    // Field type mapping
    const fieldTypes = {
      firstname: ['first', 'fname', 'given', 'forename'],
      lastname: ['last', 'lname', 'surname', 'family'],
      email: ['email', 'mail', 'e-mail'],
      password: ['password', 'pass', 'pwd'],
      confirmPassword: ['confirm', 'confirmpass', 'confirm-password', 'repeat'],
      address: ['address', 'addr', 'street'],
      city: ['city', 'town'],
      state: ['state', 'province', 'region'],
      country: ['country', 'nation'],
      phone: ['phone', 'telephone', 'tel', 'mobile', 'cell'],
      zip: ['zip', 'postal', 'postcode'],
      company: ['company', 'organization', 'org', 'employer'],
      website: ['website', 'site', 'url'],
      username: ['username', 'user', 'login', 'account'],
      bio: ['bio', 'about', 'description', 'desc'],
      cardNumber: ['card', 'cc', 'credit', 'number'],
      cardExpiry: ['expiry', 'exp', 'expiration'],
      cardCvv: ['cvv', 'cvc', 'security'],
      cardName: ['cardname', 'cardholder']
    };
    
    for (const [fieldType, keywords] of Object.entries(fieldTypes)) {
      if (keywords.some(keyword => fieldText.includes(keyword))) {
        return fieldType;
      }
    }
    
    return null;
  }

  // Auto-fill forms
  function autoFillForms() {
    if (!isEnabled) return;
    
    const inputs = document.querySelectorAll('input, textarea, select');
    let filledCount = 0;
    
    inputs.forEach(input => {
      if (input.type === 'hidden' || input.disabled) return;
      
      const fieldType = detectFieldType(input);
      if (fieldType) {
        const value = getFieldData(fieldType);
        if (value) {
          input.value = value;
          
          // Trigger change events
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.dispatchEvent(new Event('change', { bubbles: true }));
          
          filledCount++;
        }
      }
    });
    
    if (filledCount > 0) {
      console.log(`[AutoForm Genie] Filled ${filledCount} fields with profile: ${currentProfile}`);
      showNotification(`Filled ${filledCount} fields`);
    }
    
    // Auto-submit if enabled
    if (CONFIG.AUTO_SUBMIT && filledCount > 0) {
      setTimeout(() => {
        const submitButton = document.querySelector('input[type="submit"], button[type="submit"], button:contains("Submit"), button:contains("Sign Up"), button:contains("Register")');
        if (submitButton) {
          submitButton.click();
          console.log('[AutoForm Genie] Auto-submitted form');
        }
      }, 1000);
    }
  }

  // Create toggle button
  function createToggleButton() {
    const button = document.createElement('div');
    button.id = 'autoform-genie-toggle';
    button.innerHTML = `
      <div class="autoform-genie-button" title="AutoForm Genie (Ctrl+Alt+${CONFIG.TOGGLE_KEY})">
        <span class="autoform-genie-icon">🧞</span>
        <span class="autoform-genie-status">${isEnabled ? 'ON' : 'OFF'}</span>
      </div>
      <div class="autoform-genie-menu" style="display: none;">
        <div class="autoform-genie-menu-item" data-action="toggle">Toggle Auto-fill</div>
        <div class="autoform-genie-menu-item" data-action="fill">Fill Now</div>
        <div class="autoform-genie-menu-item" data-action="profile">Profile: ${currentProfile}</div>
        <div class="autoform-genie-menu-item" data-action="settings">Settings</div>
      </div>
    `;
    
    document.body.appendChild(button);
    
    // Add event listeners
    button.querySelector('.autoform-genie-button').addEventListener('click', toggleMenu);
    button.querySelectorAll('.autoform-genie-menu-item').forEach(item => {
      item.addEventListener('click', handleMenuAction);
    });
  }

  // Toggle menu
  function toggleMenu() {
    const menu = document.querySelector('.autoform-genie-menu');
    menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
  }

  // Handle menu actions
  function handleMenuAction(e) {
    const action = e.target.dataset.action;
    
    switch (action) {
      case 'toggle':
        isEnabled = !isEnabled;
        updateToggleButton();
        break;
      case 'fill':
        autoFillForms();
        break;
      case 'profile':
        cycleProfile();
        break;
      case 'settings':
        showSettings();
        break;
    }
    
    document.querySelector('.autoform-genie-menu').style.display = 'none';
  }

  // Update toggle button
  function updateToggleButton() {
    const status = document.querySelector('.autoform-genie-status');
    status.textContent = isEnabled ? 'ON' : 'OFF';
    status.className = `autoform-genie-status ${isEnabled ? 'enabled' : 'disabled'}`;
  }

  // Cycle through profiles
  function cycleProfile() {
    const profileNames = Object.keys(profiles);
    const currentIndex = profileNames.indexOf(currentProfile);
    const nextIndex = (currentIndex + 1) % profileNames.length;
    currentProfile = profileNames[nextIndex];
    
    const profileItem = document.querySelector('[data-action="profile"]');
    profileItem.textContent = `Profile: ${currentProfile}`;
    
    saveProfiles();
    showNotification(`Switched to profile: ${currentProfile}`);
  }

  // Show settings modal
  function showSettings() {
    const modal = document.createElement('div');
    modal.className = 'autoform-genie-modal';
    modal.innerHTML = `
      <div class="autoform-genie-modal-content">
        <h3>AutoForm Genie Settings</h3>
        <div class="setting-group">
          <label>
            <input type="checkbox" id="auto-submit" ${CONFIG.AUTO_SUBMIT ? 'checked' : ''}>
            Auto-submit forms
          </label>
        </div>
        <div class="setting-group">
          <label>Profile:</label>
          <select id="profile-select">
            ${Object.keys(profiles).map(profile => 
              `<option value="${profile}" ${profile === currentProfile ? 'selected' : ''}>${profile}</option>`
            ).join('')}
          </select>
        </div>
        <div class="setting-group">
          <button id="save-settings">Save</button>
          <button id="close-settings">Cancel</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Event listeners
    modal.querySelector('#save-settings').addEventListener('click', () => {
      CONFIG.AUTO_SUBMIT = modal.querySelector('#auto-submit').checked;
      currentProfile = modal.querySelector('#profile-select').value;
      saveProfiles();
      updateToggleButton();
      document.body.removeChild(modal);
      showNotification('Settings saved');
    });
    
    modal.querySelector('#close-settings').addEventListener('click', () => {
      document.body.removeChild(modal);
    });
  }

  // Show notification
  function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'autoform-genie-notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }, 2000);
  }

  // Setup event listeners
  function setupEventListeners() {
    // Hotkey listeners
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.altKey) {
        if (e.key === CONFIG.HOTKEY) {
          autoFillForms();
        } else if (e.key === CONFIG.TOGGLE_KEY) {
          isEnabled = !isEnabled;
          updateToggleButton();
          showNotification(`Auto-fill ${isEnabled ? 'enabled' : 'disabled'}`);
        }
      }
    });
    
    // Click outside to close menu
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#autoform-genie-toggle')) {
        const menu = document.querySelector('.autoform-genie-menu');
        if (menu) menu.style.display = 'none';
      }
    });
  }

  // Setup mutation observer for dynamic forms
  function setupMutationObserver() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList' && isEnabled) {
          const hasNewInputs = Array.from(mutation.addedNodes).some(node => 
            node.nodeType === 1 && (node.tagName === 'INPUT' || node.tagName === 'TEXTAREA' || node.tagName === 'SELECT')
          );
          
          if (hasNewInputs) {
            setTimeout(autoFillForms, 500);
          }
        }
      });
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Add styles
  GM_addStyle(`
    #autoform-genie-toggle {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 999999;
      font-family: Arial, sans-serif;
    }
    
    .autoform-genie-button {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 10px 15px;
      border-radius: 25px;
      cursor: pointer;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      font-weight: bold;
    }
    
    .autoform-genie-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.3);
    }
    
    .autoform-genie-icon {
      font-size: 16px;
    }
    
    .autoform-genie-status {
      font-size: 10px;
      padding: 2px 6px;
      border-radius: 10px;
      background: rgba(255,255,255,0.2);
    }
    
    .autoform-genie-status.enabled {
      background: #4CAF50;
    }
    
    .autoform-genie-status.disabled {
      background: #f44336;
    }
    
    .autoform-genie-menu {
      position: absolute;
      top: 100%;
      right: 0;
      background: white;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      margin-top: 5px;
      min-width: 150px;
      overflow: hidden;
    }
    
    .autoform-genie-menu-item {
      padding: 10px 15px;
      cursor: pointer;
      border-bottom: 1px solid #eee;
      font-size: 12px;
      transition: background 0.2s ease;
    }
    
    .autoform-genie-menu-item:hover {
      background: #f5f5f5;
    }
    
    .autoform-genie-menu-item:last-child {
      border-bottom: none;
    }
    
    .autoform-genie-notification {
      position: fixed;
      top: 80px;
      right: 20px;
      background: #4CAF50;
      color: white;
      padding: 12px 20px;
      border-radius: 6px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
      z-index: 1000000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      font-size: 14px;
      font-weight: bold;
    }
    
    .autoform-genie-notification.show {
      transform: translateX(0);
    }
    
    .autoform-genie-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.5);
      z-index: 1000001;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .autoform-genie-modal-content {
      background: white;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.3);
      min-width: 300px;
    }
    
    .autoform-genie-modal-content h3 {
      margin: 0 0 20px 0;
      color: #333;
    }
    
    .setting-group {
      margin: 15px 0;
    }
    
    .setting-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
    }
    
    .setting-group input[type="checkbox"] {
      margin-right: 8px;
    }
    
    .setting-group select {
      width: 100%;
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    
    .setting-group button {
      background: #667eea;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      margin-right: 10px;
    }
    
    .setting-group button:hover {
      background: #5a6fd8;
    }
  `);

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(); 