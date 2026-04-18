import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiEdit, FiTrash2, FiPlus, FiX, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';

const EMPTY = { gat_name: '', gan1: '', gan2: '' };

export default function AdminDivisions() {
  const { t } = useLang();
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = () => { api.get('/admin/divisions').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const openAdd = () => { setForm(EMPTY); setEditId(null); setShowForm(true); };
  const openEdit = item => { setForm({ gat_name: item.gat_name, gan1: item.gan1 || '', gan2: item.gan2 || '' }); setEditId(item.id); setShowForm(true); };

  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) await api.put(`/admin/divisions/${editId}`, form);
      else await api.post('/admin/divisions', form);
      toast.success(t.admin.saved);
      setShowForm(false);
      load();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setSaving(false); }
  };

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/divisions/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">प्रशासकीय विभागणी</h1>
          <p className="text-gray-500 text-sm mt-0.5">गट व गण - {items.length} नोंदी</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> नवीन गट
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-5 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-700">{editId ? 'गट संपादित करा' : 'नवीन गट जोडा'}</h3>
            <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600"><FiX size={18}/></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="label">ग्रामपंचायत गट नाव *</label>
              <input required className="input-field" value={form.gat_name} onChange={e => setForm(f => ({...f, gat_name: e.target.value}))} placeholder="गट नाव"/>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">पंचायत समिती गण १</label>
                <input className="input-field" value={form.gan1} onChange={e => setForm(f => ({...f, gan1: e.target.value}))} placeholder="गण १"/>
              </div>
              <div>
                <label className="label">पंचायत समिती गण २</label>
                <input className="input-field" value={form.gan2} onChange={e => setForm(f => ({...f, gan2: e.target.value}))} placeholder="गण २"/>
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 disabled:opacity-60">
                <FiCheck size={15}/> {saving ? t.admin.saving : t.common.save}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">{t.common.cancel}</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? <div className="p-8 text-center text-gray-400">{t.admin.loading}</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">ग्रामपंचायत गट नाव</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">पंचायत समिती गण १</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">पंचायत समिती गण २</th>
                  <th className="text-center px-5 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-5 py-3 font-medium text-gray-800">{item.gat_name}</td>
                    <td className="px-5 py-3 text-gray-600">{item.gan1 || '-'}</td>
                    <td className="px-5 py-3 text-gray-600">{item.gan2 || '-'}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={() => openEdit(item)} className="text-blue-600 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded"><FiEdit size={15}/></button>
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
    </div>
  );
}
