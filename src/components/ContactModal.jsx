import { useState, useEffect, useRef } from 'react'
import { useContacts } from '../api/contactsContext'
import './ContactModal.css'

function ContactModal({ onClose }) {
  const { addContact } = useContacts()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    color: '#4caf50'
  })
  const [errors, setErrors] = useState({})
  const modalRef = useRef(null)
  const nameInputRef = useRef(null)

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    nameInputRef.current?.focus()

    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const validate = () => {
    const newErrors = {}
    if (formData.name.length < 5) {
      newErrors.name = 'Name must be at least 5 characters'
    }
    if (formData.email.length < 5 || !formData.email.includes('@')) {
      newErrors.email = 'Enter a valid email address'
    }
    if (formData.phone && !/^[0-9]*$/.test(formData.phone)) {
      newErrors.phone = 'Phone must contain only digits'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      addContact(formData)
      onClose()
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div 
        className="modal" 
        ref={modalRef}
        role="dialog"
        aria-labelledby="modal-title"
      >
        <h2 id="modal-title">Add New Contact</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              ref={nameInputRef}
              value={formData.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && <span className="error" id="name-error" role="alert">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && <span className="error" id="email-error" role="alert">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone (optional)</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            {errors.phone && <span className="error" id="phone-error" role="alert">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="color">Color</label>
            <input
              type="color"
              id="color"
              name="color"
              value={formData.color}
              onChange={handleChange}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="button secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="button">
              Add Contact
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContactModal