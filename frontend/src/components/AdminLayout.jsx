import { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import {
  FiHome, FiUsers, FiFileText, FiImage, FiFolder, FiMessageSquare,
  FiBell, FiGrid, FiSettings, FiLogOut, FiMenu, FiX, FiChevronRight, FiGlobe,
  FiStar, FiMonitor, FiAward, FiCreditCard, FiList, FiTool, FiCalendar,
  FiPhone, FiBook, FiMap, FiUserCheck
} from 'react-icons/fi';
import { FaBuilding } from 'react-icons/fa';

export default function AdminLayout({ children }) {
  const { admin, logout } = useAuth();
  const { lang, toggleLang, t } = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

  // Close mobile sidebar on route change
  useEffect(() => { setSidebarOpen(false); }, [location]);

  // Lock body scroll when mobile sidebar open
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  const navItems = [
    { to: '/admin',               icon: <FiHome/>,        label: t.admin.dashboard,                            end: true },
    { to: '/admin/slider',        icon: <FiMonitor/>,     label: lang === 'mr' ? 'स्लायडर' : 'Slider' },
    { to: '/admin/suvichar',      icon: <FiStar/>,        label: lang === 'mr' ? 'सुविचार' : 'Suvichar' },
    { to: '/admin/members',       icon: <FiUsers/>,       label: t.admin.manageMembers },
    { to: '/admin/leadership',    icon: <FiAward/>,       label: lang === 'mr' ? 'नेतृत्व' : 'Leadership' },
    { to: '/admin/news',          icon: <FiFileText/>,    label: t.admin.manageNews },
    { to: '/admin/schemes',       icon: <FiGrid/>,        label: t.admin.manageSchemes },
    { to: '/admin/gallery',       icon: <FiImage/>,       label: t.admin.manageGallery },
    { to: '/admin/documents',     icon: <FiFolder/>,      label: t.admin.manageDocuments },
    { to: '/admin/announcements', icon: <FiBell/>,        label: t.admin.manageAnnouncements },
    { to: '/admin/complaints',    icon: <FiMessageSquare/>, label: t.admin.complaints },
    { to: '/admin/posts',         icon: <FiList/>,        label: lang === 'mr' ? 'पद नोंदणी' : 'Posts' },
    { to: '/admin/upi',           icon: <FiCreditCard/>,  label: lang === 'mr' ? 'यूपीआय' : 'UPI' },
    { to: '/admin/works',         icon: <FiTool/>,        label: lang === 'mr' ? 'विकास कामे' : 'Works' },
    { to: '/admin/events',        icon: <FiCalendar/>,    label: lang === 'mr' ? 'कार्यक्रम' : 'Events' },
    { to: '/admin/awards',        icon: <FiAward/>,       label: lang === 'mr' ? 'पुरस्कार' : 'Awards' },
    { to: '/admin/distinguished', icon: <FiStar/>,        label: lang === 'mr' ? 'गौरव व्यक्ती' : 'Distinguished' },
    { to: '/admin/emergency-contacts', icon: <FiPhone/>,  label: lang === 'mr' ? 'आपत्काळ' : 'Emergency' },
    { to: '/admin/schools',       icon: <FiBook/>,        label: lang === 'mr' ? 'शाळा' : 'Schools' },
    { to: '/admin/divisions',     icon: <FiMap/>,         label: lang === 'mr' ? 'विभागणी' : 'Divisions' },
    { to: '/admin/officers',      icon: <FiUserCheck/>,   label: lang === 'mr' ? 'अधिकारी' : 'Officers' },
    { to: '/admin/settings',      icon: <FiSettings/>,    label: t.admin.settings },
  ];

  const SidebarContent = ({ collapsed }) => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 border-b border-gray-700 flex items-center gap-3 min-h-[56px] shrink-0">
        <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center shrink-0">
          <FaBuilding size={14}/>
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="font-bold text-sm leading-tight text-white truncate">{t.admin.adminPanel}</p>
            <p className="text-gray-400 text-xs">{lang === 'mr' ? 'ग्रामपंचायत' : 'Grampanchayat'}</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 text-sm transition-colors ${isActive
                ? 'bg-orange-600 text-white'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              } ${collapsed ? 'justify-center' : ''}`
            }>
            <span className="text-base shrink-0">{item.icon}</span>
            {!collapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-gray-700 p-3 space-y-2 shrink-0">
        <button onClick={toggleLang}
          className={`flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors w-full ${collapsed ? 'justify-center' : ''}`}>
          <FiGlobe size={14}/>
          {!collapsed && <span className="text-xs">{lang === 'mr' ? 'English' : 'मराठी'}</span>}
        </button>

        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-orange-600 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
              {admin?.name?.[0] || 'A'}
            </div>
            <div className="text-xs overflow-hidden">
              <p className="font-semibold text-white truncate">{admin?.name}</p>
              <p className="text-gray-400 truncate text-xs">{admin?.email}</p>
            </div>
          </div>
        )}

        <button onClick={handleLogout}
          className={`flex items-center gap-2 text-gray-400 hover:text-red-400 text-sm transition-colors ${collapsed ? 'justify-center w-full' : 'w-full'}`}>
          <FiLogOut size={14}/>
          {!collapsed && <span className="text-xs">{t.admin.logout}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Mobile overlay backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={() => setSidebarOpen(false)}/>
      )}

      {/* Mobile sidebar (drawer) */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-gray-900 text-white z-50 flex flex-col
        transition-transform duration-300 ease-in-out
        md:hidden
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between p-3 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-orange-600 rounded-lg flex items-center justify-center">
              <FaBuilding size={12}/>
            </div>
            <span className="text-white font-bold text-sm">{lang === 'mr' ? 'Admin Panel' : 'Admin Panel'}</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-white p-1">
            <FiX size={18}/>
          </button>
        </div>
        <div className="flex-1 overflow-hidden">
          <SidebarContent collapsed={false}/>
        </div>
      </aside>

      {/* Desktop sidebar */}
      <aside className={`
        hidden md:flex flex-col
        ${desktopCollapsed ? 'w-14' : 'w-60'}
        bg-gray-900 text-white transition-all duration-300 shrink-0
      `}>
        <SidebarContent collapsed={desktopCollapsed}/>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b px-3 md:px-4 py-2.5 flex items-center justify-between shrink-0 shadow-sm">
          <div className="flex items-center gap-2 md:gap-4">
            {/* Mobile hamburger */}
            <button onClick={() => setSidebarOpen(true)} className="md:hidden text-gray-500 hover:text-gray-700 p-1">
              <FiMenu size={22}/>
            </button>
            {/* Desktop collapse toggle */}
            <button onClick={() => setDesktopCollapsed(!desktopCollapsed)} className="hidden md:block text-gray-500 hover:text-gray-700 p-1">
              <FiMenu size={20}/>
            </button>
            <Link to="/" target="_blank"
              className="text-xs md:text-sm text-orange-600 hover:text-orange-700 flex items-center gap-1 font-medium">
              {t.admin.viewWebsite} <FiChevronRight size={12}/>
            </Link>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <button onClick={toggleLang}
              className="flex items-center gap-1 bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 px-2 py-1 rounded-lg text-xs font-semibold transition-colors">
              <FiGlobe size={12}/>
              <span className="hidden sm:inline">{lang === 'mr' ? 'English' : 'मराठी'}</span>
              <span className="sm:hidden">{lang === 'mr' ? 'EN' : 'मर'}</span>
            </button>

            <div className="hidden sm:block text-xs md:text-sm text-gray-500">
              <span className="font-semibold text-gray-800">{admin?.name}</span>
            </div>

            {/* Mobile logout */}
            <button onClick={handleLogout} className="md:hidden text-gray-400 hover:text-red-500 p-1">
              <FiLogOut size={18}/>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-3 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
