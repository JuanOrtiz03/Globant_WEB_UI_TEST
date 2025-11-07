import { useState } from 'react'
import { useContacts } from '../api/contactsContext'
import './ContactList.css'

function Contact({ contact, onToggleFavorite, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const initials = contact.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()

  return (
    <div className={`contact ${isExpanded ? 'expanded' : ''}`}>
      <div className="contact-header" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="avatar" style={{ backgroundColor: contact.color || '#ccc' }}>
          {initials}
        </div>
        <div className="contact-info">
          <h3>{contact.name}</h3>
          <p>{contact.email}</p>
        </div>
      </div>
      {isExpanded && (
        <div className="contact-details">
          {contact.phone && <p>📞 {contact.phone}</p>}
          <div className="contact-actions">
            <button
              className="button-icon"
              onClick={() => onToggleFavorite(contact.id)}
              aria-label={contact.isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              {contact.isFavorite ? '❤️' : '🤍'}
            </button>
            <button
              className="button-icon delete"
              onClick={() => onDelete(contact.id)}
              aria-label="Delete contact"
            >
              🗑️
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function ContactList({ onAdd }) {
  const { contacts, toggleFavorite, deleteContact } = useContacts()
  const [searchTerm, setSearchTerm] = useState('')

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="contact-list">
      <div className="contact-list-header">
        <h2>Contact List</h2>
        <button className="button" onClick={onAdd}>+ New Contact</button>
      </div>
      <input
        type="search"
        placeholder="Search contacts..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      <div className="contacts-grid">
        {filteredContacts.map(contact => (
          <Contact
            key={contact.id}
            contact={contact}
            onToggleFavorite={toggleFavorite}
            onDelete={deleteContact}
          />
        ))}
      </div>
    </div>
  )
}

export default ContactList