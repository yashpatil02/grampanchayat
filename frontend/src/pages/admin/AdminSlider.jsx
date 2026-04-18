import { API_BASE } from '../../utils/config';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiPlus, FiTrash2, FiX, FiImage, FiVideo } from 'react-icons/fi';
import toast from 'react-hot-toast';

function SliderForm({ onSave, onClose, t }) {
  const [form, setForm] = useState({ title: '', type: 'image', order: 0, isActive: true });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!file) { toast.error('कृपया फाईल निवडा'); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append('file', file);
      await api.post('/admin/slider', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.added);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-md shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">स्लायडर जोडा</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">शीर्षक (पर्यायी)</label>
            <input className="input-field" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))}/>
          </div>
          <div>
            <label className="label">प्रकार</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" value="image" checked={form.type === 'image'} onChange={e => setForm(f => ({...f, type: e.target.value}))} className="w-4 h-4 text-orange-600"/>
                <FiImage className="text-blue-600"/> फोटो (Image)
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" value="video" checked={form.type === 'video'} onChange={e => setForm(f => ({...f, type: e.target.value}))} className="w-4 h-4 text-orange-600"/>
                <FiVideo className="text-purple-600"/> व्हिडिओ (Video)
              </label>
            </div>
          </div>
          <div>
            <label className="label">{form.type === 'image' ? 'फोटो *' : 'व्हिडिओ फाईल *'}</label>
            <input type="file" required
              accept={form.type === 'image' ? 'image/*' : 'video/*'}
              onChange={e => setFile(e.target.files[0])}
              className="text-sm text-gray-500 w-full"/>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">{t.admin.order}</label>
              <input type="number" className="input-field" value={form.order} onChange={e => setForm(f => ({...f, order: parseInt(e.target.value)}))}/>
            </div>
            <div className="flex items-end pb-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isActive} onChange={e => setForm(f => ({...f, isActive: e.target.checked}))} className="w-4 h-4"/>
                <span className="text-sm font-medium text-gray-700">{t.admin.active}</span>
              </label>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center disabled:opacity-60">
              {loading ? t.admin.uploading : 'अपलोड करा'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">{t.common.cancel}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminSlider() {
  const { t } = useLang();
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = () => { api.get('/admin/slider').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/slider/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">इमेज / व्हिडिओ स्लायडर</h1>
          <p className="text-gray-500 text-sm mt-0.5">{items.length} स्लाईड्स · मुख्यपृष्ठावर दिसतात</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> स्लायडर जोडा
        </button>
      </div>

      {loading
        ? <div className="text-center py-20 text-gray-400">{t.admin.loading}</div>
        : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {items.map(item => (
              <div key={item.id} className="relative group rounded-xl overflow-hidden bg-gray-100 shadow-sm border">
                {item.type === 'image'
                  ? <img src={`${API_BASE}${item.url}`} alt={item.title} className="w-full aspect-video object-cover"/>
                  : (
                    <div className="w-full aspect-video bg-gray-800 flex items-center justify-center">
                      <FiVideo size={32} className="text-white opacity-60"/>
                    </div>
                  )
                }
                <div className="p-2 flex items-center justify-between">
                  <div>
                    <span className={`badge text-xs ${item.type === 'image' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>{item.type}</span>
                    {item.title && <p className="text-xs text-gray-600 mt-0.5 truncate">{item.title}</p>}
                  </div>
                  <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-600 p-1 hover:bg-red-50 rounded">
                    <FiTrash2 size={14}/>
                  </button>
                </div>
              </div>
            ))}
            {items.length === 0 && <p className="col-span-4 text-center py-20 text-gray-400">{t.admin.noData}</p>}
          </div>
        )
      }

      {showForm && <SliderForm t={t} onSave={() => { setShowForm(false); load(); }} onClose={() => setShowForm(false)}/>}
    </div>
  );
}
