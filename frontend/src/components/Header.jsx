import { API_BASE } from '../../utils/config';
import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import api from '../utils/api';
import { FiMenu, FiX, FiPhone, FiMail, FiChevronDown, FiChevronRight, FiGlobe, FiHome, FiUsers, FiGrid, FiImage, FiFolder, FiInfo, FiMapPin } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaYoutube } from 'react-icons/fa';

/* ── Desktop dropdown item ─────────────────────────── */
function DropdownItem({ item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  if (item.children) {
    const isChildActive = item.children.some(c =>
      location.pathname + location.search === c.to || location.pathname === c.to.split('?')[0]
    );
    return (
      <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
        <button
          onClick={() => setOpen(!open)}
          className={`nav-link flex items-center gap-1 py-2.5 border-b-2 border-transparent hover:border-orange-400 whitespace-nowrap ${isChildActive ? 'border-orange-400 text-orange-300 bg-blue-800' : ''}`}>
          {item.label}
          <FiChevronDown size={12} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}/>
        </button>
        {open && (
          <div className="absolute top-full left-0 bg-white rounded-b-xl shadow-2xl border-t-2 border-orange-500 min-w-52 z-50 overflow-hidden">
            {item.children.map(child => (
              <NavLink key={child.to} to={child.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-3 text-sm border-b border-gray-100 last:border-0 transition-colors ${isActive ? 'bg-orange-50 text-orange-700 font-semibold' : 'text-gray-700 hover:bg-orange-50 hover:text-orange-700'}`
                }
                onClick={() => setOpen(false)}>
                <span className="text-orange-500">{child.icon}</span>
                {child.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <NavLink to={item.to} end={item.end}
      className={({ isActive }) =>
        `nav-link border-b-2 border-transparent hover:border-orange-400 py-2.5 whitespace-nowrap ${isActive ? 'border-orange-400 text-orange-300 bg-blue-800' : ''}`
      }>
      {item.label}
    </NavLink>
  );
}

/* ── Main Header ───────────────────────────────────── */
export default function Header() {
  const { lang, toggleLang, t } = useLang();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openSection, setOpenSection] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [info, setInfo] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const location = useLocation();

  useEffect(() => {
    api.get('/info').then(r => setInfo(r.data)).catch(() => {});
    api.get('/announcements').then(r => setAnnouncements(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => { setDrawerOpen(false); setOpenSection(null); }, [location]);

  // Lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  const navItems = [
    { to: '/', icon: '🏠', label: lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home', end: true },
    { to: '/about', icon: 'ℹ️', label: lang === 'mr' ? 'आमच्याबद्दल' : 'About Us' },
    { to: '/members', icon: '👥', label: lang === 'mr' ? 'सदस्य' : 'Members' },
    {
      icon: '📋',
      label: lang === 'mr' ? 'योजना व कार्यक्रम' : 'Schemes & Programs',
      children: [
        { to: '/schemes?tab=govt',     label: lang === 'mr' ? 'शासकीय योजना' : 'Govt. Schemes',       icon: '📋' },
        { to: '/schemes?tab=programs', label: lang === 'mr' ? 'गावातील कार्यक्रम' : 'Village Programs', icon: '🎪' },
        { to: '/schemes?tab=gr',       label: lang === 'mr' ? 'शासन निर्णय (GR)' : 'Govt. Resolutions', icon: '📜' },
      ]
    },
    {
      icon: '📰',
      label: lang === 'mr' ? 'माहिती' : 'Information',
      children: [
        { to: '/news?cat=news',     label: lang === 'mr' ? 'बातम्या' : 'News',        icon: '📰' },
        { to: '/news?cat=notice',   label: lang === 'mr' ? 'सूचना' : 'Notices',       icon: '📢' },
        { to: '/news?cat=circular', label: lang === 'mr' ? 'परिपत्रक' : 'Circulars',  icon: '🔄' },
        { to: '/news?cat=tender',   label: lang === 'mr' ? 'निविदा' : 'Tenders',      icon: '📝' },
      ]
    },
    {
      icon: '🏘️',
      label: lang === 'mr' ? 'विकास व गाव' : 'Village',
      children: [
        { to: '/works',        label: lang === 'mr' ? 'विकास कामे' : 'Dev. Works',         icon: '🔨' },
        { to: '/events',       label: lang === 'mr' ? 'कार्यक्रम' : 'Events',              icon: '📅' },
        { to: '/awards',       label: lang === 'mr' ? 'पुरस्कार' : 'Awards',               icon: '🏆' },
        { to: '/distinguished',label: lang === 'mr' ? 'गौरवशाली व्यक्ती' : 'Distinguished', icon: '⭐' },
        { to: '/schools',      label: lang === 'mr' ? 'शाळा' : 'Schools',                  icon: '🏫' },
      ]
    },
    { to: '/gallery',   icon: '🖼️', label: lang === 'mr' ? 'गॅलरी' : 'Gallery' },
    { to: '/documents', icon: '📁', label: lang === 'mr' ? 'कागदपत्रे' : 'Documents' },
    { to: '/rti',       icon: '📃', label: 'RTI' },
    { to: '/contact',   icon: '📞', label: lang === 'mr' ? 'संपर्क' : 'Contact' },
  ];

  const gp_name = info ? (lang === 'mr' ? info.name_mr : info.name_en) : (lang === 'mr' ? 'ग्रामपंचायत' : 'Grampanchayat');

  return (
    <>
      <header className="w-full z-50 sticky top-0 shadow-lg">
        {/* Top bar */}
        <div className="bg-gray-900 text-white text-xs py-1.5 px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            {info?.phone && <span className="flex items-center gap-1"><FiPhone className="text-orange-400" size={11}/> {info.phone}</span>}
            {info?.email && <span className="hidden sm:flex items-center gap-1"><FiMail className="text-orange-400" size={11}/> {info.email}</span>}
          </div>
          <div className="flex items-center gap-2.5">
            <a href="#" className="hover:text-orange-400 transition-colors"><FaFacebook size={13}/></a>
            <a href="#" className="hover:text-orange-400 transition-colors"><FaTwitter size={13}/></a>
            <a href="#" className="hover:text-orange-400 transition-colors"><FaYoutube size={13}/></a>
            <div className="w-px h-4 bg-gray-600"/>
            <button onClick={toggleLang}
              className="bg-orange-600 hover:bg-orange-700 px-2 py-0.5 rounded text-white font-semibold text-xs transition-colors">
              {lang === 'mr' ? 'EN' : 'मर'}
            </button>
            <Link to="/admin/login" className="text-gray-400 hover:text-white text-xs transition-colors hidden sm:block">
              {lang === 'mr' ? 'प्रशासक' : 'Admin'}
            </Link>
          </div>
        </div>

        {/* Tricolor bar */}
        <div className="tricolor-bar"/>

        {/* Main header */}
        <div className="bg-gradient-to-r from-orange-700 via-orange-600 to-orange-500 py-2 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md shrink-0">
                {info?.logo
                  ? <img src={`${API_BASE}${info.logo}`} alt="Logo" className="w-9 h-9 rounded-full object-cover"/>
                  : <span className="text-orange-600 font-bold text-base">GP</span>
                }
              </div>
              <div>
                <h1 className="text-white font-bold text-lg leading-tight">{gp_name}</h1>
                {info && (
                  <p className="text-orange-100 text-xs">
                    {lang === 'mr'
                      ? `${info.taluka_mr} तालुका, ${info.district_mr} जिल्हा`
                      : `Taluka ${info.taluka_en}, Dist. ${info.district_en}`}
                  </p>
                )}
              </div>
            </Link>
            <div className="hidden lg:flex items-center gap-2 text-right">
              <div>
                <p className="text-orange-100 text-xs">{lang === 'mr' ? 'महाराष्ट्र शासन' : 'Govt. of Maharashtra'}</p>
                <p className="text-white font-semibold text-xs">{lang === 'mr' ? 'ग्रामपंचायत विभाग' : 'Grampanchayat Dept.'}</p>
              </div>
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
                alt="Ashok Stambh" className="w-8 h-auto"/>
            </div>
          </div>
        </div>

        {/* Announcement ticker */}
        {announcements.length > 0 && (
          <div className="ticker-wrap py-1 flex items-center">
            <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 whitespace-nowrap shrink-0 z-10">
              {lang === 'mr' ? '📢 घोषणा' : '📢 Notice'}
            </span>
            <div className="overflow-hidden flex-1 ml-2">
              <div className="ticker-text text-white text-sm py-0.5">
                {announcements.map((a, i) => (
                  <span key={a.id} className="mr-16">
                    {lang === 'mr' ? a.text_mr : a.text_en}
                    {i < announcements.length - 1 && <span className="mx-4 text-orange-400">|</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Desktop Navigation */}
        <nav className={`bg-blue-900 transition-all duration-300 ${scrolled ? 'shadow-xl' : ''}`}>
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
            {/* Desktop links */}
            <div className="hidden lg:flex items-center">
              {navItems.map((item, i) => <DropdownItem key={i} item={item}/>)}
            </div>

            {/* Mobile hamburger — only shows on < lg */}
            <button
              className="lg:hidden text-white p-3 ml-auto flex items-center gap-2"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu">
              <FiMenu size={24}/>
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Drawer ───────────────────────────── */}
      {/* Backdrop */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-[60] lg:hidden"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Sidebar drawer */}
      <aside className={`
        fixed top-0 left-0 h-full w-72 bg-blue-950 z-[70] flex flex-col
        transition-transform duration-300 ease-in-out lg:hidden
        ${drawerOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Drawer header */}
        <div className="bg-gradient-to-r from-orange-700 to-orange-500 px-4 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow shrink-0">
              {info?.logo
                ? <img src={`${API_BASE}${info.logo}`} alt="Logo" className="w-8 h-8 rounded-full object-cover"/>
                : <span className="text-orange-600 font-bold text-sm">GP</span>
              }
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">{gp_name}</p>
              {info && <p className="text-orange-100 text-xs">{lang === 'mr' ? `${info.taluka_mr} तालुका` : `Taluka ${info.taluka_en}`}</p>}
            </div>
          </div>
          <button onClick={() => setDrawerOpen(false)} className="text-white/80 hover:text-white p-1">
            <FiX size={22}/>
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-2">
          {navItems.map((item, i) => (
            item.children ? (
              <div key={i}>
                {/* Accordion trigger */}
                <button
                  onClick={() => setOpenSection(openSection === i ? null : i)}
                  className="w-full flex items-center justify-between px-4 py-3 text-blue-100 hover:bg-blue-800 hover:text-white transition-colors text-sm font-medium border-b border-blue-800/50">
                  <div className="flex items-center gap-3">
                    <span className="text-base w-5 text-center">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                  <FiChevronDown size={14} className={`transition-transform duration-200 text-blue-300 ${openSection === i ? 'rotate-180' : ''}`}/>
                </button>
                {/* Sub-items */}
                <div className={`overflow-hidden transition-all duration-200 ${openSection === i ? 'max-h-96' : 'max-h-0'}`}>
                  {item.children.map(child => (
                    <NavLink key={child.to} to={child.to}
                      className={({ isActive }) =>
                        `flex items-center gap-3 pl-12 pr-4 py-2.5 text-sm border-b border-blue-800/30 transition-colors ${isActive ? 'bg-orange-600 text-white' : 'text-blue-300 hover:bg-blue-800 hover:text-white'}`
                      }>
                      <span>{child.icon}</span>
                      <span>{child.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={i} to={item.to} end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 text-sm font-medium border-b border-blue-800/50 transition-colors ${isActive ? 'bg-orange-600 text-white' : 'text-blue-100 hover:bg-blue-800 hover:text-white'}`
                }>
                <span className="text-base w-5 text-center">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            )
          ))}
        </nav>

        {/* Drawer footer */}
        <div className="border-t border-blue-800 px-4 py-3 space-y-3 shrink-0">
          {/* Language toggle */}
          <button onClick={toggleLang}
            className="w-full flex items-center justify-center gap-2 bg-blue-800 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
            <FiGlobe size={15}/>
            {lang === 'mr' ? 'Switch to English' : 'मराठीत बदला'}
          </button>

          {/* Social & Admin */}
          <div className="flex items-center justify-between">
            <div className="flex gap-3 text-blue-300">
              <a href="#" className="hover:text-white transition-colors"><FaFacebook size={18}/></a>
              <a href="#" className="hover:text-white transition-colors"><FaTwitter size={18}/></a>
              <a href="#" className="hover:text-white transition-colors"><FaYoutube size={18}/></a>
            </div>
            <Link to="/admin/login" className="text-xs text-blue-400 hover:text-white transition-colors">
              {lang === 'mr' ? '🔐 प्रशासक' : '🔐 Admin'}
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
