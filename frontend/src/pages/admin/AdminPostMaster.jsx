import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiEdit, FiTrash2, FiSave, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function AdminPostMaster() {
  const { t } = useLang();
  const [items, setItems] = useState([]);
  const [newName, setNewName] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = () => { api.get('/admin/posts').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleAdd = async e => {
    e.preventDefault();
    if (!newName.trim()) return;
    setSaving(true);
    try {
      await api.post('/admin/posts', { name: newName });
      toast.success(t.admin.saved);
      setNewName('');
      load();
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setSaving(false); }
  };

  const handleEdit = async id => {
    if (!editName.trim()) return;
    try {
      await api.put(`/admin/posts/${id}`, { name: editName });
      toast.success(t.admin.saved);
      setEditId(null);
      load();
    } catch { toast.error(t.admin.errorOccurred); }
  };

  const handleDelete = async id => {
    if (!confirm(t.admin.confirmDelete)) return;
    await api.delete(`/admin/posts/${id}`);
    toast.success(t.admin.deleted);
    load();
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">पद व्यवस्थापक (ग्रामपंचायत)</h1>

      {/* Add form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="font-semibold text-gray-700 mb-4">नवीन ग्रामपंचायत पद जोडा</h2>
        <form onSubmit={handleAdd} className="flex gap-3">
          <input required className="input-field flex-1" placeholder="पदाचे नाव *" value={newName} onChange={e => setNewName(e.target.value)}/>
          <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 disabled:opacity-60">
            <FiSave size={15}/> {saving ? t.admin.saving : 'जतन करा'}
          </button>
        </form>
      </div>

      {/* List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-5 py-3 bg-gray-50 border-b">
          <h2 className="font-semibold text-gray-700">ग्रामपंचायत पदांची यादी</h2>
        </div>
        {loading
          ? <div className="p-8 text-center text-gray-400">{t.admin.loading}</div>
          : (
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">पदाचे नाव</th>
                  <th className="text-center px-5 py-3 font-semibold text-gray-600">क्रिया</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-5 py-3">
                      {editId === item.id
                        ? <input autoFocus className="input-field" value={editName} onChange={e => setEditName(e.target.value)}/>
                        : <span className="text-gray-800">{item.name}</span>
                      }
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-center gap-2">
                        {editId === item.id
                          ? <>
                              <button onClick={() => handleEdit(item.id)} className="text-green-600 hover:text-green-700 p-1.5 hover:bg-green-50 rounded"><FiSave size={15}/></button>
                              <button onClick={() => setEditId(null)} className="text-gray-500 hover:text-gray-700 p-1.5 hover:bg-gray-100 rounded"><FiX size={15}/></button>
                            </>
                          : <>
                              <button onClick={() => { setEditId(item.id); setEditName(item.name); }} className="text-blue-600 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded"><FiEdit size={15}/></button>
                              <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded"><FiTrash2 size={15}/></button>
                            </>
                        }
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        }
        {!loading && items.length === 0 && <p className="p-8 text-center text-gray-400">{t.admin.noData}</p>}
      </div>
    </div>
  );
}
