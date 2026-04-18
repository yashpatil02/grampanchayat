import { API_BASE } from '../utils/config';
import { useState, useEffect } from 'react';
import { useLang } from '../context/LanguageContext';
import api from '../utils/api';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const CATEGORIES = ['all', 'general', 'event', 'development', 'ceremony'];

export default function Gallery() {
  const { lang, t } = useLang();
  const [gallery, setGallery] = useState([]);
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/gallery').then(r => setGallery(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? gallery : gallery.filter(g => g.category === filter);

  const catLabel = (cat) => {
    const map = { all: t.common.all, general: t.gallery.general, event: t.gallery.event, development: t.gallery.development, ceremony: t.gallery.ceremony };
    return map[cat] || cat;
  };

  const prev = () => setLightbox(i => (i - 1 + filtered.length) % filtered.length);
  const next = () => setLightbox(i => (i + 1) % filtered.length);

  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') setLightbox(null); if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [filtered.length]);

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-purple-900 to-purple-700 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-3xl md:text-4xl font-bold">{t.gallery.title}</h1>
          <p className="text-purple-200 mt-2 text-sm">{lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home'} › {t.gallery.title}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-orange-50'}`}>
              {catLabel(cat)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">{t.common.loading}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">{t.common.noData}</div>
        ) : (
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {filtered.map((item, idx) => (
              <div key={item.id} className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl shadow-md"
                onClick={() => setLightbox(idx)}>
                <img src={`${API_BASE}${item.image}`} alt={item.title_en}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-end">
                  <div className="p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-sm font-semibold">{lang === 'mr' ? item.title_mr : item.title_en}</p>
                    {item.event_date && <p className="text-gray-300 text-xs">{new Date(item.event_date).toLocaleDateString()}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300 z-10" onClick={() => setLightbox(null)}><FiX size={32}/></button>
          <button className="absolute left-4 text-white hover:text-gray-300 z-10" onClick={e => { e.stopPropagation(); prev(); }}><FiChevronLeft size={48}/></button>
          <button className="absolute right-4 text-white hover:text-gray-300 z-10" onClick={e => { e.stopPropagation(); next(); }}><FiChevronRight size={48}/></button>
          <img src={`${API_BASE}${filtered[lightbox]?.image}`} alt=""
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
            onClick={e => e.stopPropagation()}/>
          <div className="absolute bottom-4 text-white text-center">
            <p className="font-semibold">{lang === 'mr' ? filtered[lightbox]?.title_mr : filtered[lightbox]?.title_en}</p>
            <p className="text-gray-400 text-sm">{lightbox + 1} / {filtered.length}</p>
          </div>
        </div>
      )}
    </div>
  );
}
