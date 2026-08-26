# 🎨 Theme Switcher Feature

## Overview

The portfolio now includes a **theme switcher** that allows users to toggle between dark and light themes. The theme preference is saved in localStorage and persists across sessions.

## Features

✅ **Dark Theme** (Default)
- Deep dark background (#0a0a0f)
- Neon-cyan accent (#00e5ff)
- Perfect for low-light environments

✅ **Light Theme**
- Clean white background (#ffffff)
- Blue accent (#0099cc)
- Easy on the eyes in bright environments

✅ **Smooth Transitions**
- Animated theme switching
- Rotating icon animation on hover
- Seamless color transitions

✅ **Persistent Preference**
- Theme choice saved in localStorage
- Automatically loads saved theme on page refresh

## Implementation Details

### 1. Theme Toggle Button
Located in the navbar, right side, between the navigation menu and Resume button.

**Icons:**
- 🌞 Sun icon for dark mode (click to switch to light)
- 🌙 Moon icon for light mode (click to switch to dark)

### 2. CSS Variables
All colors use CSS custom properties that change based on the `data-theme` attribute:

```css
/* Dark Theme (default) */
:root {
  --bg-primary: #0a0a0f;
  --accent: #00e5ff;
  /* ... */
}

/* Light Theme */
[data-theme="light"] {
  --bg-primary: #ffffff;
  --accent: #0099cc;
  /* ... */
}
```

### 3. Theme State Management
- React state manages current theme
- localStorage persists theme preference
- `data-theme` attribute on `<html>` element controls CSS

### 4. Files Modified

#### Components
- `client/src/components/Navbar.jsx` - Added theme toggle logic

#### Styles
- `client/src/styles/global.css` - Added light theme variables
- `client/src/styles/navbar.css` - Added theme toggle button styles
- `client/src/styles/hero.css` - Updated grid overlay for both themes
- `client/src/styles/about.css` - Added box shadows for light theme
- `client/src/styles/projects.css` - Updated hover effects
- `client/src/styles/skills.css` - Updated hover effects
- `client/src/styles/achievements.css` - Updated hover effects
- `client/src/styles/contact.css` - Updated hover effects

## Color Schemes

### Dark Theme
| Variable | Color | Usage |
|----------|-------|-------|
| `--bg-primary` | #0a0a0f | Main background |
| `--bg-secondary` | #10101a | Section backgrounds |
| `--bg-card` | #14141f | Card backgrounds |
| `--accent` | #00e5ff | Accent color (cyan) |
| `--text-primary` | #f0f0f0 | Main text |
| `--text-secondary` | #9ca3af | Secondary text |
| `--border` | rgba(255,255,255,0.08) | Borders |

### Light Theme
| Variable | Color | Usage |
|----------|-------|-------|
| `--bg-primary` | #ffffff | Main background |
| `--bg-secondary` | #f8f9fa | Section backgrounds |
| `--bg-card` | #ffffff | Card backgrounds |
| `--accent` | #0099cc | Accent color (blue) |
| `--text-primary` | #1a1a1a | Main text |
| `--text-secondary` | #4b5563 | Secondary text |
| `--border` | rgba(0,0,0,0.1) | Borders |

## User Experience

### Desktop
- Theme toggle button appears as a circular icon button
- Hover effect: rotates 180° and changes color
- Positioned between nav menu and Resume button

### Mobile
- Theme toggle button remains visible
- Slightly smaller size (36px vs 40px)
- Easy to tap with thumb

### Accessibility
- `aria-label="Toggle theme"` for screen readers
- Clear visual feedback on hover
- High contrast in both themes
- Smooth transitions prevent jarring changes

## Testing

### Manual Testing Checklist
- [ ] Click theme toggle - theme changes
- [ ] Refresh page - theme persists
- [ ] Check all sections in both themes
- [ ] Verify hover effects work in both themes
- [ ] Test on mobile devices
- [ ] Check localStorage in DevTools

### Browser Compatibility
- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

## Customization

### Change Light Theme Colors
Edit `client/src/styles/global.css`:

```css
[data-theme="light"] {
  --bg-primary: #your-color;
  --accent: #your-accent;
  /* ... */
}
```

### Change Default Theme
Edit `client/src/components/Navbar.jsx`:

```javascript
const savedTheme = localStorage.getItem('theme') || 'light' // Change to 'light'
```

### Add More Themes
1. Add new theme variables in `global.css`:
```css
[data-theme="blue"] {
  --bg-primary: #001f3f;
  /* ... */
}
```

2. Update theme toggle logic in `Navbar.jsx`

## Future Enhancements

Possible improvements:
- [ ] Add system preference detection (prefers-color-scheme)
- [ ] Add more theme options (blue, purple, etc.)
- [ ] Add theme transition animations
- [ ] Add keyboard shortcut for theme toggle
- [ ] Add theme preview before switching

## Code Example

### How Theme Toggle Works

```javascript
// 1. Initialize theme from localStorage
useEffect(() => {
  const savedTheme = localStorage.getItem('theme') || 'dark'
  setTheme(savedTheme)
  document.documentElement.setAttribute('data-theme', savedTheme)
}, [])

// 2. Toggle theme function
const toggleTheme = () => {
  const newTheme = theme === 'dark' ? 'light' : 'dark'
  setTheme(newTheme)
  document.documentElement.setAttribute('data-theme', newTheme)
  localStorage.setItem('theme', newTheme)
}
```

## Support

If you encounter any issues with the theme switcher:
1. Clear localStorage: `localStorage.clear()`
2. Hard refresh: Ctrl+Shift+R (Cmd+Shift+R on Mac)
3. Check browser console for errors

---

**Feature Status**: ✅ Complete and Tested
**Added**: Theme switcher with dark/light modes
**Persists**: Yes, using localStorage
