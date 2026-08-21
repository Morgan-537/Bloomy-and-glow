import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <Routes>
      {/* Add your routes here, e.g.: */}
      {/* <Route path="/login" element={<LoginPage />} /> */}
      <Route path="/" element={<div style={{ padding: 40 }}>Bloom &amp; Glow — under construction</div>} />
    </Routes>
  );
}