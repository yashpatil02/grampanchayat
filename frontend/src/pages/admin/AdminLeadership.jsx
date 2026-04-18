import { API_BASE } from '../../utils/config';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiPlus, FiEdit, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

function LeadershipForm({ initial, onSave, onClose, t, posts }) {
  const [form, setForm] = useState(initial || { name: '', post: '', constituency: '', phone: '', level: 'district', order: 0, isActive: true });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (photo) fd.append('photo', photo);
      if (initial?.id) await api.put(`/admin/leadership/${initial.id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/admin/leadership', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-lg shadow-2xl modal-box max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">{initial ? 'पदाधिकारी संपादित करा' : 'नवीन पदाधिकारी जोडा'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">पदाचे नाव *</label>
            <select required className="input-field" value={form.post} onChange={e => setForm(f => ({...f, post: e.target.value}))}>
              <option value="">-- निवडा --</option>
              {posts.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
              <option value="इतर">इतर</option>
            </select>
          </div>
          <div>
            <label className="label">पूर्ण नाव *</label>
            <input required className="input-field" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}/>
          </div>
          <div>
            <label className="label">मतदार संघ</label>
            <input className="input-field" value={form.constituency} onChange={e => setForm(f => ({...f, constituency: e.target.value}))}/>
          </div>
          <div>
            <label className="label">{t.common.phone}</label>
            <input type="tel" className="input-field" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))}/>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">स्तर</label>
              <select className="input-field" value={form.level} onChange={e => setForm(f => ({...f, level: e.target.value}))}>
                <option value="state">राज्य स्तर</option>
                <option value="district">जिल्हा स्तर</option>
                <option value="taluka">तालुका स्तर</option>
              </select>
            </div>
            <div>
              <label className="label">{t.admin.order}</label>
              <input type="number" className="input-field" value={form.order} onChange={e => setForm(f => ({...f, order: parseInt(e.target.value)}))}/>
            </div>
          </div>
          <div>
            <label className="label">{t.admin.photo}</label>
            {initial?.photo && <img src={`${API_BASE}${initial.photo}`} alt="" className="w-16 h-16 rounded-full object-cover mb-2"/>}
            <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files[0])} className="text-sm text-gray-500 w-full"/>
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

export default function AdminLeadership() {
  const { t } = useLang();
  const [items, setItems] = useState([]);
  const [posts, setPosts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [levelFilter, setLevelFilter] = useState('all');

  const load = () => {
    Promise.all([
      api.get('/admin/leadership'),
      api.get('/admin/posts'),
    ]).then(([r1, r2]) => { setItems(r1.data); setPosts(r2.data); }).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/leadership/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  const filtered = levelFilter === 'all' ? items : items.filter(i => i.level === levelFilter);
  const levelLabel = l => ({ state: 'राज्य', district: 'जिल्हा', taluka: 'तालुका' }[l] || l);
  const levelColor = l => ({ state: 'bg-orange-100 text-orange-700', district: 'bg-blue-100 text-blue-700', taluka: 'bg-green-100 text-green-700' }[l] || 'bg-gray-100 text-gray-600');

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">राज्य व जिल्हा स्तरावरील प्रमुख पदाधिकारी</h1>
          <p className="text-gray-500 text-sm mt-0.5">{items.length} पदाधिकारी</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> नवीन पदाधिकारी जोडा
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        {['all', 'state', 'district', 'taluka'].map(l => (
          <button key={l} onClick={() => setLevelFilter(l)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${levelFilter === l ? 'bg-orange-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-orange-50'}`}>
            {l === 'all' ? 'सर्व' : levelLabel(l)}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading
          ? <div className="p-8 text-center text-gray-400">{t.admin.loading}</div>
          : (
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">नाव</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">पद</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">स्तर</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600 hidden md:table-cell">मतदार संघ</th>
                  <th className="text-center px-5 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(item => (
                  <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full overflow-hidden bg-blue-100 shrink-0">
                          {item.photo
                            ? <img src={`${API_BASE}${item.photo}`} alt="" className="w-full h-full object-cover"/>
                            : <div className="w-full h-full flex items-center justify-center text-blue-600 font-bold text-sm">{item.name[0]}</div>
                          }
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{item.name}</p>
                          {item.phone && <p className="text-gray-400 text-xs">{item.phone}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-gray-600">{item.post}</td>
                    <td className="px-5 py-3"><span className={`badge text-xs ${levelColor(item.level)}`}>{levelLabel(item.level)}</span></td>
                    <td className="px-5 py-3 text-gray-500 text-xs hidden md:table-cell">{item.constituency || '-'}</td>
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
          )
        }
        {!loading && filtered.length === 0 && <p className="p-8 text-center text-gray-400">{t.admin.noData}</p>}
      </div>

      {showForm && (
        <LeadershipForm initial={editItem} t={t} posts={posts}
          onSave={() => { setShowForm(false); load(); }}
          onClose={() => setShowForm(false)}/>
      )}
    </div>
  );
}
