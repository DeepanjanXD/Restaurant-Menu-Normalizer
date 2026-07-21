import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Upload from "./pages/Upload";
import History from "./pages/History";
import MenuDetails from "./pages/MenuDetails";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/history" element={<History />} />
        <Route path="/menu/:id" element={<MenuDetails />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;