import { API_BASE } from '../../utils/config';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiEdit, FiTrash2, FiPlus, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const MGMT_TYPES = ['जिल्हा परिषद', 'नगरपालिका', 'खाजगी अनुदानित', 'विना अनुदानित', 'केंद्रीय विद्यालय', 'इतर'];
const MEDIUMS = ['मराठी', 'हिंदी', 'इंग्रजी', 'उर्दू', 'इतर'];

function SchoolForm({ initial, onSave, onClose, t }) {
  const init = initial || { name: '', address: '', principal_name: '', boys: '', girls: '', teachers: '', established: '', phone: '', email: '', management_type: '', medium: '' };
  const [form, setForm] = useState(init);
  const [principalPhoto, setPrincipalPhoto] = useState(null);
  const [schoolPhoto, setSchoolPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => v !== null && v !== undefined && fd.append(k, v));
      if (principalPhoto) fd.append('principal_photo', principalPhoto);
      if (schoolPhoto) fd.append('school_photo', schoolPhoto);
      if (initial?.id) await api.put(`/admin/schools/${initial.id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/admin/schools', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  const f = (key, label, props = {}) => (
    <div>
      <label className="label">{label}</label>
      <input className="input-field" value={form[key] || ''} onChange={e => setForm(p => ({...p, [key]: e.target.value}))} {...props}/>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-2xl shadow-2xl modal-box max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">शाळेची माहिती</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {f('name', 'शाळेचे नाव *', { required: true })}
          {f('address', 'पत्ता')}
          <div className="grid grid-cols-2 gap-4">
            {f('management_type', 'व्यवस्थापन प्रकार')}
            {f('medium', 'माध्यम')}
          </div>
          <div className="grid grid-cols-3 gap-4">
            {f('boys', 'मुले', { type: 'number', placeholder: '0' })}
            {f('girls', 'मुली', { type: 'number', placeholder: '0' })}
            {f('teachers', 'शिक्षक', { type: 'number', placeholder: '0' })}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {f('established', 'स्थापना वर्ष', { placeholder: '1980' })}
            {f('phone', 'दूरध्वनी')}
          </div>
          {f('email', 'ईमेल', { type: 'email' })}
          <hr className="border-gray-100"/>
          {f('principal_name', 'मुख्याध्यापकाचे नाव')}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">मुख्याध्यापकाचा फोटो</label>
              {initial?.principal_photo && <img src={`${API_BASE}${API_BASE}/${initial.principal_photo}`} className="w-16 h-16 object-cover rounded-full mb-2"/>}
              <input type="file" accept="image/*" className="input-field" onChange={e => setPrincipalPhoto(e.target.files[0])}/>
            </div>
            <div>
              <label className="label">शाळेचा फोटो</label>
              {initial?.school_photo && <img src={`${API_BASE}${API_BASE}/${initial.school_photo}`} className="w-24 h-16 object-cover rounded mb-2"/>}
              <input type="file" accept="image/*" className="input-field" onChange={e => setSchoolPhoto(e.target.files[0])}/>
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

export default function AdminSchools() {
  const { t } = useLang();
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => { api.get('/admin/schools').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/schools/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">गावातील शाळा</h1>
          <p className="text-gray-500 text-sm mt-0.5">{items.length} शाळा</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> नवीन शाळा
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {loading ? <p className="col-span-2 p-8 text-center text-gray-400">{t.admin.loading}</p> : items.map(item => (
          <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {item.school_photo && <img src={`${API_BASE}${API_BASE}/${item.school_photo}`} className="w-full h-32 object-cover"/>}
            <div className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-gray-800">{item.name}</p>
                  {item.address && <p className="text-xs text-gray-500 mt-0.5">{item.address}</p>}
                  <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-500">
                    {item.management_type && <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded">{item.management_type}</span>}
                    {item.medium && <span className="bg-green-50 text-green-700 px-2 py-0.5 rounded">{item.medium} माध्यम</span>}
                  </div>
                  <div className="flex gap-4 mt-2 text-xs text-gray-500">
                    {item.boys != null && <span>मुले: {item.boys}</span>}
                    {item.girls != null && <span>मुली: {item.girls}</span>}
                    {item.teachers != null && <span>शिक्षक: {item.teachers}</span>}
                  </div>
                  {item.principal_name && <p className="text-xs text-gray-500 mt-1">मुख्याध्यापक: {item.principal_name}</p>}
                </div>
                {item.principal_photo && <img src={`${API_BASE}${API_BASE}/${item.principal_photo}`} className="w-12 h-12 object-cover rounded-full border-2 border-gray-100 ml-2"/>}
              </div>
              <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                <button onClick={() => { setEditItem(item); setShowForm(true); }} className="text-blue-600 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded"><FiEdit size={15}/></button>
                <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded"><FiTrash2 size={15}/></button>
              </div>
            </div>
          </div>
        ))}
        {!loading && items.length === 0 && <p className="col-span-2 p-8 text-center text-gray-400">{t.admin.noData}</p>}
      </div>

      {showForm && <SchoolForm initial={editItem} t={t} onSave={() => { setShowForm(false); load(); }} onClose={() => setShowForm(false)}/>}
    </div>
  );
}
