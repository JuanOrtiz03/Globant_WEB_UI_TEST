import { useState } from 'react'
import './styles/app.css'
import ContactList from './components/ContactList'
import Favorites from './components/Favorites'
import ContactModal from './components/ContactModal'
import Header from './components/Header'
import { useContacts } from './api/contactsContext'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { contactCount, favoriteCount } = useContacts()

  return (
    <div className="app">
      <Header 
        contactCount={contactCount}
        favoriteCount={favoriteCount}
      />
      <main>
        <Favorites />
        <ContactList onAdd={() => setIsModalOpen(true)} />
      </main>
      {isModalOpen && (
        <ContactModal 
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  )
}

export default App