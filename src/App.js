import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Navbar from './components/Navbar';
import Etudiants from './components/Etudiants';
import Matieres from './components/Matieres';
import Cours from './components/Cours';
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Switch>
          <Route exact path="/" component={() => <h2>Bienvenue dans la gestion des cours I12B</h2>} />
          <Route path="/etudiants" component={Etudiants} />
          <Route path="/matieres" component={Matieres} />
          <Route path="/cours" component={Cours} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;
