import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiPlus, FiEdit, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

function AnnouncementForm({ initial, onSave, onClose, t }) {
  const [form, setForm] = useState(initial || { text_mr: '', text_en: '', isActive: true, order: 0 });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      if (initial?.id) await api.put(`/admin/announcements/${initial.id}`, form);
      else await api.post('/admin/announcements', form);
      toast.success(t.admin.saved);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-lg shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">{initial ? t.admin.editAnnouncement : t.admin.addAnnouncement}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">{t.admin.textMr}</label>
            <textarea required rows={3} className="input-field resize-none" value={form.text_mr} onChange={e => setForm(f => ({...f, text_mr: e.target.value}))}/>
          </div>
          <div>
            <label className="label">{t.admin.textEn}</label>
            <textarea required rows={3} className="input-field resize-none" value={form.text_en} onChange={e => setForm(f => ({...f, text_en: e.target.value}))}/>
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
              {loading ? t.admin.saving : t.common.save}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">{t.common.cancel}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminAnnouncements() {
  const { lang, t } = useLang();
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => { api.get('/admin/announcements').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/announcements/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">{t.admin.manageAnnouncements}</h1>
          <p className="text-gray-500 text-sm mt-0.5">{items.length} {lang === 'mr' ? 'घोषणा' : 'announcements'}</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> {t.admin.addAnnouncement}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <p className="text-sm text-gray-500 mb-4">{t.admin.announcementInfo}</p>
        {loading
          ? <div className="text-center py-10 text-gray-400">{t.admin.loading}</div>
          : (
            <div className="space-y-3">
              {items.map(item => (
                <div key={item.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border">
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 text-sm mb-1">{lang === 'mr' ? item.text_mr : item.text_en}</p>
                    <p className="text-gray-500 text-xs">{lang === 'mr' ? item.text_en : item.text_mr}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`badge text-xs ${item.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {item.isActive ? t.admin.active : t.admin.inactive}
                      </span>
                      <span className="text-gray-400 text-xs">{t.admin.order}: {item.order}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setEditItem(item); setShowForm(true); }} className="text-blue-600 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded"><FiEdit size={15}/></button>
                    <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded"><FiTrash2 size={15}/></button>
                  </div>
                </div>
              ))}
              {items.length === 0 && <p className="text-center py-8 text-gray-400">{t.admin.noData}</p>}
            </div>
          )
        }
      </div>

      {showForm && (
        <AnnouncementForm initial={editItem} t={t}
          onSave={() => { setShowForm(false); load(); }}
          onClose={() => setShowForm(false)}/>
      )}
    </div>
  );
}
