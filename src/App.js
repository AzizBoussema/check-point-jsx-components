// les imports des composants
import './App.css';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import ImageURL from './components/ImageURL';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import imgProfile from './assets/photo profil.jpg'

// Affichage du nom ou non !!!
function App() {
  const userName ="Aziz BOUSSEMA"
  return (
    // les cards de bootstrap
    <div className="App">
       <Card style={{ width: '20rem' }}>
        {/* appel image */}
      <ImageURL/>
      <Card.Body>
        {/* appel name */}
        <Card.Title><Name/></Card.Title>
        <Card.Text>
          {/* appel la description */}
         <Description/>
        </Card.Text>
        {/* appel le prix */}
        <Button variant="dark"><Price/></Button>
        
      </Card.Body>
    </Card>
    {/* Affichage message */}
      {userName? `Hello ${userName}` : "Hello, there!"}
      {userName && <img src={imgProfile} alt='profile'/>}
    </div>
  );
}

export default App;
