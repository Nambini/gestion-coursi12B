import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className="navbar">
      <Link to="/">Accueil</Link>
      <Link to="/etudiants">Étudiants</Link>
      <Link to="/matieres">Matières</Link>
      <Link to="/cours">Cours</Link>
    </div>
  );
}

export default Navbar;
