// Settings page JavaScript for Joke Decline Extension
(function() {
    'use strict';
    
    let currentSettings = {
        enabledCategories: ['classic', 'excuses', 'popculture', 'absurd', 'puns'],
        customResponses: []
    };
    
    // DOM elements
    const categoryCheckboxes = document.querySelectorAll('input[type="checkbox"]');
    const responsePreview = document.getElementById('response-preview');
    const refreshPreviewBtn = document.getElementById('refresh-preview');
    const newResponseTextarea = document.getElementById('new-response');
    const addResponseBtn = document.getElementById('add-response');
    const customResponsesList = document.getElementById('custom-responses-list');
    const saveSettingsBtn = document.getElementById('save-settings');
    const resetSettingsBtn = document.getElementById('reset-settings');
    const statusMessage = document.getElementById('status-message');
    
    // Initialize the settings page
    function init() {
        loadSettings();
        setupEventListeners();
        updatePreview();
        renderCustomResponses();
    }
    
    // Load settings from Chrome storage
    function loadSettings() {
        chrome.storage.sync.get(['jokeDeclineSettings'], function(result) {
            if (result.jokeDeclineSettings) {
                currentSettings = { ...currentSettings, ...result.jokeDeclineSettings };
            }
            updateUI();
        });
    }
    
    // Update UI with current settings
    function updateUI() {
        // Update category checkboxes
        categoryCheckboxes.forEach(checkbox => {
            checkbox.checked = currentSettings.enabledCategories.includes(checkbox.value);
        });
        
        updatePreview();
        renderCustomResponses();
    }
    
    // Setup event listeners
    function setupEventListeners() {
        // Category checkbox changes
        categoryCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', handleCategoryChange);
        });
        
        // Preview refresh
        refreshPreviewBtn.addEventListener('click', updatePreview);
        
        // Add custom response
        addResponseBtn.addEventListener('click', addCustomResponse);
        newResponseTextarea.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                addCustomResponse();
            }
        });
        
        // Save and reset buttons
        saveSettingsBtn.addEventListener('click', saveSettings);
        resetSettingsBtn.addEventListener('click', resetSettings);
    }
    
    // Handle category checkbox changes
    function handleCategoryChange(event) {
        const category = event.target.value;
        if (event.target.checked) {
            if (!currentSettings.enabledCategories.includes(category)) {
                currentSettings.enabledCategories.push(category);
            }
        } else {
            currentSettings.enabledCategories = currentSettings.enabledCategories.filter(
                cat => cat !== category
            );
        }
        updatePreview();
    }
    
    // Update response preview
    function updatePreview() {
        const enabledCategories = currentSettings.enabledCategories;
        let availableResponses = [];
        
        // Collect responses from enabled categories
        enabledCategories.forEach(category => {
            if (RESPONSE_MAP[category]) {
                availableResponses = availableResponses.concat(RESPONSE_MAP[category]);
            }
        });
        
        // Add custom responses
        if (currentSettings.customResponses.length > 0) {
            availableResponses = availableResponses.concat(currentSettings.customResponses);
        }
        
        // Show message if no categories selected
        if (availableResponses.length === 0) {
            responsePreview.innerHTML = '<div class="response-item">No response categories selected. Please enable at least one category above.</div>';
            return;
        }
        
        // Show 3-5 random examples
        const numberOfExamples = Math.min(5, availableResponses.length);
        const examples = [];
        const usedIndices = new Set();
        
        while (examples.length < numberOfExamples && examples.length < availableResponses.length) {
            const randomIndex = Math.floor(Math.random() * availableResponses.length);
            if (!usedIndices.has(randomIndex)) {
                usedIndices.add(randomIndex);
                examples.push(availableResponses[randomIndex]);
            }
        }
        
        responsePreview.innerHTML = examples.map(response => 
            `<div class="response-item">"${response}"</div>`
        ).join('');
    }
    
    // Add custom response
    function addCustomResponse() {
        const responseText = newResponseTextarea.value.trim();
        if (!responseText) {
            showStatusMessage('Please enter a response before adding.', 'error');
            return;
        }
        
        if (responseText.length > 500) {
            showStatusMessage('Response is too long. Please keep it under 500 characters.', 'error');
            return;
        }
        
        if (currentSettings.customResponses.includes(responseText)) {
            showStatusMessage('This response already exists.', 'error');
            return;
        }
        
        currentSettings.customResponses.push(responseText);
        newResponseTextarea.value = '';
        renderCustomResponses();
        updatePreview();
        showStatusMessage('Custom response added!', 'success');
    }
    
    // Remove custom response
    function removeCustomResponse(index) {
        if (confirm('Are you sure you want to remove this custom response?')) {
            currentSettings.customResponses.splice(index, 1);
            renderCustomResponses();
            updatePreview();
            showStatusMessage('Custom response removed.', 'success');
        }
    }
    
    // Render custom responses list
    function renderCustomResponses() {
        if (currentSettings.customResponses.length === 0) {
            customResponsesList.innerHTML = '<p style="color: #718096; font-style: italic;">No custom responses yet. Add one above!</p>';
            return;
        }
        
        customResponsesList.innerHTML = currentSettings.customResponses.map((response, index) => `
            <div class="custom-response">
                <div class="custom-response-text">"${response}"</div>
                <button class="btn btn-danger" onclick="removeCustomResponse(${index})">Remove</button>
            </div>
        `).join('');
    }
    
    // Save settings
    function saveSettings() {
        chrome.storage.sync.set({ jokeDeclineSettings: currentSettings }, function() {
            if (chrome.runtime.lastError) {
                showStatusMessage('Error saving settings: ' + chrome.runtime.lastError.message, 'error');
            } else {
                showStatusMessage('Settings saved successfully!', 'success');
            }
        });
    }
    
    // Reset settings to defaults
    function resetSettings() {
        if (confirm('Are you sure you want to reset all settings to defaults? This will remove all custom responses.')) {
            currentSettings = {
                enabledCategories: ['classic', 'excuses', 'popculture', 'absurd', 'puns'],
                customResponses: []
            };
            updateUI();
            showStatusMessage('Settings reset to defaults.', 'success');
        }
    }
    
    // Show status message
    function showStatusMessage(message, type) {
        statusMessage.textContent = message;
        statusMessage.className = `status-message ${type}`;
        
        setTimeout(() => {
            statusMessage.style.opacity = '0';
            setTimeout(() => {
                statusMessage.className = 'status-message';
            }, 300);
        }, 3000);
    }
    
    // Make removeCustomResponse available globally for onclick handlers
    window.removeCustomResponse = removeCustomResponse;
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();