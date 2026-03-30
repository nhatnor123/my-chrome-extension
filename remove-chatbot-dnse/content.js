const log = window.console.log.bind(window.console);

// Only run on the specific iframe that has the chatbot
if (!window.location.href.includes('/widget/ensa/chat-box')) {
  log('[RemoveChatBot] ⏭️ Skipping: ' + window.location.href);
} else {
  let removed = false;

  function removeChatBot() {
    if (removed) return true;
    const el = document.querySelector('.chat-bot-entry');
    if (el) {
      el.remove();
      removed = true;
      log('[RemoveChatBot] ✅ Successfully removed chatbot element.');
      return true;
    }
    return false;
  }

  log('[RemoveChatBot] 🚀 Script loaded on: ' + window.location.href + ' — waiting 10s...');

  setTimeout(() => {
    log('[RemoveChatBot] ⏱️ 10s elapsed, attempting to remove...');
    if (!removeChatBot()) {
      log('[RemoveChatBot] 👀 Watching DOM for late-rendered element...');
      const observer = new MutationObserver(() => {
        if (removeChatBot()) {
          observer.disconnect();
          log('[RemoveChatBot] 🛑 Observer disconnected.');
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }, 10000);
}