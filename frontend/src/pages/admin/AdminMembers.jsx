import { API_BASE } from '../../utils/config';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiPlus, FiEdit, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const CATEGORIES = ['sarpanch', 'upsarpanch', 'member', 'gramsevak', 'sachiv'];

function MemberForm({ initial, onSave, onClose, t, lang }) {
  const [form, setForm] = useState(initial || { name_mr: '', name_en: '', post_mr: '', post_en: '', category: 'member', ward_no: '', phone: '', order: 0, isActive: true });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (photo) fd.append('photo', photo);
      if (initial?.id) await api.put(`/admin/members/${initial.id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/admin/members', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  const catLabel = c => ({ sarpanch: 'सरपंच', upsarpanch: 'उपसरपंच', member: 'सदस्य', gramsevak: 'ग्रामसेवक', sachiv: 'सचिव' }[c] || c);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">{initial ? t.admin.editMember : t.admin.addMember}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">{t.admin.nameMr}</label>
              <input required className="input-field" value={form.name_mr} onChange={e => setForm(f => ({...f, name_mr: e.target.value}))}/>
            </div>
            <div>
              <label className="label">{t.admin.nameEn}</label>
              <input required className="input-field" value={form.name_en} onChange={e => setForm(f => ({...f, name_en: e.target.value}))}/>
            </div>
            <div>
              <label className="label">{t.admin.postMr}</label>
              <input required className="input-field" value={form.post_mr} onChange={e => setForm(f => ({...f, post_mr: e.target.value}))}/>
            </div>
            <div>
              <label className="label">{t.admin.postEn}</label>
              <input required className="input-field" value={form.post_en} onChange={e => setForm(f => ({...f, post_en: e.target.value}))}/>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="label">{t.common.category}</label>
              <select className="input-field" value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}>
                {CATEGORIES.map(c => <option key={c} value={c}>{catLabel(c)}</option>)}
              </select>
            </div>
            <div>
              <label className="label">{t.admin.wardNo}</label>
              <input type="number" className="input-field" value={form.ward_no} onChange={e => setForm(f => ({...f, ward_no: e.target.value}))}/>
            </div>
            <div>
              <label className="label">{t.admin.order}</label>
              <input type="number" className="input-field" value={form.order} onChange={e => setForm(f => ({...f, order: e.target.value}))}/>
            </div>
          </div>
          <div>
            <label className="label">{t.common.phone}</label>
            <input type="tel" className="input-field" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))}/>
          </div>
          <div>
            <label className="label">{t.admin.photo}</label>
            {initial?.photo && <img src={`${API_BASE}${initial.photo}`} alt="" className="w-16 h-16 rounded-full object-cover mb-2"/>}
            <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files[0])} className="block w-full text-sm text-gray-500"/>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="active" checked={form.isActive} onChange={e => setForm(f => ({...f, isActive: e.target.checked}))} className="w-4 h-4"/>
            <label htmlFor="active" className="text-sm font-medium text-gray-700">{t.admin.active}</label>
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

export default function AdminMembers() {
  const { lang, t } = useLang();
  const [members, setMembers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => { setLoading(true); api.get('/admin/members').then(r => setMembers(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const catColor = c => ({ sarpanch: 'bg-orange-100 text-orange-700', upsarpanch: 'bg-blue-100 text-blue-700', member: 'bg-green-100 text-green-700', gramsevak: 'bg-purple-100 text-purple-700', sachiv: 'bg-gray-100 text-gray-600' }[c] || 'bg-gray-100 text-gray-600');

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/members/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">{t.admin.manageMembers}</h1>
          <p className="text-gray-500 text-sm mt-0.5">{members.length} {lang === 'mr' ? 'सदस्य' : 'members'}</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> {t.admin.addMember}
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
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{t.common.name}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{lang === 'mr' ? 'पद' : 'Post'}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{t.common.category}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600 hidden md:table-cell">{t.common.phone}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{t.common.status}</th>
                    <th className="text-center px-5 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map(m => (
                    <tr key={m.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full overflow-hidden bg-orange-100 shrink-0">
                            {m.photo
                              ? <img src={`${API_BASE}${m.photo}`} alt="" className="w-full h-full object-cover"/>
                              : <div className="w-full h-full flex items-center justify-center text-orange-600 font-bold text-sm">{m.name_en[0]}</div>
                            }
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{lang === 'mr' ? m.name_mr : m.name_en}</p>
                            <p className="text-gray-400 text-xs">{lang === 'mr' ? m.name_en : m.name_mr}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-gray-600 text-sm">{lang === 'mr' ? m.post_mr : m.post_en}</td>
                      <td className="px-5 py-3"><span className={`badge text-xs ${catColor(m.category)}`}>{m.category}</span></td>
                      <td className="px-5 py-3 text-gray-500 hidden md:table-cell">{m.phone || '-'}</td>
                      <td className="px-5 py-3">
                        <span className={`badge text-xs ${m.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {m.isActive ? t.admin.active : t.admin.inactive}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => { setEditItem(m); setShowForm(true); }} className="text-blue-600 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded transition-colors"><FiEdit size={15}/></button>
                          <button onClick={() => handleDelete(m.id)} className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded transition-colors"><FiTrash2 size={15}/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {members.length === 0 && <p className="p-8 text-center text-gray-400">{t.admin.noData}</p>}
            </div>
          )
        }
      </div>

      {showForm && (
        <MemberForm initial={editItem} t={t} lang={lang}
          onSave={() => { setShowForm(false); load(); }}
          onClose={() => setShowForm(false)}/>
      )}
    </div>
  );
}
