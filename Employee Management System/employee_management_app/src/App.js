import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AddEmployee from './Components/AddEmployee';
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import EditEmployee from './Components/EditEmployee';

function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/addEmployee" element={<AddEmployee />}></Route>
        <Route path="/editEmployee/:id" element={<EditEmployee />}></Route>
      </Routes>
      </BrowserRouter>
     
      
    </div>

  );
}

export default App;
