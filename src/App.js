import logo from './logo.svg';
import './App.css';
import Controls from './Control';
import UserList from './UserList';
import Footer from './Footer';

function App() {
  let date = new Date();
  let currentYear = date.getFullYear();
  let isLoggedIn = true;

  return (
    <div className="App">
      <h1>ENSF-381: Full Stack Web Development</h1>
      <p>React Componenets</p>
      <p>{currentYear}</p>
      {isLoggedIn ? <section><Controls /> <UserList /> <Footer />  </section> : <p>Please log in.</p>} 
    </div>
  );
}

export default App;
