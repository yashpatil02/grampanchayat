import { API_BASE } from '../../utils/config';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiPlus, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

function GalleryForm({ onSave, onClose, t, lang }) {
  const [form, setForm] = useState({ title_mr: '', title_en: '', category: 'general' });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const catLabel = c => ({ general: lang === 'mr' ? 'सामान्य' : 'General', event: lang === 'mr' ? 'कार्यक्रम' : 'Event', development: lang === 'mr' ? 'विकासकामे' : 'Development', ceremony: lang === 'mr' ? 'समारंभ' : 'Ceremony' }[c] || c);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!image) { toast.error(t.admin.selectImage); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append('image', image);
      await api.post('/admin/gallery', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.added);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-md shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">{t.admin.addPhoto}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">{t.admin.titleMr}</label>
            <input required className="input-field" value={form.title_mr} onChange={e => setForm(f => ({...f, title_mr: e.target.value}))}/>
          </div>
          <div>
            <label className="label">{t.admin.titleEn}</label>
            <input required className="input-field" value={form.title_en} onChange={e => setForm(f => ({...f, title_en: e.target.value}))}/>
          </div>
          <div>
            <label className="label">{t.common.category}</label>
            <select className="input-field" value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}>
              {['general','event','development','ceremony'].map(c => <option key={c} value={c}>{catLabel(c)}</option>)}
            </select>
          </div>
          <div>
            <label className="label">{t.admin.image} *</label>
            <input type="file" required accept="image/*" onChange={e => setImage(e.target.files[0])} className="text-sm text-gray-500 w-full"/>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center disabled:opacity-60">
              {loading ? t.admin.uploading : t.admin.addPhoto}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">{t.common.cancel}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminGallery() {
  const { lang, t } = useLang();
  const [gallery, setGallery] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = () => { api.get('/admin/gallery').then(r => setGallery(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/gallery/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">{t.admin.manageGallery}</h1>
          <p className="text-gray-500 text-sm mt-0.5">{gallery.length} {lang === 'mr' ? 'छायाचित्रे' : 'photos'}</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> {t.admin.addPhoto}
        </button>
      </div>

      {loading
        ? <div className="text-center py-20 text-gray-400">{t.admin.loading}</div>
        : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {gallery.map(item => (
              <div key={item.id} className="relative group aspect-square rounded-xl overflow-hidden bg-gray-100 shadow-sm">
                <img src={`${API_BASE}${item.image}`} alt={item.title_en} className="w-full h-full object-cover"/>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <p className="text-white text-xs text-center px-2">{lang === 'mr' ? item.title_mr : item.title_en}</p>
                  <button onClick={() => handleDelete(item.id)} className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors">
                    <FiTrash2 size={14}/>
                  </button>
                </div>
              </div>
            ))}
            {gallery.length === 0 && <p className="col-span-5 text-center py-20 text-gray-400">{t.admin.noData}</p>}
          </div>
        )
      }

      {showForm && <GalleryForm t={t} lang={lang} onSave={() => { setShowForm(false); load(); }} onClose={() => setShowForm(false)}/>}
    </div>
  );
}
