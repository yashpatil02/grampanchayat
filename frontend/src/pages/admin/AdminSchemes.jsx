import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiPlus, FiEdit, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

function SchemeForm({ initial, onSave, onClose, t, lang }) {
  const [form, setForm] = useState(initial || { title_mr: '', title_en: '', description_mr: '', description_en: '', category: 'central', beneficiary: '', amount: '', isActive: true });
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (image) fd.append('image', image);
      if (file) fd.append('file', file);
      if (initial?.id) await api.put(`/admin/schemes/${initial.id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/admin/schemes', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  const catLabel = c => ({ central: lang === 'mr' ? 'केंद्र सरकारी' : 'Central', state: lang === 'mr' ? 'राज्य शासन' : 'State', local: lang === 'mr' ? 'स्थानिक' : 'Local' }[c] || c);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">{initial ? t.admin.editScheme : t.admin.addScheme}</h2>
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
            <textarea required rows={4} className="input-field resize-none" value={form.description_mr} onChange={e => setForm(f => ({...f, description_mr: e.target.value}))}/>
          </div>
          <div>
            <label className="label">{t.admin.contentEn}</label>
            <textarea required rows={4} className="input-field resize-none" value={form.description_en} onChange={e => setForm(f => ({...f, description_en: e.target.value}))}/>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="label">{t.common.category}</label>
              <select className="input-field" value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}>
                {['central','state','local'].map(c => <option key={c} value={c}>{catLabel(c)}</option>)}
              </select>
            </div>
            <div>
              <label className="label">{t.admin.beneficiary}</label>
              <input className="input-field" value={form.beneficiary} onChange={e => setForm(f => ({...f, beneficiary: e.target.value}))}/>
            </div>
            <div>
              <label className="label">{t.admin.amount}</label>
              <input className="input-field" value={form.amount} onChange={e => setForm(f => ({...f, amount: e.target.value}))}/>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">{t.admin.image}</label>
              <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} className="text-sm text-gray-500"/>
            </div>
            <div>
              <label className="label">{t.admin.document}</label>
              <input type="file" accept=".pdf" onChange={e => setFile(e.target.files[0])} className="text-sm text-gray-500"/>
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

export default function AdminSchemes() {
  const { lang, t } = useLang();
  const [schemes, setSchemes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => { setLoading(true); api.get('/admin/schemes').then(r => setSchemes(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const catColor = c => ({ central: 'bg-orange-100 text-orange-700', state: 'bg-green-100 text-green-700', local: 'bg-blue-100 text-blue-700' }[c] || 'bg-gray-100 text-gray-600');

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/schemes/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">{t.admin.manageSchemes}</h1>
          <p className="text-gray-500 text-sm mt-0.5">{schemes.length} {lang === 'mr' ? 'योजना' : 'schemes'}</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> {t.admin.addScheme}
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
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{t.common.category}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{t.admin.amount}</th>
                    <th className="text-center px-5 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {schemes.map(s => (
                    <tr key={s.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3">
                        <p className="font-medium text-gray-800">{lang === 'mr' ? s.title_mr : s.title_en}</p>
                        <p className="text-gray-400 text-xs">{lang === 'mr' ? s.title_en : s.title_mr}</p>
                      </td>
                      <td className="px-5 py-3"><span className={`badge text-xs ${catColor(s.category)}`}>{s.category}</span></td>
                      <td className="px-5 py-3 text-gray-600">{s.amount || '-'}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => { setEditItem(s); setShowForm(true); }} className="text-blue-600 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded"><FiEdit size={15}/></button>
                          <button onClick={() => handleDelete(s.id)} className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded"><FiTrash2 size={15}/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {schemes.length === 0 && <p className="p-8 text-center text-gray-400">{t.admin.noData}</p>}
            </div>
          )
        }
      </div>

      {showForm && (
        <SchemeForm initial={editItem} t={t} lang={lang}
          onSave={() => { setShowForm(false); load(); }}
          onClose={() => setShowForm(false)}/>
      )}
    </div>
  );
}
