import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import SignInForm from "./components/form/SignInForm";
import SignUpForm from "./components/form/SignUpForm";
import Homepage from "./pages/HomePage";
import Navbar from "./components/partials/Navbar";
import Sidebar from "./components/partials/Sidebar";
import { useRestoreSession } from "./services/UserService";

export default function App() {
  useRestoreSession();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleToggleSidebar = () => setIsSidebarOpen(prev => !prev);


  return (
    <Router>
      <div>
        <Navbar onMenuClick={handleToggleSidebar} />
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

          {/* Contenu principal */}
          <main className="flex-1 pt-16">
            <Routes>
              <Route path="/" element={<Homepage />} />
              <Route path="/sign_in" element={<SignInForm />} />
              <Route path="/sign_up" element={<SignUpForm />} />
            </Routes>
          </main>
      </div>
    </Router>
  );
}
