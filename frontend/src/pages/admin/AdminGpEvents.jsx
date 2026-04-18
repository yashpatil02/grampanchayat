import { API_BASE } from '../../utils/config';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiEdit, FiTrash2, FiPlus, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

function EventForm({ initial, onSave, onClose, t }) {
  const [form, setForm] = useState(initial || { name: '', description: '', event_date: '', isActive: true });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (image) fd.append('image', image);
      if (initial?.id) await api.put(`/admin/events/${initial.id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/admin/events', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-lg shadow-2xl modal-box max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">कार्यक्रम तपशील</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">कार्यक्रमाचे नाव *</label>
            <input required className="input-field" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}/>
          </div>
          <div>
            <label className="label">दिनांक</label>
            <input type="date" className="input-field" value={form.event_date ? form.event_date.substring(0,10) : ''} onChange={e => setForm(f => ({...f, event_date: e.target.value}))}/>
          </div>
          <div>
            <label className="label">वर्णन</label>
            <textarea className="input-field" rows={3} value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))}/>
          </div>
          <div>
            <label className="label">फोटो</label>
            {initial?.image && <img src={`${API_BASE}${API_BASE}/${initial.image}`} className="w-24 h-16 object-cover rounded mb-2"/>}
            <input type="file" accept="image/*" className="input-field" onChange={e => setImage(e.target.files[0])}/>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isActive} onChange={e => setForm(f => ({...f, isActive: e.target.checked}))}/>
            <span className="text-sm text-gray-700">सक्रिय</span>
          </label>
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

export default function AdminGpEvents() {
  const { t } = useLang();
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => { api.get('/admin/events').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/events/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">ग्रामपंचायतीचे कार्यक्रम</h1>
          <p className="text-gray-500 text-sm mt-0.5">{items.length} कार्यक्रम</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> नवीन कार्यक्रम
        </button>
      </div>

      {loading ? <div className="p-8 text-center text-gray-400">{t.admin.loading}</div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {item.image && <img src={`${API_BASE}${API_BASE}/${item.image}`} className="w-full h-36 object-cover"/>}
              <div className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{item.name}</p>
                    {item.event_date && <p className="text-xs text-gray-400 mt-0.5">{new Date(item.event_date).toLocaleDateString('mr-IN')}</p>}
                    {item.description && <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>}
                  </div>
                  <span className={`ml-2 mt-0.5 text-xs px-2 py-0.5 rounded-full ${item.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {item.isActive ? 'सक्रिय' : 'बंद'}
                  </span>
                </div>
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                  <button onClick={() => { setEditItem(item); setShowForm(true); }} className="text-blue-600 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded"><FiEdit size={15}/></button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded"><FiTrash2 size={15}/></button>
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="col-span-3 p-8 text-center text-gray-400">{t.admin.noData}</p>}
        </div>
      )}

      {showForm && <EventForm initial={editItem} t={t} onSave={() => { setShowForm(false); load(); }} onClose={() => setShowForm(false)}/>}
    </div>
  );
}
