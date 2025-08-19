// Popup JavaScript for Joke Decline Extension
(function() {
    'use strict';
    
    // DOM elements
    const openSettingsBtn = document.getElementById('open-settings');
    const openGmailBtn = document.getElementById('open-gmail');
    const testResponseBtn = document.getElementById('test-response');
    const statusText = document.getElementById('status-text');
    const stats = document.getElementById('stats');
    
    // Sample responses for testing (fallback if responses.js not loaded)
    const sampleResponses = [
        "Thanks for the offer, but I'm so busy right now I can't even finish my... Wait, what was I saying?",
        "I appreciate you thinking of me, but I'm currently in a committed relationship with my todo list. It's complicated.",
        "Thanks for reaching out! Unfortunately, I'm currently training my cat to do my taxes, so I'm all booked up."
    ];
    
    // Initialize popup
    function init() {
        setupEventListeners();
        loadStats();
        checkGmailStatus();
    }
    
    // Setup event listeners
    function setupEventListeners() {
        openSettingsBtn.addEventListener('click', openSettings);
        openGmailBtn.addEventListener('click', openGmail);
        testResponseBtn.addEventListener('click', showTestResponse);
    }
    
    // Open settings page
    function openSettings() {
        chrome.runtime.openOptionsPage();
        window.close();
    }
    
    // Open Gmail
    function openGmail() {
        chrome.tabs.create({ url: 'https://mail.google.com' });
        window.close();
    }
    
    // Show a random test response
    function showTestResponse() {
        chrome.storage.sync.get(['jokeDeclineSettings'], function(result) {
            let availableResponses = sampleResponses;
            
            if (result.jokeDeclineSettings) {
                const settings = result.jokeDeclineSettings;
                availableResponses = [];
                
                // Add responses from enabled categories
                if (window.RESPONSE_MAP) {
                    settings.enabledCategories.forEach(category => {
                        if (RESPONSE_MAP[category]) {
                            availableResponses = availableResponses.concat(RESPONSE_MAP[category]);
                        }
                    });
                }
                
                // Add custom responses
                if (settings.customResponses && settings.customResponses.length > 0) {
                    availableResponses = availableResponses.concat(settings.customResponses);
                }
                
                // Fallback to sample if empty
                if (availableResponses.length === 0) {
                    availableResponses = sampleResponses;
                }
            }
            
            const randomResponse = availableResponses[Math.floor(Math.random() * availableResponses.length)];
            
            // Show response in a temporary overlay
            showResponsePreview(randomResponse);
        });
    }
    
    // Show response preview overlay
    function showResponsePreview(response) {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            padding: 20px;
        `;
        
        const preview = document.createElement('div');
        preview.style.cssText = `
            background: white;
            color: #333;
            padding: 20px;
            border-radius: 8px;
            max-width: 280px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        `;
        
        preview.innerHTML = `
            <h3 style="margin: 0 0 15px 0; color: #667eea;">🎭 Sample Response</h3>
            <p style="font-style: italic; margin: 0 0 15px 0; line-height: 1.4;">"${response}"</p>
            <button style="background: #667eea; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Close</button>
        `;
        
        const closeBtn = preview.querySelector('button');
        closeBtn.onclick = () => document.body.removeChild(overlay);
        
        overlay.appendChild(preview);
        document.body.appendChild(overlay);
        
        // Auto-close after 5 seconds
        setTimeout(() => {
            if (document.body.contains(overlay)) {
                document.body.removeChild(overlay);
            }
        }, 5000);
    }
    
    // Load usage stats
    function loadStats() {
        chrome.storage.local.get(['jokeDeclineStats'], function(result) {
            const data = result.jokeDeclineStats || { responsesUsed: 0, lastUsed: null };
            
            if (data.responsesUsed > 0) {
                stats.textContent = `${data.responsesUsed} witty responses sent`;
            } else {
                stats.textContent = 'Ready to spread some humor!';
            }
        });
    }
    
    // Check if Gmail is open and extension is working
    function checkGmailStatus() {
        chrome.tabs.query({ url: '*://mail.google.com/*' }, function(tabs) {
            if (tabs.length > 0) {
                statusText.textContent = 'Gmail detected - Extension active!';
            } else {
                statusText.textContent = 'Open Gmail to use Joke Decline';
            }
        });
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();