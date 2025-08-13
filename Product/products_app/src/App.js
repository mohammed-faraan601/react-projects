import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import AddProduct from "./Components/AddProduct";
import Login from "./Components/Login";
import AdminDashboard from "./Components/AdminDashboard";
import UserDashboard from "./Components/UserDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route path="/login" element={<Login />} />
        </Route>
        <Route path="/addProduct" element={<AddProduct />} />

        <Route path="/adminDashboard" element={<AdminDashboard />} />
        <Route path="/userDashboard" element={<UserDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
