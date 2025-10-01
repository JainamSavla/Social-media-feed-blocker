# 🚫 Social Media Feed Blocker

A comprehensive Chrome extension that helps you stay focused by blocking distracting feeds across multiple social media platforms including LinkedIn, YouTube, X/Twitter, Reddit, and Instagram.

## 🌟 Features

### LinkedIn

- **Home Feed Control**: Hide all posts while keeping "Start a Post" functionality
- **News Panel Blocking**: Remove LinkedIn News and trending topics sidebar

### YouTube

- **Shorts Blocking**: Block the highly addictive short-form videos
- **Homepage Feed**: Hide video recommendations on homepage
- **Sidebar Recommendations**: Block "Up next" and related videos
- **End Screen Suggestions**: Remove autoplay and end-screen videos
- **Comments (Optional)**: Hide comments section

### X (Twitter)

- **"For You" Timeline**: Block algorithmic recommendations
- **Trending Section**: Hide trending topics (often clickbait)
- **Who to Follow**: Remove suggested accounts
- **Sidebar Topics**: Hide "Topics to follow" section
- **Media Recommendations**: Block media tab suggestions

### Reddit

- **Entire Feed Blocking**: Block the whole Reddit feed as requested
- **Comments Blocking**: Hide all comment sections

### Instagram

- **Reels Tab**: Block short-form video trap
- **Explore Page**: Hide discovery and trending content
- **Suggested Posts**: Remove suggested posts in feed
- **Suggested Reels**: Hide suggested Reels after watching
- **Follower Counts**: Hide follower/following counts (mental health feature)

## 🚀 Installation

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension folder
5. The extension icon will appear in your Chrome toolbar

## 📱 Usage

### Basic Usage

1. Navigate to any supported platform (LinkedIn, YouTube, X/Twitter, Reddit, Instagram)
2. Click the extension icon in your Chrome toolbar
3. The current site's section will be highlighted and expanded
4. Toggle individual features on/off as needed

### Quick Actions

- **Block All**: Instantly block all feeds across all platforms
- **Unblock All**: Restore all feeds to normal
- **Toggle Current Site**: Block/unblock all features for the current site

### Platform-Specific Controls

Each platform has its own collapsible section with specific blocking options. The extension automatically detects which site you're on and highlights the relevant controls.

## 🎯 Why Use This Extension?

Social media platforms are designed to maximize engagement, often leading to:

- **Endless scrolling** and time waste
- **Dopamine addiction** from short-form content
- **Reduced productivity** and focus
- **Mental health impacts** from comparison and negativity

This extension helps you:

- ✅ Stay focused on your goals
- ✅ Reduce addictive browsing patterns
- ✅ Maintain essential functionality (posting, messaging, search)
- ✅ Control your social media experience
- ✅ Improve mental health by reducing toxic content exposure

## 🔒 Privacy & Security

This extension:

- ✅ Only works on the specified social media sites
- ✅ Stores settings locally in your browser using Chrome's sync storage
- ✅ Does not collect, transmit, or store any personal data
- ✅ Does not track your browsing activity
- ✅ Is open source and fully auditable
- ✅ Uses Manifest V3 for enhanced security

## 🛠️ Technical Details

### Architecture

- **Manifest V3** for modern Chrome compatibility
- **Content Scripts** with site-specific detection and blocking logic
- **CSS Selectors** for precise element targeting
- **Chrome Storage API** for persistent, synced settings
- **MutationObserver** for dynamic content handling
- **Modular Design** for easy maintenance and updates

### Supported Sites

- LinkedIn (www.linkedin.com)
- YouTube (www.youtube.com, m.youtube.com)
- X/Twitter (twitter.com, x.com, mobile versions)
- Reddit (www.reddit.com, old.reddit.com, new.reddit.com)
- Instagram (www.instagram.com)

## 🧪 Testing

The extension includes a comprehensive test suite. To test:

1. Navigate to any supported site
2. Open browser console (F12)
3. Run: `feedBlockerTester.runTests()`
4. Check the detailed test report

Or load the test file manually:

```javascript
// In browser console
const script = document.createElement("script");
script.src = chrome.runtime.getURL("test_comprehensive.js");
document.head.appendChild(script);
```

## 🔧 Development

### File Structure

```
├── manifest.json          # Extension configuration
├── content.js             # Main blocking logic
├── popup.html            # Extension interface
├── popup.js              # Interface functionality
├── styles.css            # CSS blocking rules
├── test_comprehensive.js  # Test suite
└── README.md             # This file
```

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly across all platforms
5. Submit a pull request

### Adding New Platforms

1. Add domain to `manifest.json` permissions
2. Add detection logic in `content.js`
3. Implement blocking methods for the platform
4. Add UI controls in `popup.html`
5. Add CSS rules in `styles.css`
6. Add tests in `test_comprehensive.js`

## 📋 Changelog

### Version 2.0 (Current)

- ✨ **NEW**: Multi-platform support (YouTube, X/Twitter, Reddit, Instagram)
- ✨ **NEW**: Quick action buttons (Block All, Unblock All, Toggle Current)
- ✨ **NEW**: Collapsible platform sections
- ✨ **NEW**: Current site highlighting
- ✨ **NEW**: Comprehensive test suite
- 🔄 **IMPROVED**: Better UI/UX design
- 🔄 **IMPROVED**: More robust element detection
- 🔄 **IMPROVED**: Enhanced error handling

### Version 1.0 (Previous)

- LinkedIn home feed blocking
- LinkedIn news feed blocking
- Basic popup interface

## 🤝 Support

If you encounter issues:

1. **Refresh the page** - Content scripts need to reload
2. **Check extension status** - Ensure it's enabled in chrome://extensions/
3. **Verify site support** - Make sure you're on a supported platform
4. **Run tests** - Use the built-in test suite to diagnose issues
5. **File an issue** - Report bugs in this repository with:
   - Browser version
   - Extension version
   - Site and URL where issue occurs
   - Console error messages
   - Screenshots if helpful

## 📄 License

MIT License - Feel free to modify and distribute as needed.

## 🙏 Acknowledgments

- Inspired by digital wellness and focus productivity movements
- Built for people who want to use social media intentionally
- Designed to preserve essential functionality while blocking distractions

---

**Stay focused, stay productive!** 🎯
