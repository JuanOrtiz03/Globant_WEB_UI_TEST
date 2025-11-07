from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# In-memory storage for contacts
contacts = []
contact_id_counter = 1

def get_next_id():
    global contact_id_counter
    current_id = contact_id_counter
    contact_id_counter += 1
    return current_id

@app.route('/api/contacts', methods=['GET'])
def get_contacts():
    return jsonify(contacts)

@app.route('/api/contacts', methods=['POST'])
def create_contact():
    data = request.json
    if not data or not all(key in data for key in ['name', 'phone']):
        return jsonify({'error': 'Name and phone are required'}), 400
    
    new_contact = {
        'id': get_next_id(),
        'name': data['name'],
        'phone': data['phone'],
        'email': data.get('email', ''),
        'favorite': data.get('favorite', False)
    }
    contacts.append(new_contact)
    return jsonify(new_contact), 201

@app.route('/api/contacts/<int:contact_id>', methods=['PUT'])
def update_contact(contact_id):
    data = request.json
    for contact in contacts:
        if contact['id'] == contact_id:
            contact.update({
                'name': data.get('name', contact['name']),
                'phone': data.get('phone', contact['phone']),
                'email': data.get('email', contact['email']),
                'favorite': data.get('favorite', contact['favorite'])
            })
            return jsonify(contact)
    return jsonify({'error': 'Contact not found'}), 404

@app.route('/api/contacts/<int:contact_id>', methods=['DELETE'])
def delete_contact(contact_id):
    for i, contact in enumerate(contacts):
        if contact['id'] == contact_id:
            deleted_contact = contacts.pop(i)
            return jsonify(deleted_contact)
    return jsonify({'error': 'Contact not found'}), 404

@app.route('/api/contacts/favorites', methods=['GET'])
def get_favorite_contacts():
    favorite_contacts = [contact for contact in contacts if contact['favorite']]
    return jsonify(favorite_contacts)

if __name__ == '__main__':
    app.run(debug=True, port=5000)