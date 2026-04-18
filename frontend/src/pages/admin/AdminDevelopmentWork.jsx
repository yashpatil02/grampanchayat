import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiEdit, FiTrash2, FiSave, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = [
  { value: 'ongoing', mr: 'चालू', en: 'Ongoing' },
  { value: 'completed', mr: 'पूर्ण', en: 'Completed' },
  { value: 'pending', mr: 'प्रलंबित', en: 'Pending' },
];

function WorkForm({ initial, onSave, onClose, t, lang }) {
  const [form, setForm] = useState(initial || { scheme_name: '', work_name: '', approved_fund: '', spent_fund: '', status: 'ongoing', year: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      if (initial?.id) await api.put(`/admin/works/${initial.id}`, form);
      else await api.post('/admin/works', form);
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-xl shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">कामाचा तपशील</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">योजनेचे नाव *</label>
            <input required className="input-field" placeholder="उदा. १५ वा वित्त आयोग" value={form.scheme_name} onChange={e => setForm(f => ({...f, scheme_name: e.target.value}))}/>
          </div>
          <div>
            <label className="label">कामाचे नाव *</label>
            <input required className="input-field" placeholder="उदा. गावातील मुख्य रस्ता काँक्रीटीकरण" value={form.work_name} onChange={e => setForm(f => ({...f, work_name: e.target.value}))}/>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="label">मंजूर निधी (₹) *</label>
              <input required className="input-field" placeholder="500000" value={form.approved_fund} onChange={e => setForm(f => ({...f, approved_fund: e.target.value}))}/>
            </div>
            <div>
              <label className="label">खर्च निधी (₹) *</label>
              <input required className="input-field" placeholder="450000" value={form.spent_fund} onChange={e => setForm(f => ({...f, spent_fund: e.target.value}))}/>
            </div>
            <div>
              <label className="label">स्थिती *</label>
              <select required className="input-field" value={form.status} onChange={e => setForm(f => ({...f, status: e.target.value}))}>
                {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{lang === 'mr' ? s.mr : s.en}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">वर्ष</label>
            <input className="input-field" placeholder="2024-25" value={form.year} onChange={e => setForm(f => ({...f, year: e.target.value}))}/>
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

export default function AdminDevelopmentWork() {
  const { lang, t } = useLang();
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => { api.get('/admin/works').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/works/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  const statusColor = s => ({ ongoing: 'bg-blue-100 text-blue-700', completed: 'bg-green-100 text-green-700', pending: 'bg-yellow-100 text-yellow-700' }[s] || 'bg-gray-100 text-gray-600');
  const statusLabel = s => STATUS_OPTIONS.find(o => o.value === s)?.[lang === 'mr' ? 'mr' : 'en'] || s;

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">ग्रामपंचायत विकास कामे</h1>
          <p className="text-gray-500 text-sm mt-0.5">{items.length} कामे</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiSave size={16}/> नवीन काम जोडा
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? <div className="p-8 text-center text-gray-400">{t.admin.loading}</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">योजना / कामाचे नाव</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">मंजूर निधी</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">खर्च निधी</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">स्थिती</th>
                  <th className="text-center px-5 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-5 py-3">
                      <p className="font-medium text-gray-800">{item.work_name}</p>
                      <p className="text-gray-500 text-xs">{item.scheme_name} {item.year && `· ${item.year}`}</p>
                    </td>
                    <td className="px-5 py-3 text-gray-700">₹ {item.approved_fund || '-'}</td>
                    <td className="px-5 py-3 text-gray-700">₹ {item.spent_fund || '-'}</td>
                    <td className="px-5 py-3"><span className={`badge text-xs ${statusColor(item.status)}`}>{statusLabel(item.status)}</span></td>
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

      {showForm && <WorkForm initial={editItem} t={t} lang={lang} onSave={() => { setShowForm(false); load(); }} onClose={() => setShowForm(false)}/>}
    </div>
  );
}
