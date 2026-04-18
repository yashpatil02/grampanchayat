import { API_BASE } from '../../utils/config';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiEdit, FiTrash2, FiPlus, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const CATEGORIES = [
  { value: 'freedom_fighter', mr: 'स्वातंत्र्यसैनिक', en: 'Freedom Fighter' },
  { value: 'politician', mr: 'राजकारणी', en: 'Politician' },
  { value: 'social_worker', mr: 'समाजसेवक', en: 'Social Worker' },
  { value: 'sportsperson', mr: 'क्रीडापटू', en: 'Sportsperson' },
  { value: 'artist', mr: 'कलाकार', en: 'Artist' },
  { value: 'other', mr: 'इतर', en: 'Other' },
];

function PersonForm({ initial, onSave, onClose, t, lang }) {
  const [form, setForm] = useState(initial || { name: '', category: 'social_worker', description: '', isActive: true, order: 0 });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (photo) fd.append('photo', photo);
      if (initial?.id) await api.put(`/admin/distinguished/${initial.id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/admin/distinguished', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-lg shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">गौरवशाली व्यक्ती तपशील</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">नाव *</label>
            <input required className="input-field" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}/>
          </div>
          <div>
            <label className="label">श्रेणी *</label>
            <select required className="input-field" value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}>
              {CATEGORIES.map(c => <option key={c.value} value={c.value}>{lang === 'mr' ? c.mr : c.en}</option>)}
            </select>
          </div>
          <div>
            <label className="label">वर्णन</label>
            <textarea className="input-field" rows={3} value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))}/>
          </div>
          <div>
            <label className="label">फोटो</label>
            {initial?.photo && <img src={`${API_BASE}${API_BASE}/${initial.photo}`} className="w-16 h-16 object-cover rounded-full mb-2"/>}
            <input type="file" accept="image/*" className="input-field" onChange={e => setPhoto(e.target.files[0])}/>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">क्रम</label>
              <input type="number" className="input-field" value={form.order} onChange={e => setForm(f => ({...f, order: parseInt(e.target.value)||0}))}/>
            </div>
            <label className="flex items-center gap-2 cursor-pointer pt-6">
              <input type="checkbox" checked={form.isActive} onChange={e => setForm(f => ({...f, isActive: e.target.checked}))}/>
              <span className="text-sm text-gray-700">सक्रिय</span>
            </label>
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

export default function AdminDistinguishedPersons() {
  const { lang, t } = useLang();
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => { api.get('/admin/distinguished').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/distinguished/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  const catLabel = v => CATEGORIES.find(c => c.value === v)?.[lang === 'mr' ? 'mr' : 'en'] || v;

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">गौरवशाली व्यक्ती</h1>
          <p className="text-gray-500 text-sm mt-0.5">{items.length} व्यक्ती</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> नवीन व्यक्ती
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {loading ? <p className="col-span-4 p-8 text-center text-gray-400">{t.admin.loading}</p> : items.map(item => (
          <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex flex-col items-center text-center">
            {item.photo
              ? <img src={`${API_BASE}${API_BASE}/${item.photo}`} className="w-20 h-20 object-cover rounded-full mb-3 border-2 border-gray-100"/>
              : <div className="w-20 h-20 rounded-full bg-gray-100 mb-3 flex items-center justify-center text-gray-400 text-2xl font-bold">{item.name?.[0]}</div>
            }
            <p className="font-semibold text-gray-800 text-sm">{item.name}</p>
            <p className="text-xs text-gray-500 mt-0.5">{catLabel(item.category)}</p>
            <div className="flex gap-2 mt-3">
              <button onClick={() => { setEditItem(item); setShowForm(true); }} className="text-blue-600 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded"><FiEdit size={14}/></button>
              <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded"><FiTrash2 size={14}/></button>
            </div>
          </div>
        ))}
        {!loading && items.length === 0 && <p className="col-span-4 p-8 text-center text-gray-400">{t.admin.noData}</p>}
      </div>

      {showForm && <PersonForm initial={editItem} t={t} lang={lang} onSave={() => { setShowForm(false); load(); }} onClose={() => setShowForm(false)}/>}
    </div>
  );
}
