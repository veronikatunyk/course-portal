import "./App.css";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import About from "./pages/About";
import Login from "./pages/Login";
import MainLayout from "./layouts/MainLayout";


import { Routes, Route } from "react-router-dom";


function App() {
  return (
    <Routes>
      {/* Navbar pages */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/about" element={<About />} />
      </Route>

      {/* No Navbar pages */}
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;