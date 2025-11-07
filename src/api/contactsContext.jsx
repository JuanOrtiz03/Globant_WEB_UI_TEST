import { createContext, useContext, useState, useEffect } from 'react'

const ContactsContext = createContext()

export function ContactsProvider({ children }) {
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem('contacts')
    return saved ? JSON.parse(saved) : []
  })

  // Update localStorage when contacts change
  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts))
  }, [contacts])

  // Calculate counts
  const contactCount = contacts.length
  const favoriteCount = contacts.filter(contact => contact.isFavorite).length

  const addContact = (contact) => {
    setContacts(prev => [...prev, { ...contact, id: Date.now().toString() }])
  }

  const updateContact = (id, updates) => {
    setContacts(prev => prev.map(contact => 
      contact.id === id ? { ...contact, ...updates } : contact
    ))
  }

  const deleteContact = (id) => {
    setContacts(prev => prev.filter(contact => contact.id !== id))
  }

  const toggleFavorite = (id) => {
    setContacts(prev => prev.map(contact => 
      contact.id === id ? { ...contact, isFavorite: !contact.isFavorite } : contact
    ))
  }

  return (
    <ContactsContext.Provider value={{
      contacts,
      addContact,
      updateContact,
      deleteContact,
      toggleFavorite,
      contactCount,
      favoriteCount
    }}>
      {children}
    </ContactsContext.Provider>
  )
}

export function useContacts() {
  const context = useContext(ContactsContext)
  if (!context) {
    throw new Error('useContacts must be used within a ContactsProvider')
  }
  return context
}