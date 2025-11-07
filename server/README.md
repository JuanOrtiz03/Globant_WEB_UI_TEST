# Flask Backend API Documentation

## Overview
This API provides endpoints to manage contacts in a simple contact management system. The data is stored in-memory and will be reset when the server restarts.

## Base URL
`http://localhost:5000/api`

## Endpoints

### Get All Contacts
- **URL**: `/contacts`
- **Method**: `GET`
- **Response**: Array of contact objects
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "phone": "123-456-7890",
    "email": "john@example.com",
    "favorite": false
  }
]
```

### Create Contact
- **URL**: `/contacts`
- **Method**: `POST`
- **Body**:
```json
{
  "name": "John Doe",
  "phone": "123-456-7890",
  "email": "john@example.com",
  "favorite": false
}
```
- **Response**: Created contact object with assigned ID

### Update Contact
- **URL**: `/contacts/<contact_id>`
- **Method**: `PUT`
- **Body**: Same as create contact
- **Response**: Updated contact object

### Delete Contact
- **URL**: `/contacts/<contact_id>`
- **Method**: `DELETE`
- **Response**: Deleted contact object

### Get Favorite Contacts
- **URL**: `/contacts/favorites`
- **Method**: `GET`
- **Response**: Array of favorite contact objects

## Setup Instructions

1. Make sure you have Python 3.8+ and pipenv installed
2. Navigate to the server directory
3. Install dependencies:
   ```bash
   pipenv install
   ```
4. Start the server:
   ```bash
   pipenv run python app.py
   ```
5. The server will run on http://localhost:5000