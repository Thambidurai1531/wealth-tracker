import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="bg-gray-800 text-white w-64 min-h-screen p-5 hidden md:block">
      <h2 className="text-xl font-bold mb-6">Wealth Tracker</h2>

      <ul className="space-y-4">
        <li>
          <Link to="/dashboard" className="hover:text-blue-400">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/profile" className="hover:text-blue-400">
            Profile
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
