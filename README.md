# GitHub User Explorer

A modern, responsive web application that allows users to search for GitHub profiles and explore their repositories. Built with vanilla JavaScript using the GitHub API.

![GitHub User Explorer](https://img.shields.io/badge/GitHub-User%20Explorer-blue?style=for-the-badge&logo=github)

## ✨ Features

- 🔍 **Search GitHub Users** - Enter any GitHub username to explore their profile
- 👤 **User Profile Display** - View avatar, bio, location, and follower stats
- 📚 **Repository Explorer** - Browse user's public repositories with star counts and languages
- ⚡ **Fast & Responsive** - Built with modern JavaScript and responsive CSS
- 🎨 **Dark Theme** - Beautiful dark UI with smooth animations
- ⌨️ **Keyboard Support** - Press Enter to search from the input field
- 🚀 **No Dependencies** - Pure vanilla JavaScript, no external libraries

## 🛠️ Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Async/await, fetch API, DOM manipulation
- **GitHub REST API** - User and repository data

## 📁 Project Structure

```
UserExplorer/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styling and responsive design
└── js/
    ├── api.js          # GitHub API functions
    ├── utils.js        # DOM manipulation utilities
    └── main.js         # Event handlers and main logic
```

## 🚀 How to Use

1. **Clone or Download** the project files
2. **Open `index.html`** in any modern web browser
3. **Enter a GitHub username** in the search field
4. **Click "Search"** or press **Enter** to explore the profile
5. **View profile information** and browse repositories

## 🔧 API Usage

This project uses the GitHub REST API v3:

- **User Profile**: `https://api.github.com/users/{username}`
- **User Repositories**: `https://api.github.com/users/{username}/repos`

No API key required for basic usage (60 requests per hour from same IP).

## 📱 Responsive Design

The application is fully responsive and works on:

- Desktop computers
- Tablets
- Mobile phones

## 🎯 Key Functions

### API Layer (`api.js`)

- `fetchUserProfile(username)` - Gets user profile data
- `fetchUserRepos(username)` - Gets user repositories

### Utility Layer (`utils.js`)

- `displayLoading()` - Shows loading spinner
- `displayError(message)` - Shows error messages
- `displayProfile(data)` - Renders user profile
- `displayRepos(data)` - Renders repository grid
- `clearDisplay()` - Clears previous results

### Main Logic (`main.js`)

- Event listeners for search button and Enter key
- Input validation and error handling
- Orchestrates API calls and UI updates

## 🌟 Sample Users to Try

- `torvalds` - Linux creator
- `github` - GitHub's official account
- `microsoft` - Microsoft organization
- `facebook` - Meta's GitHub account

## 📝 Notes

- **Rate Limiting**: GitHub API allows 60 requests per hour without authentication
- **Error Handling**: Gracefully handles invalid usernames and network errors
- **Performance**: Uses `Promise.all()` for parallel API calls
- **Accessibility**: Semantic HTML and keyboard navigation support



**Built using vanilla JavaScript**</content>
<parameter name="filePath">README.md
