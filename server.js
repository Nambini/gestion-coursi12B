const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

// --- Connexion à MySQL ---
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',       // ton user MySQL
    password: '',       // ton mot de passe
    database: 'gestcours_i12b'
});

db.connect(err => {
    if (err) throw err;
    console.log('Connecté à la base MySQL!');
});

// ==================== CRUD Étudiants ====================

// Lire tous les étudiants
app.get('/etudiants', (req, res) => {
    db.query('SELECT * FROM etudiants', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Ajouter un étudiant
app.post('/etudiants', (req, res) => {
    const { nom, prenom, email } = req.body;
    db.query('INSERT INTO etudiants (nom, prenom, email) VALUES (?, ?, ?)', 
        [nom, prenom, email], 
        (err, results) => {
            if (err) throw err;
            res.json({ id: results.insertId, nom, prenom, email });
        });
});

// Modifier un étudiant
app.put('/etudiants/:id', (req, res) => {
    const { id } = req.params;
    const { nom, prenom, email } = req.body;
    db.query('UPDATE etudiants SET nom=?, prenom=?, email=? WHERE id=?',
        [nom, prenom, email, id],
        (err) => {
            if (err) throw err;
            res.json({ message: 'Étudiant modifié !' });
        });
});

// Supprimer un étudiant
app.delete('/etudiants/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM etudiants WHERE id=?', [id], (err) => {
        if (err) throw err;
        res.json({ message: 'Étudiant supprimé !' });
    });
});

// ==================== CRUD Matières ====================

app.get('/matieres', (req, res) => {
    db.query('SELECT * FROM matieres', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

app.post('/matieres', (req, res) => {
    const { nom, description } = req.body;
    db.query('INSERT INTO matieres (nom, description) VALUES (?, ?)',
        [nom, description],
        (err, results) => {
            if (err) throw err;
            res.json({ id: results.insertId, nom, description });
        });
});

app.put('/matieres/:id', (req, res) => {
    const { id } = req.params;
    const { nom, description } = req.body;
    db.query('UPDATE matieres SET nom=?, description=? WHERE id=?',
        [nom, description, id],
        (err) => {
            if (err) throw err;
            res.json({ message: 'Matière modifiée !' });
        });
});

app.delete('/matieres/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM matieres WHERE id=?', [id], (err) => {
        if (err) throw err;
        res.json({ message: 'Matière supprimée !' });
    });
});

// ==================== CRUD Cours ====================

app.get('/cours', (req, res) => {
    db.query('SELECT c.id, c.titre, c.professeur, c.date_cours, m.nom AS matiere ' +
             'FROM cours c JOIN matieres m ON c.matiere_id = m.id', 
    (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

app.post('/cours', (req, res) => {
    const { titre, matiere_id, professeur, date_cours } = req.body;
    db.query('INSERT INTO cours (titre, matiere_id, professeur, date_cours) VALUES (?, ?, ?, ?)',
        [titre, matiere_id, professeur, date_cours],
        (err, results) => {
            if (err) throw err;
            res.json({ id: results.insertId, titre, matiere_id, professeur, date_cours });
        });
});

app.put('/cours/:id', (req, res) => {
    const { id } = req.params;
    const { titre, matiere_id, professeur, date_cours } = req.body;
    db.query('UPDATE cours SET titre=?, matiere_id=?, professeur=?, date_cours=? WHERE id=?',
        [titre, matiere_id, professeur, date_cours, id],
        (err) => {
            if (err) throw err;
            res.json({ message: 'Cours modifié !' });
        });
});

app.delete('/cours/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM cours WHERE id=?', [id], (err) => {
        if (err) throw err;
        res.json({ message: 'Cours supprimé !' });
    });
});

// ==================== Lancer le serveur ====================
app.listen(port, () => {
    console.log(`Serveur Node.js démarré sur http://localhost:${port}`);
});
