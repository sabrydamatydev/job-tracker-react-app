import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import NewAppForm from "./pages/NewAppForm";
import EditApplication from "./pages/EditApplication";

function App() {
  return (
    <div className="w-full md:h-screen font-sans bg-bg text-text">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element= {<Dashboard />}  />
          <Route path="/applications" element={<Applications />} />
          <Route path="/applications/new" element={<NewAppForm />} />
          <Route
            path="/applications/:id/edit"
            element={<EditApplication />}
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
