import { useContacts } from '../api/contactsContext'
import './Favorites.css'

function Favorites() {
  const { contacts } = useContacts()
  const favorites = contacts.filter(contact => contact.isFavorite)

  if (favorites.length === 0) {
    return null
  }

  return (
    <div className="favorites">
      <h2>Favorites</h2>
      <div className="favorites-grid">
        {favorites.map(contact => {
          const initials = contact.name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()

          return (
            <div key={contact.id} className="favorite-item">
              <div 
                className="avatar"
                style={{ backgroundColor: contact.color || '#ccc' }}
              >
                {initials}
              </div>
              <div className="favorite-info">
                <h3>{contact.name}</h3>
                <p>{contact.email}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Favorites