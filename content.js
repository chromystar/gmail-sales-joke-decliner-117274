// Main content script for Gmail Joke Decline extension

// Include responses data directly in content script
const FUNNY_RESPONSES = [
  // Classic joke formats
  "Thanks for the offer, but I'm so busy right now I can't even finish my... Wait, what was I saying?",
  "I appreciate you thinking of me, but I'm currently in a committed relationship with my todo list. It's complicated.",
  "Sorry, I can't accept your proposal. I asked my Magic 8 Ball and it said 'Why don't you ask again when pigs fly?'",
  "Thanks for reaching out! Unfortunately, I'm currently training my cat to do my taxes, so I'm all booked up.",
  "I must decline - I'm following my fortune cookie's advice to 'avoid all sales pitches until the next solar eclipse.'",
  
  // Playful excuses
  "I'd love to help, but I'm currently enrolled in a correspondence course on how to say 'no' professionally. This is my final exam!",
  "Thanks for thinking of me! Sadly, my psychic advisor says Mercury is in microwave, so all business decisions are on hold.",
  "I appreciate the opportunity, but I'm currently participating in a witness protection program... from my own bad decisions.",
  "Sorry, but my life coach says I need to focus on more important things, like figuring out why hot dogs come in packs of 10 but buns come in packs of 8.",
  "I must respectfully decline. My horoscope said to avoid all partnerships until I master the art of folding fitted sheets.",
  
  // Pop culture references
  "Thanks for the pitch! Unfortunately, I'm following the Gandalf approach: 'You shall not pass... my spam filter.'",
  "I appreciate you reaching out, but as Yoda would say: 'Do or do not accept sales pitches, there is no try.' I choose do not.",
  "Sorry, but I'm channeling my inner Elsa here: Let it go, let it go, can't hold back this 'no' anymore!",
  "Thanks for thinking of me! But as they say in The Matrix: 'There is no spoon... or budget for this right now.'",
  "I must decline like a superhero declining their secret identity reveal - with great power comes great responsibility to say no.",
  
  // Absurdist humor
  "I'd love to help, but I'm currently busy teaching my goldfish advanced calculus. We're making great progress!",
  "Thanks for reaching out! Unfortunately, I'm in the middle of negotiating a peace treaty between my left and right socks.",
  "I appreciate the opportunity, but I'm currently serving as an unofficial ambassador to the squirrels in my backyard. Diplomatic immunity and all.",
  "Sorry, I can't accept right now. I'm participating in a staring contest with my houseplants, and I think I'm winning.",
  "I must decline - I'm currently working on inventing a new color that's somewhere between purple and the sound of jazz.",
  
  // Puns and wordplay
  "Thanks for the proposal, but I'm going to have to 'pasta' on this opportunity. It's not you, it's meatball.",
  "I appreciate you reaching out, but this deal doesn't 'moose' me. I'm going to have to 'deer' say no.",
  "Sorry, but I can't 'taco' 'bout business right now. I'm nacho average customer anyway!",
  "Thanks for thinking of me, but I'm 'otterly' swamped right now. This proposal doesn't float my boat.",
  "I must decline - this opportunity is 'bear-y' nice, but I can't 'paws' my current projects right now."
];

// Response categories map
const RESPONSE_MAP = {
  classic: FUNNY_RESPONSES.slice(0, 5),
  excuses: FUNNY_RESPONSES.slice(5, 10),
  popculture: FUNNY_RESPONSES.slice(10, 15),
  absurd: FUNNY_RESPONSES.slice(15, 20),
  puns: FUNNY_RESPONSES.slice(20, 25)
};

// Sales email detection keywords
const SALES_KEYWORDS = [
  'opportunity', 'partnership', 'sales', 'proposal', 'reaching out',
  'interested in', 'quick call', 'demo', 'solution', 'increase',
  'revenue', 'growth', 'marketing', 'lead', 'prospect',
  'offer', 'deal', 'discount', 'free trial', 'limited time',
  'book a call', 'schedule', 'connect', 'discuss', 'explore'
];

(function() {
  'use strict';
  
  // Configuration
  let userSettings = {
    enabledCategories: ['classic', 'excuses', 'popculture', 'absurd', 'puns'],
    customResponses: []
  };
  
  // Load user settings
  chrome.storage.sync.get(['jokeDeclineSettings'], function(result) {
    if (result.jokeDeclineSettings) {
      userSettings = { ...userSettings, ...result.jokeDeclineSettings };
    }
  });
  
  // Detect if current email content contains sales keywords
  function isSalesEmail(emailContent) {
    if (!emailContent) return false;
    
    const content = emailContent.toLowerCase();
    const keywordCount = SALES_KEYWORDS.filter(keyword => 
      content.includes(keyword.toLowerCase())
    ).length;
    
    // Require at least 2 sales keywords to trigger
    return keywordCount >= 2;
  }
  
  // Get email content from Gmail interface
  function getEmailContent() {
    // Try multiple selectors for different Gmail views
    const selectors = [
      '[data-message-id] .ii.gt div[dir="ltr"]',
      '.ii.gt div[dir="ltr"]',
      '.adP div[dir="ltr"]',
      '.a3s.aiL'
    ];
    
    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) {
        return element.textContent || element.innerText;
      }
    }
    return '';
  }
  
  // Get a random response based on user preferences
  function getRandomResponse() {
    let availableResponses = [];
    
    // Add responses from enabled categories
    userSettings.enabledCategories.forEach(category => {
      if (RESPONSE_MAP[category]) {
        availableResponses = availableResponses.concat(RESPONSE_MAP[category]);
      }
    });
    
    // Add custom responses
    if (userSettings.customResponses && userSettings.customResponses.length > 0) {
      availableResponses = availableResponses.concat(userSettings.customResponses);
    }
    
    // Fallback to all responses if none enabled
    if (availableResponses.length === 0) {
      availableResponses = FUNNY_RESPONSES;
    }
    
    return availableResponses[Math.floor(Math.random() * availableResponses.length)];
  }
  
  // Create the joke decline button
  function createJokeButton() {
    const button = document.createElement('div');
    button.className = 'joke-decline-button';
    button.innerHTML = `
      <div class="joke-button-content">
        <span class="joke-button-text">Decline with Joke 😄</span>
      </div>
    `;
    
    button.addEventListener('click', handleJokeButtonClick);
    return button;
  }
  
  // Handle joke button click with animation
  async function handleJokeButtonClick(event) {
    const button = event.currentTarget;
    
    // Add bounce animation
    button.classList.add('joke-button-bounce');
    
    // Generate and send response
    const response = getRandomResponse();
    await sendJokeResponse(response);
    
    // Show confetti effect
    showConfetti();
    
    // Update usage statistics
    updateUsageStats();
    
    // Remove animation class after animation completes
    setTimeout(() => {
      button.classList.remove('joke-button-bounce');
    }, 600);
  }
  
  // Send the joke response via Gmail compose
  async function sendJokeResponse(responseText) {
    try {
      // Click reply button to open compose
      const replyButton = document.querySelector('[data-tooltip="Reply"][role="button"]') ||
                         document.querySelector('[aria-label="Reply"][role="button"]');
      
      if (replyButton) {
        replyButton.click();
        
        // Wait for compose window to open
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Find compose text area
        const composeArea = document.querySelector('[aria-label="Message Body"]') ||
                           document.querySelector('div[contenteditable="true"][aria-label="Message Body"]') ||
                           document.querySelector('.Am.Al.editable.LW-avf.tS-tW');
        
        if (composeArea) {
          // Insert the joke response
          composeArea.focus();
          composeArea.innerHTML = responseText;
          
          // Trigger input event to notify Gmail of the change
          const inputEvent = new Event('input', { bubbles: true });
          composeArea.dispatchEvent(inputEvent);
          
          // Wait a moment then click send
          setTimeout(() => {
            const sendButton = document.querySelector('[data-tooltip="Send ‪(Ctrl-Enter)‬"]') ||
                              document.querySelector('[aria-label^="Send"]');
            if (sendButton) {
              sendButton.click();
            }
          }, 500);
        }
      }
    } catch (error) {
      console.error('Error sending joke response:', error);
    }
  }
  
  // Show confetti effect
  function showConfetti() {
    // Create confetti container
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti-container';
    document.body.appendChild(confettiContainer);
    
    // Generate confetti pieces
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti-piece';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.animationDelay = Math.random() * 3 + 's';
      confetti.style.backgroundColor = getRandomColor();
      confettiContainer.appendChild(confetti);
    }
    
    // Remove confetti after animation
    setTimeout(() => {
      if (confettiContainer.parentNode) {
        confettiContainer.parentNode.removeChild(confettiContainer);
      }
    }, 4000);
  }
  
  // Get random confetti color
  function getRandomColor() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
  
  // Update usage statistics
  function updateUsageStats() {
    chrome.storage.local.get(['jokeDeclineStats'], function(result) {
      const stats = result.jokeDeclineStats || { responsesUsed: 0, lastUsed: null };
      stats.responsesUsed += 1;
      stats.lastUsed = new Date().toISOString();
      
      chrome.storage.local.set({ jokeDeclineStats: stats });
    });
  }
  
  // Add joke button to Gmail interface
  function addJokeButton() {
    // Remove existing button if present
    const existingButton = document.querySelector('.joke-decline-button');
    if (existingButton) {
      existingButton.remove();
    }
    
    // Check if we're viewing an email
    const emailContent = getEmailContent();
    if (!emailContent || !isSalesEmail(emailContent)) {
      return;
    }
    
    // Find Gmail's action buttons container
    const actionSelectors = [
      '[data-tooltip="Reply"][role="button"]',
      '.aaq',
      '.ar9.T-I-J3.J-J5-Ji',
      '.T-I.J-J5-Ji.aoO.T-I-atl.L3'
    ];
    
    let actionContainer = null;
    for (const selector of actionSelectors) {
      const element = document.querySelector(selector);
      if (element) {
        actionContainer = element.closest('.aaa') || element.parentElement;
        break;
      }
    }
    
    if (actionContainer) {
      const jokeButton = createJokeButton();
      actionContainer.appendChild(jokeButton);
    }
  }
  
  // Initialize extension
  function init() {
    // Add button when page loads
    addJokeButton();
    
    // Watch for Gmail navigation changes
    const observer = new MutationObserver(() => {
      setTimeout(addJokeButton, 500);
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
    
    // Also check periodically for Gmail's dynamic loading
    setInterval(addJokeButton, 2000);
  }
  
  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  
})();