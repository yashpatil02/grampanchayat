import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const STATUS_COLORS = { pending: 'bg-yellow-100 text-yellow-700', in_progress: 'bg-blue-100 text-blue-700', resolved: 'bg-green-100 text-green-700' };

function ComplaintModal({ item, onClose, onUpdate, t, lang }) {
  const [status, setStatus] = useState(item.status);
  const [response, setResponse] = useState(item.response || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      await api.put(`/admin/complaints/${item.id}`, { status, response });
      toast.success(t.admin.updated);
      onUpdate();
      onClose();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  const statusLabel = s => ({ pending: t.admin.pending, in_progress: t.admin.inProgress, resolved: t.admin.resolved }[s] || s);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-lg shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">{t.admin.complaintDetails}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <div className="space-y-3 mb-5 text-sm bg-gray-50 p-4 rounded-xl">
          <div className="flex gap-2"><span className="font-semibold text-gray-600 w-20">{t.common.name}:</span><span>{item.name}</span></div>
          <div className="flex gap-2"><span className="font-semibold text-gray-600 w-20">{t.common.phone}:</span><span>{item.phone}</span></div>
          {item.email && <div className="flex gap-2"><span className="font-semibold text-gray-600 w-20">{t.common.email}:</span><span>{item.email}</span></div>}
          <div className="flex gap-2"><span className="font-semibold text-gray-600 w-20">{lang === 'mr' ? 'विषय' : 'Subject'}:</span><span className="font-semibold">{item.subject}</span></div>
          <div><span className="font-semibold text-gray-600">{lang === 'mr' ? 'संदेश' : 'Message'}:</span><p className="mt-1 text-gray-700">{item.message}</p></div>
          <div className="flex gap-2"><span className="font-semibold text-gray-600 w-20">{t.common.date}:</span><span>{new Date(item.createdAt).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN')}</span></div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="label">{t.common.status}</label>
            <select className="input-field" value={status} onChange={e => setStatus(e.target.value)}>
              <option value="pending">{t.admin.pending}</option>
              <option value="in_progress">{t.admin.inProgress}</option>
              <option value="resolved">{t.admin.resolved}</option>
            </select>
          </div>
          <div>
            <label className="label">{t.admin.response}</label>
            <textarea rows={4} className="input-field resize-none" value={response} onChange={e => setResponse(e.target.value)} placeholder={t.admin.responsePlaceholder}/>
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} disabled={loading} className="btn-primary flex-1 justify-center disabled:opacity-60">
              {loading ? t.admin.saving : t.admin.update}
            </button>
            <button onClick={onClose} className="btn-secondary">{t.common.cancel}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminComplaints() {
  const { lang, t } = useLang();
  const [complaints, setComplaints] = useState([]);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const load = () => { api.get('/admin/complaints').then(r => setComplaints(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const filtered = filter === 'all' ? complaints : complaints.filter(c => c.status === filter);

  const filterLabel = s => ({ all: lang === 'mr' ? 'सर्व' : 'All', pending: t.admin.pending, in_progress: t.admin.inProgress, resolved: t.admin.resolved }[s] || s);
  const statusLabel = s => ({ pending: t.admin.pending, in_progress: t.admin.inProgress, resolved: t.admin.resolved }[s] || s);

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">{t.admin.complaints}</h1>
          <p className="text-gray-500 text-sm mt-0.5">{filtered.length} {lang === 'mr' ? 'तक्रारी' : 'complaints'}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'pending', 'in_progress', 'resolved'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filter === s ? 'bg-orange-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-orange-50'}`}>
              {filterLabel(s)}
            </button>
          ))}
        </div>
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
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{lang === 'mr' ? 'विषय' : 'Subject'}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{t.common.status}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{t.common.date}</th>
                    <th className="text-center px-5 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(c => (
                    <tr key={c.id} className="border-b last:border-0 hover:bg-gray-50 cursor-pointer transition-colors" onClick={() => setSelected(c)}>
                      <td className="px-5 py-3">
                        <p className="font-medium text-gray-800">{c.name}</p>
                        <p className="text-gray-400 text-xs">{c.phone}</p>
                      </td>
                      <td className="px-5 py-3 text-gray-700 max-w-xs truncate">{c.subject}</td>
                      <td className="px-5 py-3"><span className={`badge text-xs ${STATUS_COLORS[c.status]}`}>{statusLabel(c.status)}</span></td>
                      <td className="px-5 py-3 text-gray-500 text-xs">{new Date(c.createdAt).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN')}</td>
                      <td className="px-5 py-3 text-center">
                        <button onClick={e => { e.stopPropagation(); setSelected(c); }} className="text-orange-600 hover:text-orange-700 text-xs font-semibold">
                          {lang === 'mr' ? 'पहा →' : 'View →'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <p className="p-8 text-center text-gray-400">{t.admin.noData}</p>}
            </div>
          )
        }
      </div>

      {selected && <ComplaintModal item={selected} t={t} lang={lang} onClose={() => setSelected(null)} onUpdate={load}/>}
    </div>
  );
}
