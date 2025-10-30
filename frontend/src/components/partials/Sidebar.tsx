import { Link } from "react-router-dom";
import { useUserStore } from "../../store/UserStore";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user } = useUserStore() || {};

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 w-64 h-full bg-white dark:bg-gray-800 p-4 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button onClick={onClose} className="mb-4">
          ✖ Fermer
        </button>

        {/* Liens */}
        <div className="flex flex-col h-full justify-end space-y-2">
          <Link
            to="/security"
            onClick={onClose}
            className="block p-2 rounded hover:bg-blue-100"
          >
            Sécurité / RGPD
          </Link>
          <Link
            to="/about"
            onClick={onClose}
            className="block p-2 rounded hover:bg-blue-100"
          >
            À propos
          </Link>
          <Link
            to="/become_volunteer"
            onClick={onClose}
            className="block p-2 rounded hover:bg-blue-100"
          >
            Devenir bénévole
          </Link>
        </div>
      </aside>
    </>
  );
}
