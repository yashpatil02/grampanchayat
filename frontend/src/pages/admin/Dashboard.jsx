import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiUsers, FiFileText, FiImage, FiFolder, FiMessageSquare, FiBell, FiGrid, FiArrowRight } from 'react-icons/fi';

function StatCard({ icon, label, value, to, borderColor, bgColor }) {
  return (
    <Link to={to} className={`bg-white rounded-xl shadow-sm border border-gray-200 p-3 md:p-5 flex items-center gap-3 hover:shadow-md transition-all group border-l-4 ${borderColor}`}>
      <div className={`${bgColor} p-2 md:p-3 rounded-xl group-hover:scale-110 transition-transform shrink-0`}>
        <span className="text-lg md:text-2xl text-white">{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-gray-500 text-xs font-medium truncate">{label}</p>
        <p className="text-xl md:text-2xl font-bold text-gray-800 mt-0.5">{value ?? '—'}</p>
      </div>
      <FiArrowRight className="text-gray-300 group-hover:text-gray-500 transition-colors shrink-0" size={16}/>
    </Link>
  );
}

export default function Dashboard() {
  const { lang, t } = useLang();
  const [stats, setStats] = useState({});
  const [recentNews, setRecentNews] = useState([]);
  const [recentComplaints, setRecentComplaints] = useState([]);

  useEffect(() => {
    api.get('/admin/dashboard/stats').then(r => setStats(r.data)).catch(() => {});
    api.get('/admin/news').then(r => setRecentNews(r.data.slice(0, 5))).catch(() => {});
    api.get('/admin/complaints').then(r => setRecentComplaints(r.data.slice(0, 5))).catch(() => {});
  }, []);

  const cards = [
    { icon: <FiUsers/>,        label: t.admin.totalMembers,       value: stats.members,          to: '/admin/members',      borderColor: 'border-orange-500', bgColor: 'bg-orange-500' },
    { icon: <FiFileText/>,     label: t.admin.totalNews,          value: stats.news,             to: '/admin/news',         borderColor: 'border-blue-500',   bgColor: 'bg-blue-500' },
    { icon: <FiGrid/>,         label: t.admin.totalSchemes,       value: stats.schemes,          to: '/admin/schemes',      borderColor: 'border-green-500',  bgColor: 'bg-green-600' },
    { icon: <FiImage/>,        label: t.admin.totalPhotos,        value: stats.gallery,          to: '/admin/gallery',      borderColor: 'border-purple-500', bgColor: 'bg-purple-500' },
    { icon: <FiFolder/>,       label: t.admin.totalDocuments,     value: stats.documents,        to: '/admin/documents',    borderColor: 'border-yellow-500', bgColor: 'bg-yellow-500' },
    { icon: <FiMessageSquare/>,label: t.admin.pendingComplaints,  value: stats.pendingComplaints,to: '/admin/complaints',   borderColor: 'border-red-500',    bgColor: 'bg-red-500' },
    { icon: <FiBell/>,         label: t.admin.activeAnnouncements,value: stats.announcements,    to: '/admin/announcements',borderColor: 'border-teal-500',   bgColor: 'bg-teal-500' },
  ];

  const statusColor = s => ({ pending: 'bg-yellow-100 text-yellow-700', in_progress: 'bg-blue-100 text-blue-700', resolved: 'bg-green-100 text-green-700' }[s] || 'bg-gray-100 text-gray-600');
  const statusLabel = s => ({ pending: t.admin.pending, in_progress: t.admin.inProgress, resolved: t.admin.resolved }[s] || s);
  const catColor = c => ({ news: 'bg-blue-100 text-blue-700', notice: 'bg-red-100 text-red-700', circular: 'bg-green-100 text-green-700', tender: 'bg-yellow-100 text-yellow-700' }[c] || 'bg-gray-100 text-gray-600');

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg md:text-2xl font-bold text-gray-800">{t.admin.dashboard}</h1>
        <p className="text-gray-500 text-sm mt-1">
          {lang === 'mr' ? 'ग्रामपंचायत प्रशासक पॅनेलमध्ये स्वागत आहे' : 'Welcome to Grampanchayat Admin Panel'}
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        {cards.map(c => <StatCard key={c.label} {...c}/>)}
      </div>

      {/* Recent items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent News */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-gray-800">{t.admin.recentNews}</h2>
            <Link to="/admin/news" className="text-sm text-orange-600 hover:text-orange-700 font-medium">
              {t.admin.viewAll} →
            </Link>
          </div>
          <div className="space-y-3">
            {recentNews.length === 0
              ? <p className="text-gray-400 text-sm">{t.admin.noNews}</p>
              : recentNews.map(n => (
                <div key={n.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                  <span className={`badge text-xs shrink-0 mt-0.5 ${catColor(n.category)}`}>{n.category}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {lang === 'mr' ? n.title_mr : n.title_en}
                    </p>
                    <p className="text-xs text-gray-400">{new Date(n.publishedAt).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN')}</p>
                  </div>
                </div>
              ))
            }
          </div>
        </div>

        {/* Recent Complaints */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-gray-800">{t.admin.recentComplaints}</h2>
            <Link to="/admin/complaints" className="text-sm text-orange-600 hover:text-orange-700 font-medium">
              {t.admin.viewAll} →
            </Link>
          </div>
          <div className="space-y-3">
            {recentComplaints.length === 0
              ? <p className="text-gray-400 text-sm">{t.admin.noComplaints}</p>
              : recentComplaints.map(c => (
                <div key={c.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                  <span className={`badge text-xs shrink-0 mt-0.5 ${statusColor(c.status)}`}>{statusLabel(c.status)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{c.subject}</p>
                    <p className="text-xs text-gray-400">{c.name} · {new Date(c.createdAt).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN')}</p>
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
}
