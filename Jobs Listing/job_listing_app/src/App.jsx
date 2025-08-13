import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddJobs from "./pages/AddJobs";
import GetJobs from "./pages/GetJobs";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/addJobs" element={<AddJobs />} />
        <Route path="/getJobs" element={<GetJobs />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
