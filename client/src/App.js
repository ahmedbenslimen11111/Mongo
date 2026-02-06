
import { Route, Routes } from 'react-router-dom';
import './App.css';
import AddContact from './Components/AddContact';
import NavContact from './Components/NavContact';
import Home from './Components/Home';
import ListContact from './Components/ListContact';
import EditContact from './Components/EditContact';

function App() {
  return (
    <div className="App">
     <NavContact/>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/ListContact' element={<ListContact/>}/>
        <Route path='/AddContact' element={<AddContact/>}/>
        <Route path='/editcontact/:id' element={<EditContact/>}></Route>
      </Routes> 
    </div>
  );
}

export default App;
