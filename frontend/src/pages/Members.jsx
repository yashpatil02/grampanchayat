import { API_BASE } from '../utils/config';
import { useState, useEffect } from 'react';
import { useLang } from '../context/LanguageContext';
import api from '../utils/api';
import { FiPhone } from 'react-icons/fi';
import { FaUserTie } from 'react-icons/fa';

const CATEGORIES = ['all', 'sarpanch', 'upsarpanch', 'member', 'gramsevak', 'sachiv'];

export default function Members() {
  const { lang, t } = useLang();
  const [members, setMembers] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/members').then(r => setMembers(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? members : members.filter(m => m.category === filter);

  const catLabel = (cat) => {
    const map = { sarpanch: t.members.sarpanch, upsarpanch: t.members.upsarpanch, member: t.members.member, gramsevak: t.members.gramsevak, sachiv: t.members.sachiv, all: t.common.all };
    return map[cat] || cat;
  };

  const catColor = (cat) => {
    const map = { sarpanch: 'bg-orange-100 text-orange-700', upsarpanch: 'bg-blue-100 text-blue-700', member: 'bg-green-100 text-green-700', gramsevak: 'bg-purple-100 text-purple-700', sachiv: 'bg-gray-100 text-gray-700' };
    return map[cat] || 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-3xl md:text-4xl font-bold">{t.members.title}</h1>
          <p className="text-blue-200 mt-2 text-sm">{lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home'} › {t.members.title}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-orange-50 border border-gray-200'}`}>
              {catLabel(cat)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">{t.common.loading}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">{t.common.noData}</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filtered.map(m => (
              <div key={m.id} className="card p-5 text-center group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-4 border-orange-100 group-hover:border-orange-400 transition-colors shadow-md">
                  {m.photo
                    ? <img src={`${API_BASE}${m.photo}`} alt={m.name_en} className="w-full h-full object-cover"/>
                    : <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-2xl font-bold">
                        {(lang === 'mr' ? m.name_mr : m.name_en)[0]}
                      </div>
                  }
                </div>
                <span className={`badge text-xs mb-2 ${catColor(m.category)}`}>{catLabel(m.category)}</span>
                <h3 className="font-bold text-gray-800 text-sm mt-1">{lang === 'mr' ? m.name_mr : m.name_en}</h3>
                <p className="text-orange-600 text-xs font-semibold mt-1">{lang === 'mr' ? m.post_mr : m.post_en}</p>
                {m.ward_no && <p className="text-gray-500 text-xs mt-1">{t.members.ward} {m.ward_no}</p>}
                {m.phone && (
                  <a href={`tel:${m.phone}`} className="mt-2 text-gray-500 text-xs flex items-center justify-center gap-1 hover:text-orange-600 transition-colors">
                    <FiPhone size={11}/> {m.phone}
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
