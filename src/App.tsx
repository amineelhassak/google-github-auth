import { Routes, Route } from "react-router-dom";
import Login from "./components/login";
import Home from "./components/Home";

export default function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<div>404 - Not Found</div>} />
      </Routes>
  );
}
