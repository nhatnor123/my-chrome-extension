const log = window.console.log.bind(window.console);

/**
 * Targets and removes elements related to the DNSE chatbot.
 * Works both inside the chatbot iframe and on the main page.
 */
function removeChatBot() {
  const selectors = [
    '.chat-bot-entry',
    'iframe[src*="/widget/ensa/chat-box"]',
    '#chat-bot-container', // Common container name
    '[class*="chat-bot"]'  // More aggressive match
  ];

  let foundCount = 0;
  selectors.forEach(selector => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => {
      el.remove();
      foundCount++;
      log(`[RemoveChatBot] ✅ Removed element matching: ${selector}`);
    });
  });

  return foundCount > 0;
}

// Initial attempt
removeChatBot();

// Watch for changes in the DOM to catch late-rendered elements
log('[RemoveChatBot] 🚀 Monitoring for chatbot elements...');
const observer = new MutationObserver((mutations) => {
  if (removeChatBot()) {
    // We don't necessarily want to disconnect because multiple elements 
    // might be added at different times, or re-added by the site's scripts.
    log('[RemoveChatBot] ✨ Elements removed during DOM mutation.');
  }
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});

// For extra safety, run a few times with decreasing frequency
[500, 1000, 3000, 5000, 10000].forEach(delay => {
  setTimeout(removeChatBot, delay);
});