import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiEdit, FiTrash2, FiPlus, FiX, FiSave } from 'react-icons/fi';
import toast from 'react-hot-toast';

const DEPARTMENTS = [
  { value: 'police', mr: 'पोलीस', en: 'Police' },
  { value: 'fire', mr: 'अग्निशमन', en: 'Fire Brigade' },
  { value: 'hospital', mr: 'रुग्णालय', en: 'Hospital' },
  { value: 'ambulance', mr: 'रुग्णवाहिका', en: 'Ambulance' },
  { value: 'electricity', mr: 'वीज विभाग', en: 'Electricity' },
  { value: 'water', mr: 'पाणी पुरवठा', en: 'Water Supply' },
  { value: 'grampanchayat', mr: 'ग्रामपंचायत', en: 'Grampanchayat' },
  { value: 'other', mr: 'इतर', en: 'Other' },
];

const EMPTY = { department: 'police', name: '', mobile: '', telephone: '', order: 0 };

function ContactForm({ initial, onSave, onClose, t, lang }) {
  const [form, setForm] = useState(initial || EMPTY);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      if (initial?.id) await api.put(`/admin/emergency-contacts/${initial.id}`, form);
      else await api.post('/admin/emergency-contacts', form);
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-lg shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">आपत्कालीन संपर्क</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">विभाग *</label>
            <select required className="input-field" value={form.department} onChange={e => setForm(f => ({...f, department: e.target.value}))}>
              {DEPARTMENTS.map(d => <option key={d.value} value={d.value}>{lang === 'mr' ? d.mr : d.en}</option>)}
            </select>
          </div>
          <div>
            <label className="label">नाव / पद</label>
            <input className="input-field" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}/>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">मोबाईल *</label>
              <input required className="input-field" placeholder="9999999999" value={form.mobile} onChange={e => setForm(f => ({...f, mobile: e.target.value}))}/>
            </div>
            <div>
              <label className="label">दूरध्वनी</label>
              <input className="input-field" value={form.telephone} onChange={e => setForm(f => ({...f, telephone: e.target.value}))}/>
            </div>
          </div>
          <div>
            <label className="label">क्रम</label>
            <input type="number" className="input-field" value={form.order} onChange={e => setForm(f => ({...f, order: parseInt(e.target.value)||0}))}/>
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

export default function AdminEmergencyContacts() {
  const { lang, t } = useLang();
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => { api.get('/admin/emergency-contacts').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/emergency-contacts/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  const deptLabel = v => DEPARTMENTS.find(d => d.value === v)?.[lang === 'mr' ? 'mr' : 'en'] || v;

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">आपत्कालीन संपर्क</h1>
          <p className="text-gray-500 text-sm mt-0.5">{items.length} संपर्क</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> नवीन संपर्क
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? <div className="p-8 text-center text-gray-400">{t.admin.loading}</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">विभाग</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">नाव / पद</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">मोबाईल</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">दूरध्वनी</th>
                  <th className="text-center px-5 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-5 py-3 font-medium text-gray-800">{deptLabel(item.department)}</td>
                    <td className="px-5 py-3 text-gray-600">{item.name || '-'}</td>
                    <td className="px-5 py-3">
                      {item.mobile && <a href={`tel:${item.mobile}`} className="text-blue-600 hover:underline">{item.mobile}</a>}
                    </td>
                    <td className="px-5 py-3 text-gray-600">{item.telephone || '-'}</td>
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

      {showForm && <ContactForm initial={editItem} t={t} lang={lang} onSave={() => { setShowForm(false); load(); }} onClose={() => setShowForm(false)}/>}
    </div>
  );
}
