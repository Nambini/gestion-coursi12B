import { useState, useEffect } from 'react';
import axios from 'axios';

function Matieres() {
  const [matieres, setMatieres] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ id: '', nom: '', description: '' });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetchMatieres();
  }, []);

  const fetchMatieres = async () => {
    const res = await axios.get('http://localhost:5000/matieres');
    setMatieres(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await axios.put(`http://localhost:5000/matieres/${form.id}`, form);
      setEditing(false);
    } else {
      await axios.post('http://localhost:5000/matieres', form);
    }
    setForm({ id: '', nom: '', description: '' });
    fetchMatieres();
  };

  const handleEdit = (matiere) => {
    setForm(matiere);
    setEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cette matière ?')) {
      await axios.delete(`http://localhost:5000/matieres/${id}`);
      fetchMatieres();
    }
  };

  const filtered = matieres.filter(m =>
    m.nom.toLowerCase().includes(search.toLowerCase()) ||
    (m.description && m.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2>Matières</h2>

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
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button type="submit">{editing ? 'Modifier' : 'Ajouter'}</button>
        {editing && <button type="button" onClick={() => { setEditing(false); setForm({ id: '', nom: '', description: '' }); }}>Annuler</button>}
      </form>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(m => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.nom}</td>
              <td>{m.description}</td>
              <td>
                <button onClick={() => handleEdit(m)}>Modifier</button>
                <button onClick={() => handleDelete(m.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Matieres;
