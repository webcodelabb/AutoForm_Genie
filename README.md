# 🧞 AutoForm Genie

A smart Tampermonkey userscript that auto-detects and fills web forms with dummy data for fast testing and automation.

## ✨ Features

- **Smart Field Detection**: Automatically detects form fields by `name`, `id`, `placeholder`, and `class`
- **Multiple Profiles**: Switch between different test profiles (default, test, etc.)
- **Site-Specific Rules**: Custom data for popular sites like Facebook, LinkedIn, Twitter, GitHub
- **Toggle Overlay**: Beautiful floating button with menu controls
- **Hotkey Support**: Quick access with keyboard shortcuts
- **Auto-Submit**: Optional automatic form submission
- **Dynamic Forms**: Works with dynamically loaded forms using MutationObserver
- **Persistent Settings**: Saves your preferences using Tampermonkey storage

## 🚀 Installation

1. **Install Tampermonkey** (if not already installed)
   - [Chrome Web Store](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   - [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)

2. **Install AutoForm Genie**
   - Click the `autoform-genie.user.js` file in this repository
   - Tampermonkey will prompt you to install the script
   - Click "Install" to add it to your userscripts

## 🎯 Usage

### Basic Usage
- The script automatically runs on page load and fills forms with dummy data
- A floating button (🧞) appears in the top-right corner of every page
- Click the button to access the menu

### Keyboard Shortcuts
- **Ctrl + Alt + F**: Fill forms immediately
- **Ctrl + Alt + T**: Toggle auto-fill on/off

### Menu Options
- **Toggle Auto-fill**: Enable/disable automatic form filling
- **Fill Now**: Manually trigger form filling
- **Profile**: Switch between different test profiles
- **Settings**: Configure auto-submit and other options

## 📋 Supported Field Types

The script automatically detects and fills these field types:

| Field Type | Keywords Detected |
|------------|-------------------|
| First Name | `first`, `fname`, `given`, `forename` |
| Last Name | `last`, `lname`, `surname`, `family` |
| Email | `email`, `mail`, `e-mail` |
| Password | `password`, `pass`, `pwd` |
| Confirm Password | `confirm`, `confirmpass`, `repeat` |
| Address | `address`, `addr`, `street` |
| City | `city`, `town` |
| State | `state`, `province`, `region` |
| Country | `country`, `nation` |
| Phone | `phone`, `telephone`, `tel`, `mobile`, `cell` |
| ZIP/Postal | `zip`, `postal`, `postcode` |
| Company | `company`, `organization`, `org`, `employer` |
| Website | `website`, `site`, `url` |
| Username | `username`, `user`, `login`, `account` |
| Bio | `bio`, `about`, `description`, `desc` |
| Credit Card | `card`, `cc`, `credit`, `number` |
| Card Expiry | `expiry`, `exp`, `expiration` |
| Card CVV | `cvv`, `cvc`, `security` |
| Card Name | `cardname`, `cardholder` |

## 🎨 Customization

### Adding New Profiles
You can add custom profiles by editing the script. Look for the `DEFAULT_PROFILES` object and add your own:

```javascript
const DEFAULT_PROFILES = {
  default: { /* existing profile */ },
  test: { /* existing profile */ },
  myprofile: {
    firstname: "Your Name",
    lastname: "Your Surname",
    email: "your.email@example.com",
    // ... add more fields
  }
};
```

### Site-Specific Rules
Add custom rules for specific websites in the `SITE_RULES` object:

```javascript
const SITE_RULES = {
  'example.com': {
    firstname: "Custom Name",
    email: "custom@example.com",
    // ... site-specific data
  }
};
```

### Configuration
Modify the `CONFIG` object to change behavior:

```javascript
const CONFIG = {
  HOTKEY: 'F',           // Hotkey for fill
  TOGGLE_KEY: 'T',       // Hotkey for toggle
  AUTO_SUBMIT: false,    // Auto-submit forms
  DELAY: 1500,           // Delay before auto-fill
  BUTTON_SIZE: 50,       // Button size
  BUTTON_POSITION: 'top-right' // Button position
};
```

## 🔧 Advanced Features

### MutationObserver
The script uses MutationObserver to detect dynamically loaded forms and automatically fills them.

### Event Triggering
When filling fields, the script triggers proper DOM events (`input`, `change`) to ensure form validation works correctly.

### Storage Integration
Uses Tampermonkey's `GM_setValue` and `GM_getValue` to persist settings and profiles across sessions.

## 🛡️ Security Notes

- **Test Data Only**: All data is dummy/test data for automation purposes
- **No Sensitive Info**: No real personal information is stored or transmitted
- **Local Storage**: All settings are stored locally in your browser
- **Open Source**: Code is transparent and can be reviewed

## 🐛 Troubleshooting

### Script Not Working
1. Check if Tampermonkey is enabled
2. Verify the script is installed and enabled
3. Check browser console for any errors
4. Try refreshing the page

### Fields Not Being Filled
1. The field might not match the detection patterns
2. Check if the field is hidden or disabled
3. Try using the "Fill Now" option manually
4. Check the browser console for detection logs

### Button Not Visible
1. Check if the page has high z-index elements
2. Try scrolling the page to see if the button appears
3. Check if any CSS is conflicting with the button styles

## 📝 Changelog

### Version 1.0.0
- Initial release
- Smart field detection
- Multiple profiles support
- Site-specific rules
- Toggle overlay with menu
- Hotkey support
- Auto-submit option
- MutationObserver for dynamic forms
- Persistent settings storage

## 🤝 Contributing

Feel free to contribute by:
- Adding new field detection patterns
- Improving site-specific rules
- Adding new features
- Reporting bugs
- Suggesting improvements

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Muhammad Aminu Umar**
- GitHub: [@webcodelabb](https://github.com/webcodelabb)

---

**Happy Form Filling! 🧞✨** 