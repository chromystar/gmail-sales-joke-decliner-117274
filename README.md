# 🎭 Joke Decline - Chrome Extension

Transform tedious sales emails into moments of levity with witty auto-responses that decline politely while bringing a smile to everyone involved.

## ✨ Features

- **Smart Detection**: Automatically detects sales emails using keyword analysis
- **Witty Responses**: 25+ carefully crafted humorous decline messages across 5 categories:
  - 🎪 Classic Jokes - Timeless humor that never gets old
  - 🎭 Playful Excuses - Creative reasons to decline
  - 🎬 Pop Culture - References to movies, TV, and more  
  - 🦄 Absurdist Humor - Wonderfully weird and random
  - 🌟 Puns & Wordplay - Clever word jokes and puns
- **Custom Responses**: Add your own personalized witty messages
- **One-Click Magic**: Single button click to generate and send responses
- **Visual Effects**: Smooth animations and confetti celebrations
- **Seamless Integration**: Blends perfectly with Gmail's native interface
- **User Settings**: Customize which humor types you prefer

## 🚀 Installation

### From Source (Developer Mode)

1. **Download the Extension**
   ```bash
   # Clone or download this repository
   git clone <repository-url>
   cd gmail-joke-decline
   ```

2. **Open Chrome Extensions**
   - Navigate to `chrome://extensions/` in your browser
   - Enable "Developer mode" (toggle in top right)

3. **Load the Extension**
   - Click "Load unpacked" button
   - Select the extension folder containing `manifest.json`
   - The extension should now appear in your extensions list

4. **Pin the Extension** (Optional)
   - Click the puzzle piece icon in Chrome toolbar
   - Find "Joke Decline" and click the pin icon
   - Extension icon will now appear in your toolbar

### Chrome Web Store (Coming Soon)
The extension will be available on the Chrome Web Store after review.

## 📖 How to Use

### Basic Usage

1. **Open Gmail** in Chrome (`https://mail.google.com`)

2. **View a Sales Email** - Open any email that contains sales keywords like:
   - "opportunity", "partnership", "proposal" 
   - "sales", "demo", "interested in"
   - "quick call", "reaching out", "free trial"

3. **Look for the Button** - A "Decline with Joke 😄" button will appear next to Gmail's reply buttons

4. **Click and Enjoy** - Click the button to:
   - Generate a random witty response
   - Automatically compose and send the reply
   - Enjoy a celebratory confetti animation!

### Customization

1. **Access Settings**
   - Click the extension icon in your toolbar
   - Select "Settings & Responses"
   - Or right-click the extension icon → "Options"

2. **Choose Your Humor Style**
   - Enable/disable different categories of responses
   - Preview examples from each category
   - See live updates of available responses

3. **Add Custom Messages**
   - Write your own witty decline messages
   - Keep them under 500 characters
   - Mix your customs with built-in responses

4. **Save Your Preferences**
   - Click "Save Settings" to store your choices
   - Settings sync across your Chrome browsers

## 🎯 Example Responses

Here are some samples of what the extension might send:

> *"Thanks for the offer, but I'm so busy right now I can't even finish my... Wait, what was I saying?"*

> *"I appreciate you thinking of me, but I'm currently in a committed relationship with my todo list. It's complicated."*

> *"Thanks for the pitch! Unfortunately, I'm following the Gandalf approach: 'You shall not pass... my spam filter.'"*

> *"I'd love to help, but I'm currently busy teaching my goldfish advanced calculus. We're making great progress!"*

## ⚙️ Technical Details

### Browser Compatibility
- **Chrome**: Version 88+ (Manifest V3)
- **Edge**: Version 88+ (Chromium-based)
- **Other Browsers**: Not currently supported

### Permissions
- `activeTab`: Access Gmail when you're using it
- `storage`: Save your preferences and settings
- `host_permissions`: Works specifically with `https://mail.google.com/*`

### Privacy & Security
- ✅ **No data collection** - Extension works entirely locally
- ✅ **No external servers** - All processing happens in your browser  
- ✅ **Minimal permissions** - Only accesses Gmail when you're using it
- ✅ **Open source** - Code is transparent and auditable

## 🛠️ Troubleshooting

### Button Not Appearing?

1. **Check Email Content**: Button only appears for emails with 2+ sales keywords
2. **Refresh Gmail**: Try refreshing the Gmail tab
3. **Check Extension**: Ensure extension is enabled in `chrome://extensions/`
4. **Clear Cache**: Clear browser cache and reload Gmail

### Responses Not Sending?

1. **Check Gmail Permissions**: Allow the extension to interact with Gmail
2. **Disable Other Extensions**: Temporarily disable other Gmail extensions
3. **Update Browser**: Ensure you're using a supported Chrome version
4. **Check Settings**: Verify at least one response category is enabled

### Settings Not Saving?

1. **Check Storage**: Ensure Chrome can access local storage
2. **Sync Issues**: Try disabling and re-enabling Chrome sync
3. **Reset Extension**: Remove and reinstall the extension

## 🔧 Development

### Project Structure
```
joke-decline/
├── manifest.json          # Extension configuration
├── content.js            # Main Gmail integration logic
├── styles.css            # Visual styling and animations
├── responses.js          # Collection of witty responses
├── options.html          # Settings page interface
├── options.js            # Settings page functionality
├── options.css           # Settings page styling
├── popup.html            # Quick access popup
├── popup.js              # Popup functionality
├── icon16.png            # Extension icons
├── icon48.png
├── icon128.png
└── README.md             # This file
```

### Building from Source

1. **Prerequisites**: Basic understanding of Chrome extensions
2. **No Build Process**: Extension uses vanilla JavaScript (no compilation needed)
3. **Testing**: Load in developer mode and test with sample sales emails
4. **Debugging**: Use Chrome DevTools on Gmail pages

### Contributing

1. **Fork the Repository**
2. **Create Feature Branch**: `git checkout -b feature/amazing-feature`
3. **Make Changes**: Add new responses, improve detection, etc.
4. **Test Thoroughly**: Ensure compatibility with Gmail's interface
5. **Submit Pull Request**: Include description of changes

## 📜 License

MIT License - feel free to modify and distribute!

## 🎉 Credits

Created with ❤️ for professionals who believe that business can be both productive and enjoyable.

Special thanks to:
- The witty minds who inspired these responses
- Gmail for providing an extensible platform
- Coffee, for making this possible

## 💬 Support

Having issues? Found a bug? Want to suggest new responses?

1. **Check Troubleshooting** section above
2. **Open an Issue** on GitHub with details
3. **Include Information**: Browser version, Gmail interface, error messages

---

*Remember: The goal is to decline politely while spreading a little joy. Keep responses professional enough for business while being memorably funny!* 😄