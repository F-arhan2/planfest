import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Events from "./pages/Events";
import About from "./pages/About";
import Pricing from "./pages/Pricing";
import Login from "./pages/Login";
import Createevent from "./pages/Createevent";
import Host from "./pages/host";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<Events />} />
      <Route path="/about" element={<About />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/host" element={<Host />} />
      <Route path="/Createevent" element={<Createevent />} />
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}