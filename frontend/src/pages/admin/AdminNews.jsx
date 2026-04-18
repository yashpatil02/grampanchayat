import { API_BASE } from '../../utils/config';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiPlus, FiEdit, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const CATEGORIES = ['news', 'notice', 'circular', 'tender'];

function NewsForm({ initial, onSave, onClose, t, lang }) {
  const [form, setForm] = useState(initial || { title_mr: '', title_en: '', content_mr: '', content_en: '', category: 'news', isPublished: true });
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const catLabel = c => ({ news: lang === 'mr' ? 'बातमी' : 'News', notice: lang === 'mr' ? 'सूचना' : 'Notice', circular: lang === 'mr' ? 'परिपत्रक' : 'Circular', tender: lang === 'mr' ? 'निविदा' : 'Tender' }[c] || c);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (image) fd.append('image', image);
      if (file) fd.append('file', file);
      if (initial?.id) await api.put(`/admin/news/${initial.id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/admin/news', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">{initial ? t.admin.editNews : t.admin.addNews}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">{t.admin.titleMr}</label>
              <input required className="input-field" value={form.title_mr} onChange={e => setForm(f => ({...f, title_mr: e.target.value}))}/>
            </div>
            <div>
              <label className="label">{t.admin.titleEn}</label>
              <input required className="input-field" value={form.title_en} onChange={e => setForm(f => ({...f, title_en: e.target.value}))}/>
            </div>
          </div>
          <div>
            <label className="label">{t.admin.contentMr}</label>
            <textarea required rows={5} className="input-field resize-none" value={form.content_mr} onChange={e => setForm(f => ({...f, content_mr: e.target.value}))}/>
          </div>
          <div>
            <label className="label">{t.admin.contentEn}</label>
            <textarea required rows={5} className="input-field resize-none" value={form.content_en} onChange={e => setForm(f => ({...f, content_en: e.target.value}))}/>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">{t.common.category}</label>
              <select className="input-field" value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}>
                {CATEGORIES.map(c => <option key={c} value={c}>{catLabel(c)}</option>)}
              </select>
            </div>
            <div className="flex items-end pb-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isPublished} onChange={e => setForm(f => ({...f, isPublished: e.target.checked}))} className="w-4 h-4"/>
                <span className="text-sm font-medium text-gray-700">{t.admin.published}</span>
              </label>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">{t.admin.image}</label>
              {initial?.image && <img src={`${API_BASE}${initial.image}`} alt="" className="w-20 h-14 object-cover rounded mb-2"/>}
              <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} className="text-sm text-gray-500"/>
            </div>
            <div>
              <label className="label">{t.admin.document}</label>
              <input type="file" accept=".pdf,.doc,.docx" onChange={e => setFile(e.target.files[0])} className="text-sm text-gray-500"/>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center disabled:opacity-60">
              {loading ? t.admin.saving : t.common.save}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">{t.common.cancel}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminNews() {
  const { lang, t } = useLang();
  const [news, setNews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => { setLoading(true); api.get('/admin/news').then(r => setNews(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const catColor = c => ({ news: 'bg-blue-100 text-blue-700', notice: 'bg-red-100 text-red-700', circular: 'bg-green-100 text-green-700', tender: 'bg-yellow-100 text-yellow-700' }[c] || 'bg-gray-100 text-gray-600');

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/news/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">{t.admin.manageNews}</h1>
          <p className="text-gray-500 text-sm mt-0.5">{news.length} {lang === 'mr' ? 'नोंदी' : 'entries'}</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> {t.admin.addNews}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading
          ? <div className="p-8 text-center text-gray-400">{t.admin.loading}</div>
          : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{lang === 'mr' ? 'शीर्षक' : 'Title'}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600 hidden md:table-cell">{t.common.category}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600 hidden md:table-cell">{t.common.date}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{t.common.status}</th>
                    <th className="text-center px-5 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {news.map(n => (
                    <tr key={n.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3">
                        <p className="font-medium text-gray-800 line-clamp-1">{lang === 'mr' ? n.title_mr : n.title_en}</p>
                        <p className="text-gray-400 text-xs line-clamp-1">{lang === 'mr' ? n.title_en : n.title_mr}</p>
                      </td>
                      <td className="px-5 py-3 hidden md:table-cell"><span className={`badge text-xs ${catColor(n.category)}`}>{n.category}</span></td>
                      <td className="px-5 py-3 text-gray-500 text-xs hidden md:table-cell">{new Date(n.publishedAt).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN')}</td>
                      <td className="px-5 py-3">
                        <span className={`badge text-xs ${n.isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                          {n.isPublished ? t.admin.published : t.admin.draft}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => { setEditItem(n); setShowForm(true); }} className="text-blue-600 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded"><FiEdit size={15}/></button>
                          <button onClick={() => handleDelete(n.id)} className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded"><FiTrash2 size={15}/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {news.length === 0 && <p className="p-8 text-center text-gray-400">{t.admin.noData}</p>}
            </div>
          )
        }
      </div>

      {showForm && (
        <NewsForm initial={editItem} t={t} lang={lang}
          onSave={() => { setShowForm(false); load(); }}
          onClose={() => setShowForm(false)}/>
      )}
    </div>
  );
}
