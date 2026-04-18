import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiPlus, FiTrash2, FiX, FiDownload } from 'react-icons/fi';
import toast from 'react-hot-toast';

const CATEGORIES = ['budget', 'minutes', 'rti', 'tender', 'certificate', 'other'];

function DocumentForm({ onSave, onClose, t, lang }) {
  const [form, setForm] = useState({ title_mr: '', title_en: '', category: 'budget', year: new Date().getFullYear().toString(), isPublic: true });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const catLabel = c => ({
    budget: lang === 'mr' ? 'अर्थसंकल्प' : 'Budget',
    minutes: lang === 'mr' ? 'सभा इतिवृत्त' : 'Minutes',
    rti: lang === 'mr' ? 'माहितीचा अधिकार' : 'RTI',
    tender: lang === 'mr' ? 'निविदा' : 'Tender',
    certificate: lang === 'mr' ? 'प्रमाणपत्र' : 'Certificate',
    other: lang === 'mr' ? 'इतर' : 'Other',
  }[c] || c);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!file) { toast.error(t.admin.selectFile); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append('file', file);
      await api.post('/admin/documents', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.added);
      onSave();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 modal-wrap">
      <div className="bg-white rounded-2xl p-5 md:p-6 w-full max-w-md shadow-2xl modal-box">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-gray-800">{t.admin.addDocument}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">{t.admin.titleMr}</label>
            <input required className="input-field" value={form.title_mr} onChange={e => setForm(f => ({...f, title_mr: e.target.value}))}/>
          </div>
          <div>
            <label className="label">{t.admin.titleEn}</label>
            <input required className="input-field" value={form.title_en} onChange={e => setForm(f => ({...f, title_en: e.target.value}))}/>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">{t.common.category}</label>
              <select className="input-field" value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}>
                {CATEGORIES.map(c => <option key={c} value={c}>{catLabel(c)}</option>)}
              </select>
            </div>
            <div>
              <label className="label">{t.admin.year}</label>
              <input className="input-field" value={form.year} onChange={e => setForm(f => ({...f, year: e.target.value}))}/>
            </div>
          </div>
          <div>
            <label className="label">{lang === 'mr' ? 'फाईल *' : 'File *'}</label>
            <input type="file" required accept=".pdf,.doc,.docx,.xls,.xlsx" onChange={e => setFile(e.target.files[0])} className="text-sm text-gray-500 w-full"/>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center disabled:opacity-60">
              {loading ? t.admin.uploading : t.admin.addDocument}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">{t.common.cancel}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminDocuments() {
  const { lang, t } = useLang();
  const [docs, setDocs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = () => { api.get('/admin/documents').then(r => setDocs(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/documents/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-start gap-3 mb-4 md:mb-6 flex-wrap">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-gray-800">{t.admin.manageDocuments}</h1>
          <p className="text-gray-500 text-sm mt-0.5">{docs.length} {lang === 'mr' ? 'कागदपत्रे' : 'documents'}</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <FiPlus size={16}/> {t.admin.addDocument}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading
          ? <div className="p-8 text-center text-gray-400">{t.admin.loading}</div>
          : (
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">{lang === 'mr' ? 'शीर्षक' : 'Title'}</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">{t.common.category}</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">{t.admin.year}</th>
                  <th className="text-center px-5 py-3 font-semibold text-gray-600">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody>
                {docs.map(d => (
                  <tr key={d.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <p className="font-medium text-gray-800">{lang === 'mr' ? d.title_mr : d.title_en}</p>
                      <p className="text-gray-400 text-xs">{lang === 'mr' ? d.title_en : d.title_mr}</p>
                    </td>
                    <td className="px-5 py-3"><span className="badge bg-gray-100 text-gray-600 text-xs">{d.category}</span></td>
                    <td className="px-5 py-3 text-gray-600">{d.year || '-'}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <a href={`http://localhost:5000${d.file_url}`} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-700 p-1.5 hover:bg-green-50 rounded"><FiDownload size={15}/></a>
                        <button onClick={() => handleDelete(d.id)} className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded"><FiTrash2 size={15}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        }
        {!loading && docs.length === 0 && <p className="p-8 text-center text-gray-400">{t.admin.noData}</p>}
      </div>

      {showForm && <DocumentForm t={t} lang={lang} onSave={() => { setShowForm(false); load(); }} onClose={() => setShowForm(false)}/>}
    </div>
  );
}
