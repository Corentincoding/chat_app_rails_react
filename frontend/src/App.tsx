import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import SignInForm from "./components/form/SignInForm";
import SignUpForm from "./components/form/SignUpForm";
import Homepage from "./pages/HomePage";
import Navbar from "./components/partials/Navbar";
import Sidebar from "./components/partials/Sidebar";
import { useRestoreSession } from "./services/UserService";
import UserList from "./pages/UserList";
import { subscribeToUsersOnlineChannel } from "./services/UsersOnlineChannel";
import { useUserOnlineStore } from "./store/UsersOnlineStore";

export default function App() {
  useRestoreSession();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { updateUserStatus } = useUserOnlineStore();

  useEffect(() => {
    const channel = subscribeToUsersOnlineChannel((data) => {
      updateUserStatus(data);
    });

    return () => {
      channel?.unsubscribe();
    };
  }, [updateUserStatus]);

  const handleToggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  return (
    <Router>
      <div>
        <Navbar onMenuClick={handleToggleSidebar} />
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/sign_in" element={<SignInForm />} />
            <Route path="/sign_up" element={<SignUpForm />} />
            <Route path="/users" element={<UserList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
