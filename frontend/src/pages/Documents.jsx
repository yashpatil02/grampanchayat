import { useState, useEffect } from 'react';
import { useLang } from '../context/LanguageContext';
import api from '../utils/api';
import { FiDownload, FiFileText, FiSearch } from 'react-icons/fi';

const CATEGORIES = ['all', 'budget', 'minutes', 'rti', 'tender', 'certificate', 'other'];

export default function Documents() {
  const { lang, t } = useLang();
  const [docs, setDocs] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/documents').then(r => setDocs(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const catLabel = (cat) => {
    const map = {
      all: t.common.all, budget: t.documents.budget, minutes: t.documents.minutes,
      rti: 'RTI', tender: t.documents.tender, certificate: t.documents.certificate, other: t.documents.other
    };
    return map[cat] || cat;
  };

  const catColor = (cat) => {
    const map = {
      budget: 'text-orange-600', minutes: 'text-blue-600', rti: 'text-purple-600',
      tender: 'text-green-600', certificate: 'text-red-600', other: 'text-gray-600'
    };
    return map[cat] || 'text-gray-600';
  };

  const filtered = docs.filter(d => {
    const matchCat = filter === 'all' || d.category === filter;
    const title = lang === 'mr' ? d.title_mr : d.title_en;
    const matchSearch = !search || title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  // Group by year
  const byYear = filtered.reduce((acc, d) => {
    const year = d.year || new Date(d.createdAt).getFullYear().toString();
    if (!acc[year]) acc[year] = [];
    acc[year].push(d);
    return acc;
  }, {});

  const sortedYears = Object.keys(byYear).sort((a, b) => b - a);

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-gray-900 to-gray-700 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-3xl md:text-4xl font-bold">{t.documents.title}</h1>
          <p className="text-gray-300 mt-2 text-sm">{lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home'} › {t.documents.title}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative max-w-sm">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
            <input type="text" placeholder={t.common.search} value={search} onChange={e => setSearch(e.target.value)}
              className="input-field pl-10"/>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-orange-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-orange-50'}`}>
                {catLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">{t.common.loading}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">{t.common.noData}</div>
        ) : sortedYears.map(year => (
          <div key={year} className="mb-10">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-orange-500 rounded inline-block"/>
              {t.documents.year}: {year}
            </h2>
            <div className="card overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left px-6 py-3 font-semibold text-gray-600">{t.common.name}</th>
                    <th className="text-left px-6 py-3 font-semibold text-gray-600 hidden md:table-cell">{t.common.category}</th>
                    <th className="text-left px-6 py-3 font-semibold text-gray-600 hidden md:table-cell">{t.common.date}</th>
                    <th className="text-center px-6 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {byYear[year].map((doc, i) => (
                    <tr key={doc.id} className={`border-b last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-orange-50 transition-colors`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <FiFileText className={catColor(doc.category)} size={18}/>
                          <span className="font-medium text-gray-800">{lang === 'mr' ? doc.title_mr : doc.title_en}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className="badge bg-gray-100 text-gray-600 text-xs">{catLabel(doc.category)}</span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 hidden md:table-cell">
                        {new Date(doc.createdAt).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN')}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <a href={`http://localhost:5000${doc.file_url}`} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 font-medium text-sm">
                          <FiDownload size={14}/> {t.common.download}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
