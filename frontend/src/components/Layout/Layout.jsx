import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  FaHome, FaUsers, FaBook, FaChalkboardTeacher, 
  FaBuilding, FaCalendarAlt, FaCog, FaSignOutAlt,
  FaBars, FaTimes 
} from 'react-icons/fa';

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

const menuItems = [
  { path: '/', name: 'Bosh sahifa', icon: FaHome },
  { path: '/groups', name: 'Guruhlar', icon: FaUsers },
  { path: '/subjects', name: 'Fanlar', icon: FaBook },
  { path: '/teachers', name: 'O\'qituvchilar', icon: FaChalkboardTeacher },
  { path: '/classrooms', name: 'Auditoriyalar', icon: FaBuilding },
  { path: '/schedule', name: 'Jadval', icon: FaCalendarAlt },
  { path: '/schedule/generate', name: 'Jadval yaratish', icon: FaCog },
];
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-900 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b border-gray-800 flex items-center justify-between">
          {sidebarOpen && <span className="text-xl font-bold">📊 Jadval.uz</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-400 hover:text-white">
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
        
        <nav className="flex-1 py-4">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
            >
              <item.icon size={20} />
              {sidebarOpen && <span>{item.name}</span>}
            </Link>
          ))}
        </nav>
        
        <div className="p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-gray-300 hover:text-white w-full"
          >
            <FaSignOutAlt size={20} />
            {sidebarOpen && <span>Chiqish</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white shadow-sm px-6 py-4">
          <h1 className="text-xl font-semibold text-gray-800">Jadval.uz</h1>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
}