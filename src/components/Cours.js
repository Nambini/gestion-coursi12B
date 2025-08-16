import { useState, useEffect } from 'react';
import axios from 'axios';

function Cours() {
  const [cours, setCours] = useState([]);
  const [matieres, setMatieres] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ id: '', titre: '', matiere_id: '', professeur: '', date_cours: '' });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetchCours();
    fetchMatieres();
  }, []);

  const fetchCours = async () => {
    const res = await axios.get('http://localhost:5000/cours');
    setCours(res.data);
  };

  const fetchMatieres = async () => {
    const res = await axios.get('http://localhost:5000/matieres');
    setMatieres(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await axios.put(`http://localhost:5000/cours/${form.id}`, form);
      setEditing(false);
    } else {
      await axios.post('http://localhost:5000/cours', form);
    }
    setForm({ id: '', titre: '', matiere_id: '', professeur: '', date_cours: '' });
    fetchCours();
  };

  const handleEdit = (c) => {
    setForm({ id: c.id, titre: c.titre, matiere_id: c.matiere_id || '', professeur: c.professeur, date_cours: c.date_cours });
    setEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer ce cours ?')) {
      await axios.delete(`http://localhost:5000/cours/${id}`);
      fetchCours();
    }
  };

  const filtered = cours.filter(c =>
    c.titre.toLowerCase().includes(search.toLowerCase()) ||
    (c.professeur && c.professeur.toLowerCase().includes(search.toLowerCase())) ||
    (c.matiere && c.matiere.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2>Cours</h2>

      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: '10px', padding: '5px' }}
      />

      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Titre"
          value={form.titre}
          required
          onChange={(e) => setForm({ ...form, titre: e.target.value })}
        />
        <select value={form.matiere_id} required onChange={(e) => setForm({ ...form, matiere_id: e.target.value })}>
          <option value="">Sélectionner la matière</option>
          {matieres.map(m => (
            <option key={m.id} value={m.id}>{m.nom}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Professeur"
          value={form.professeur}
          onChange={(e) => setForm({ ...form, professeur: e.target.value })}
        />
        <input
          type="date"
          value={form.date_cours}
          onChange={(e) => setForm({ ...form, date_cours: e.target.value })}
        />
        <button type="submit">{editing ? 'Modifier' : 'Ajouter'}</button>
        {editing && <button type="button" onClick={() => { setEditing(false); setForm({ id: '', titre: '', matiere_id: '', professeur: '', date_cours: '' }); }}>Annuler</button>}
      </form>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Titre</th>
            <th>Matière</th>
            <th>Professeur</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.titre}</td>
              <td>{c.matiere}</td>
              <td>{c.professeur}</td>
              <td>{c.date_cours}</td>
              <td>
                <button onClick={() => handleEdit(c)}>Modifier</button>
                <button onClick={() => handleDelete(c.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Cours;
