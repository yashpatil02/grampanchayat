import { API_BASE } from '../../utils/config';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiEdit, FiTrash2, FiPlus, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

function OfficerForm({ initial, posts, onSave, onClose, t }) {
  const [form, setForm] = useState(initial || { name: '', mobile: '', telephone: '', department: '', post_id: '', isActive: true, order: 0 });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (photo) fd.append('photo', photo);
      if (initial?.id) await api.put(`/admin/officers/${initial.id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/admin/officers', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-lg shadow-2xl modal-box max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">अधिकारी तपशील</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">फोटो</label>
            {initial?.photo && <img src={`${API_BASE}${API_BASE}/${initial.photo}`} className="w-16 h-16 object-cover rounded-full mb-2"/>}
            <input type="file" accept="image/*" className="input-field" onChange={e => setPhoto(e.target.files[0])}/>
          </div>
          <div>
            <label className="label">पूर्ण नाव *</label>
            <input required className="input-field" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}/>
          </div>
          <div>
            <label className="label">पद</label>
            <select className="input-field" value={form.post_id} onChange={e => setForm(f => ({...f, post_id: e.target.value}))}>
              <option value="">-- पद निवडा --</option>
              {posts.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">विभाग</label>
            <input className="input-field" value={form.department} onChange={e => setForm(f => ({...f, department: e.target.value}))}/>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">मोबाईल *</label>
              <input required className="input-field" value={form.mobile} onChange={e => setForm(f => ({...f, mobile: e.target.value}))}/>
            </div>
            <div>
              <label className="label">दूरध्वनी</label>
              <input className="input-field" value={form.telephone} onChange={e => setForm(f => ({...f, telephone: e.target.value}))}/>
            </div>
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

export default function AdminOfficers() {
  const { t } = useLang();
  const [items, setItems] = useState([]);
  const [posts, setPosts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    Promise.all([api.get('/admin/officers'), api.get('/admin/posts')])
      .then(([r1, r2]) => { setItems(r1.data); setPosts(r2.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/officers/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  const postName = id => posts.find(p => p.id === id || p.id === parseInt(id))?.name || '-';

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">प्रशासकीय अधिकारी</h1>
          <p className="text-gray-500 text-sm mt-0.5">{items.length} अधिकारी</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> नवीन अधिकारी
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? <div className="p-8 text-center text-gray-400">{t.admin.loading}</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">फोटो</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">नाव</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">पद</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">विभाग</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">मोबाईल</th>
                  <th className="text-center px-5 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-5 py-3">
                      {item.photo
                        ? <img src={`${API_BASE}${API_BASE}/${item.photo}`} className="w-10 h-10 object-cover rounded-full"/>
                        : <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 font-bold">{item.name?.[0]}</div>
                      }
                    </td>
                    <td className="px-5 py-3 font-medium text-gray-800">{item.name}</td>
                    <td className="px-5 py-3 text-gray-600">{postName(item.post_id)}</td>
                    <td className="px-5 py-3 text-gray-600">{item.department || '-'}</td>
                    <td className="px-5 py-3">
                      {item.mobile && <a href={`tel:${item.mobile}`} className="text-blue-600 hover:underline">{item.mobile}</a>}
                    </td>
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

      {showForm && <OfficerForm initial={editItem} posts={posts} t={t} onSave={() => { setShowForm(false); load(); }} onClose={() => setShowForm(false)}/>}
    </div>
  );
}
