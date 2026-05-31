// frontend/src/App.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/users';

function App() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [editingId, setEditingId] = useState(null);

  // Charger les utilisateurs au démarrage
  useEffect(() => {
    fetchUsers();
  }, []);

  // Fonction pour récupérer les données (READ)
  const fetchUsers = async () => {
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des utilisateurs', error);
    }
  };

  // Gérer la saisie dans le formulaire
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Gérer la soumission du formulaire (CREATE & UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      // Réinitialiser le formulaire
      setFormData({ name: '', email: '' });
      setEditingId(null);
      fetchUsers(); // Recharger la liste
    } catch (error) {
      console.error("Erreur lors de l'enregistrement", error);
    }
  };

  // Préparer un utilisateur pour modification
  const handleEdit = (user) => {
    setFormData({ name: user.name, email: user.email });
    setEditingId(user.id);
  };

  // Supprimer un utilisateur (DELETE)
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchUsers(); // Recharger la liste
    } catch (error) {
      console.error('Erreur lors de la suppression', error);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Gestion des Utilisateurs</h1>
      
      {/* Formulaire */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          name="name" 
          placeholder="Nom" 
          value={formData.name} 
          onChange={handleInputChange} 
          required 
          style={{ padding: '8px', flex: 1 }}
        />
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          value={formData.email} 
          onChange={handleInputChange} 
          required 
          style={{ padding: '8px', flex: 1 }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
          {editingId ? 'Mettre à jour' : 'Ajouter'}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setFormData({name: '', email: ''}) }}>
            Annuler
          </button>
        )}
      </form>

      {/* Liste des utilisateurs */}
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {users.map(user => (
          <li key={user.id} style={{ borderBottom: '1px solid #ccc', padding: '10px 0', display: 'flex', justifyContent: 'space-between' }}>
            <span>
              <strong>{user.name}</strong> - {user.email}
            </span>
            <div>
              <button onClick={() => handleEdit(user)} style={{ marginRight: '5px', cursor: 'pointer' }}>Éditer</button>
              <button onClick={() => handleDelete(user.id)} style={{ cursor: 'pointer', color: 'red' }}>Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;