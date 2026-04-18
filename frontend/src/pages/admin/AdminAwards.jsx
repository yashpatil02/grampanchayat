import { API_BASE } from '../../utils/config';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiEdit, FiTrash2, FiPlus, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

function AwardForm({ initial, onSave, onClose, t }) {
  const [form, setForm] = useState(initial || { name: '', description: '', year_from: '', year_to: '' });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (image) fd.append('image', image);
      if (initial?.id) await api.put(`/admin/awards/${initial.id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/admin/awards', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-lg shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">पुरस्कार तपशील</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">पुरस्काराचे नाव *</label>
            <input required className="input-field" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}/>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">वर्ष (पासून)</label>
              <input className="input-field" placeholder="2022" value={form.year_from} onChange={e => setForm(f => ({...f, year_from: e.target.value}))}/>
            </div>
            <div>
              <label className="label">वर्ष (पर्यंत)</label>
              <input className="input-field" placeholder="2023" value={form.year_to} onChange={e => setForm(f => ({...f, year_to: e.target.value}))}/>
            </div>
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

export default function AdminAwards() {
  const { t } = useLang();
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => { api.get('/admin/awards').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/awards/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">पुरस्कार व सन्मान</h1>
          <p className="text-gray-500 text-sm mt-0.5">{items.length} पुरस्कार</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> नवीन पुरस्कार
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? <div className="p-8 text-center text-gray-400">{t.admin.loading}</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">फोटो</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">पुरस्काराचे नाव</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">वर्ष</th>
                  <th className="text-center px-5 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-5 py-3">
                      {item.image ? <img src={`${API_BASE}${API_BASE}/${item.image}`} className="w-14 h-10 object-cover rounded"/> : <div className="w-14 h-10 bg-gray-100 rounded flex items-center justify-center text-gray-300 text-xs">--</div>}
                    </td>
                    <td className="px-5 py-3">
                      <p className="font-medium text-gray-800">{item.name}</p>
                      {item.description && <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{item.description}</p>}
                    </td>
                    <td className="px-5 py-3 text-gray-600">{item.year_from}{item.year_to && ` - ${item.year_to}`}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={() => { setEditItem(item); setShowForm(true); }} className="text-blue-600 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded"><FiEdit size={15}/></button>
                        <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded"><FiTrash2 size={15}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {items.length === 0 && <p className="p-8 text-center text-gray-400">{t.admin.noData}</p>}
          </div>
        )}
      </div>

      {showForm && <AwardForm initial={editItem} t={t} onSave={() => { setShowForm(false); load(); }} onClose={() => setShowForm(false)}/>}
    </div>
  );
}
