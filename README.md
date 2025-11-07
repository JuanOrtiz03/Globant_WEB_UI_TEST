# Contacts App Demo

A simple contacts management application built with React and Vite.

## Features

- Add, edit, and delete contacts
- Favorite contacts with quick access
- Contact details with expand/collapse
- Search functionality
- Real-time contact and favorites counters
- Responsive design
- Accessible UI with ARIA attributes
- Local storage persistence

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

4. Preview production build:
   ```bash
   npm run preview
   ```

## Technical Notes

- Built with React 18 and Vite
- Uses CSS Modules for styling
- In-memory storage with localStorage persistence
- No external CSS frameworks
- Responsive and accessible design

## Project Structure

```
src/
  ├── api/
  │   └── contactsContext.jsx    # Contact management logic
  ├── components/
  │   ├── ContactList.jsx        # Main contact list
  │   ├── ContactModal.jsx       # Add/edit contact form
  │   ├── Favorites.jsx          # Favorites view
  │   └── Header.jsx            # App header with stats
  ├── styles/
  │   └── app.css               # Global styles
  ├── App.jsx                   # Main app component
  └── main.jsx                  # Entry point
```

## Backend Integration

This is a frontend-only demo. To integrate with a backend:

1. Update `vite.config.js` proxy settings
2. Modify `api/contactsContext.jsx` to use actual API calls
3. Update environment variables as needed