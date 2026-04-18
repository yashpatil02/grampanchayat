import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useLang } from '../../context/LanguageContext';
import { FiSave } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function AdminUpiInfo() {
  const { t } = useLang();
  const [form, setForm] = useState({ household_upi_id: '', household_account: '', water_upi_id: '', water_account: '' });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get('/admin/upi').then(r => { if (r.data) setForm(prev => ({ ...prev, ...r.data })); }).catch(() => {});
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/admin/upi', form);
      toast.success(t.admin.saved);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  const f = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">यूपीआय माहिती</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Household UPI */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-700 mb-4 pb-2 border-b">घरपट्टी यूपीआय</h2>
          <div className="space-y-4">
            <div>
              <label className="label">घरपट्टी यूपीआय आयडी *</label>
              <input className="input-field" placeholder="उदा: gramnidhikoparli@cbin" value={form.household_upi_id} onChange={e => f('household_upi_id', e.target.value)}/>
            </div>
            <div>
              <label className="label">घरपट्टी अकाउंट होल्डर नाव *</label>
              <input className="input-field" placeholder="उदा: GRAM NIDHI GRAMPANCHAYAT" value={form.household_account} onChange={e => f('household_account', e.target.value)}/>
            </div>
          </div>
        </div>

        {/* Water Tax UPI */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-700 mb-4 pb-2 border-b">पाणीपट्टी यूपीआय</h2>
          <div className="space-y-4">
            <div>
              <label className="label">पाणीपट्टी यूपीआय आयडी *</label>
              <input className="input-field" placeholder="उदा: panipurtha@cbin" value={form.water_upi_id} onChange={e => f('water_upi_id', e.target.value)}/>
            </div>
            <div>
              <label className="label">पाणीपट्टी अकाउंट होल्डर नाव *</label>
              <input className="input-field" placeholder="उदा: PANI PURVTHA GRAM PANCHAYAT" value={form.water_account} onChange={e => f('water_account', e.target.value)}/>
            </div>
          </div>
          <p className="text-xs text-orange-600 mt-3 font-medium">
            ⚠️ कृपया यूपीआय आयडी तपासून भरा — एकदा यूपीआय आयडी प्रविष्ट केल्यानंतर पुन्हा बदलता येणार नाही
          </p>
        </div>

        <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-60">
          <FiSave/> {loading ? t.admin.saving : 'बदल करा / जतन करा'}
        </button>
      </form>
    </div>
  );
}
