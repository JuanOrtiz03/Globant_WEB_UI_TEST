import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ContactsProvider } from './api/contactsContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ContactsProvider>
      <App />
    </ContactsProvider>
  </React.StrictMode>
)