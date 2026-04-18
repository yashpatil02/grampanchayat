import { API_BASE } from '../utils/config';
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import api from '../utils/api';
import { FiCalendar, FiArrowLeft, FiDownload } from 'react-icons/fi';

export default function NewsDetail() {
  const { id } = useParams();
  const { lang, t } = useLang();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/news/${id}`).then(r => setItem(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-20 text-gray-400">{t.common.loading}</div>;
  if (!item) return <div className="text-center py-20 text-gray-400">{t.common.noData}</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-red-900 to-red-700 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link to="/news" className="text-red-200 hover:text-white flex items-center gap-2 mb-4 text-sm">
            <FiArrowLeft/> {t.common.back}
          </Link>
          <h1 className="text-white text-2xl md:text-3xl font-bold">{lang === 'mr' ? item.title_mr : item.title_en}</h1>
          <p className="text-red-200 mt-2 text-sm flex items-center gap-1">
            <FiCalendar size={13}/> {new Date(item.publishedAt).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="card p-8">
          {item.image && (
            <img src={`${API_BASE}${item.image}`} alt="" className="w-full h-64 object-cover rounded-xl mb-8"/>
          )}
          <div className="prose max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap text-base">
            {lang === 'mr' ? item.content_mr : item.content_en}
          </div>
          {item.document_url && (
            <div className="mt-8 pt-6 border-t">
              <a href={`${API_BASE}${item.document_url}`} target="_blank" rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2">
                <FiDownload/> {t.common.download} PDF
              </a>
            </div>
          )}
        </div>
        <div className="mt-6">
          <Link to="/news" className="btn-secondary inline-flex items-center gap-2">
            <FiArrowLeft/> {t.common.back}
          </Link>
        </div>
      </div>
    </div>
  );
}
