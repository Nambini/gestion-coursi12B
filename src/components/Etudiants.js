import { useState, useEffect } from 'react';
import axios from 'axios';

function Etudiants() {
  const [etudiants, setEtudiants] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ id: '', nom: '', prenom: '', email: '' });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetchEtudiants();
  }, []);

  const fetchEtudiants = async () => {
    try {
      const res = await axios.get('http://localhost:5000/etudiants');
      setEtudiants(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await axios.put(`http://localhost:5000/etudiants/${form.id}`, form);
      setEditing(false);
    } else {
      await axios.post('http://localhost:5000/etudiants', form);
    }
    setForm({ id: '', nom: '', prenom: '', email: '' });
    fetchEtudiants();
  };

  const handleEdit = (etudiant) => {
    setForm(etudiant);
    setEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cet étudiant ?')) {
      await axios.delete(`http://localhost:5000/etudiants/${id}`);
      fetchEtudiants();
    }
  };

  const filtered = etudiants.filter(e =>
    e.nom.toLowerCase().includes(search.toLowerCase()) ||
    e.prenom.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2>Étudiants</h2>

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
          placeholder="Nom"
          value={form.nom}
          required
          onChange={(e) => setForm({ ...form, nom: e.target.value })}
        />
        <input
          type="text"
          placeholder="Prénom"
          value={form.prenom}
          required
          onChange={(e) => setForm({ ...form, prenom: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button type="submit">{editing ? 'Modifier' : 'Ajouter'}</button>
        {editing && <button type="button" onClick={() => { setEditing(false); setForm({ id: '', nom: '', prenom: '', email: '' }); }}>Annuler</button>}
      </form>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(e => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.nom}</td>
              <td>{e.prenom}</td>
              <td>{e.email}</td>
              <td>
                <button onClick={() => handleEdit(e)}>Modifier</button>
                <button onClick={() => handleDelete(e.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Etudiants;
