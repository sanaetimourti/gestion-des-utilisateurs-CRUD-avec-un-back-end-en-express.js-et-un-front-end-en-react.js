import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; // Import du nouveau CSS

const API_URL = 'http://localhost:5000/api/users';

interface User {
  id: number;
  name: string;
  email: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  
  // État pour contrôler l'affichage de la fenêtre modale
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (error) {
      console.error('Erreur', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Ouvre la modale en mode création
  const openModalForCreate = () => {
    setEditingId(null);
    setFormData({ name: '', email: '' });
    setIsModalOpen(true);
  };

  // Ouvre la modale en mode édition
  const openModalForEdit = (user: User) => {
    setEditingId(user.id);
    setFormData({ name: user.name, email: user.email });
    setIsModalOpen(true);
  };

  // Ferme la modale
  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ name: '', email: '' });
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      closeModal(); // Ferme le formulaire après soumission
      fetchUsers();
    } catch (error) {
      console.error("Erreur enregistrement", error);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    // Confirmation de sécurité native
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer l'utilisateur "${name}" ?`)) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchUsers();
      } catch (error) {
        console.error('Erreur suppression', error);
      }
    }
  };

  return (
    <div className="dashboard-container">
      {/* 1. BARRE D'OUTILS */}
      <div className="toolbar">
        <h1 className="main-title">
          Utilisateurs <span>({users.length} au total)</span>
        </h1>
        <button onClick={openModalForCreate} className="btn btn-primary">
          + Ajouter un utilisateur
        </button>
      </div>

      {/* 2. PANNEAU DU TABLEAU */}
      <div className="table-panel">
        {users.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom Complet</th>
                <th>Adresse Email</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <li key={user.id} style={{ display: 'none' }}>Ce li est inutile, React utilise la clé du tr</li>
              ))}
              {/* Correction de la boucle : map sur les tr directement */}
              {users.map(user => (
                 <tr key={user.id}>
                    <td>{user.id.toString().slice(-4)}</td> {/* Affiche les 4 derniers chiffres de l'ID */}
                    <td className="col-name">{user.name}</td>
                    <td className="col-email">{user.email}</td>
                    <td>
                        <div className="actions-cell">
                            <button onClick={() => openModalForEdit(user)} className="btn btn-edit btn-sm">Modifier</button>
                            <button onClick={() => handleDelete(user.id, user.name)} className="btn btn-danger btn-sm">Supprimer</button>
                        </div>
                    </td>
                 </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            Aucun utilisateur trouvé. Cliquez sur le bouton "+" pour en ajouter un.
          </div>
        )}
      </div>

      {/* 3. FENÊTRE MODALE (affichée conditionnellement) */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">
                {editingId ? 'Modifier l\'utilisateur' : 'Nouveau utilisateur'}
              </h2>
              <button onClick={closeModal} className="close-modal">&times;</button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nom Complet</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  required 
                  className="modal-input"
                  placeholder="Jean Dupont"
                />
              </div>
              <div className="form-group">
                <label>Adresse Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleInputChange} 
                  required 
                  className="modal-input"
                  placeholder="jean.dupont@email.com"
                />
              </div>
              <div style={{marginTop: '24px'}}>
                <button type="submit" className="btn btn-success">
                  {editingId ? 'Sauvegarder les modifications' : 'Créer l\'utilisateur'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;