import { useState } from "react";
import { Link } from "react-router-dom";
import { FaHome, FaUser, FaCircle  } from "react-icons/fa";
import { CiMenuBurger } from "react-icons/ci";
import { useUserStore } from "../../store/UserStore";
import { useUserOnlineStore } from "../../store/UsersOnlineStore";
import { useNavigate } from "react-router-dom";

type NavbarProps = {
  onMenuClick: () => void;
};

export default function Navbar({ onMenuClick }: NavbarProps) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, logout } = useUserStore();
  const { users } = useUserOnlineStore();
  const currentUserOnline = users.find(u => u.id === user?.id)?.online;
  const navigate = useNavigate();


  const handleLogout = () => {
    logout();
    navigate("/");
  };


  return (
    <nav className="custom-navbar fixed top-0 left-0 w-full text-white flex items-center justify-between px-4 py-3 z-50 shadow-md bg-blue-600">
      {/* Partie gauche */}
      <div className="flex items-center space-x-4">
        <button onClick={onMenuClick} className="hover:opacity-80">
          <CiMenuBurger size={28} />
        </button>
        <Link to="/" className="hover:opacity-80">
          <FaHome size={26} />
        </Link>
      </div>

      {/* Partie droite */}
      <div className="relative">
        <button
          onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
          className="hover:opacity-80"
        >
          <FaUser size={28} />
          <FaCircle
            size={10}
            className={`absolute bottom-0 right-0 ${
              currentUserOnline ? "text-green-500" : "text-gray-400"
            }`}
          />
        </button>

        {isUserMenuOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-md p-2">
            {!user ? (
              <>
                <Link
                  to="/sign_in"
                  className="block px-3 py-2 rounded hover:bg-gray-100"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  Connexion
                </Link>
                <Link
                  to="/sign_up"
                  className="block px-3 py-2 rounded hover:bg-gray-100"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  Créer un compte
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={`/profile/${user.id}`}
                  className="block px-3 py-2 rounded hover:bg-gray-100"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  Profil
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsUserMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded hover:bg-gray-100"
                >
                  Déconnexion
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
