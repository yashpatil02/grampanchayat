import { API_BASE } from '../utils/config';
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import api from '../utils/api';
import { FiCalendar, FiDownload, FiSearch } from 'react-icons/fi';

const CATEGORIES = ['all', 'news', 'notice', 'circular', 'tender'];

export default function News() {
  const { lang, t } = useLang();
  const [searchParams] = useSearchParams();
  const [news, setNews] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState(searchParams.get('cat') || 'all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams({ page, limit: 9 });
    if (filter !== 'all') params.set('category', filter);
    setLoading(true);
    api.get(`/news?${params}`).then(r => { setNews(r.data.news); setTotal(r.data.total); }).catch(() => {}).finally(() => setLoading(false));
  }, [filter, page]);

  const catLabel = (cat) => {
    const map = { all: t.common.all, news: t.news.news, notice: t.news.notice, circular: t.news.circular, tender: t.news.tender };
    return map[cat] || cat;
  };

  const catColor = (cat) => {
    const map = { news: 'bg-blue-100 text-blue-700', notice: 'bg-red-100 text-red-700', circular: 'bg-green-100 text-green-700', tender: 'bg-yellow-100 text-yellow-700' };
    return map[cat] || 'bg-gray-100 text-gray-600';
  };

  const filtered = search ? news.filter(n => {
    const title = lang === 'mr' ? n.title_mr : n.title_en;
    return title.toLowerCase().includes(search.toLowerCase());
  }) : news;

  const totalPages = Math.ceil(total / 9);

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-red-900 to-red-700 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-3xl md:text-4xl font-bold">{t.news.title}</h1>
          <p className="text-red-200 mt-2 text-sm">{lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home'} › {t.news.title}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative max-w-sm">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
            <input type="text" placeholder={t.common.search} value={search} onChange={e => setSearch(e.target.value)}
              className="input-field pl-10"/>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => { setFilter(cat); setPage(1); }}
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
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(item => (
              <div key={item.id} className="card overflow-hidden group hover:-translate-y-1 transition-transform">
                {item.image && (
                  <div className="h-44 overflow-hidden bg-gray-100">
                    <img src={`${API_BASE}${item.image}`} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`badge text-xs ${catColor(item.category)}`}>{catLabel(item.category)}</span>
                    <span className="text-gray-400 text-xs flex items-center gap-1">
                      <FiCalendar size={11}/> {new Date(item.publishedAt).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN')}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
                    {lang === 'mr' ? item.title_mr : item.title_en}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-3">
                    {lang === 'mr' ? item.content_mr : item.content_en}
                  </p>
                  <div className="mt-4 flex justify-between items-center">
                    <Link to={`/news/${item.id}`} className="text-orange-600 hover:text-orange-700 text-sm font-semibold">
                      {t.common.readMore} →
                    </Link>
                    {item.document_url && (
                      <a href={`${API_BASE}${item.document_url}`} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm text-gray-500 hover:text-orange-600 transition-colors">
                        <FiDownload size={14}/> PDF
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
              className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-orange-50 text-sm">‹ Prev</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className={`px-4 py-2 rounded-lg text-sm ${p === page ? 'bg-orange-600 text-white' : 'border border-gray-300 hover:bg-orange-50'}`}>{p}</button>
            ))}
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
              className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-orange-50 text-sm">Next ›</button>
          </div>
        )}
      </div>
    </div>
  );
}
