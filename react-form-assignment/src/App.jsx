import { Routes, Route } from "react-router-dom";
import RegistrationForm from "./RegistrationForm.jsx";
import Summary from "./Summary.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RegistrationForm />} />
      <Route path="/summary" element={<Summary />} />
    </Routes>
  );
}
