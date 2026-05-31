const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Base de données simulée en mémoire
let users = [
  { id: 1, name: 'sanae', email: 'sanae@gmail.com' },
  { id: 2, name: 'ali', email: 'ali@gmail.com' }
];

// --- ROUTES CRUD ---

// READ : Récupérer tous les utilisateurs
app.get('/api/users', (req, res) => {
  res.json(users);
});

// CREATE : Ajouter un utilisateur
app.post('/api/users', (req, res) => {
  const newUser = { id: Date.now(), ...req.body };
  users.push(newUser);
  res.status(201).json(newUser);
});

// UPDATE : Mettre à jour un utilisateur existant
app.put('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);
  
  if (index !== -1) {
    users[index] = { id, ...req.body };
    res.json(users[index]);
  } else {
    res.status(404).json({ message: 'Utilisateur non trouvé' });
  }
});

// DELETE : Supprimer un utilisateur
app.delete('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  users = users.filter(u => u.id !== id);
  res.status(204).send();
});

// Démarrage du serveur
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});