import { API_BASE } from '../../utils/config';
import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import { useLang } from '../../context/LanguageContext';
import toast from 'react-hot-toast';
import { FiSave } from 'react-icons/fi';

export default function AdminSettings() {
  const { admin } = useAuth();
  const { lang, t } = useLang();
  const [info, setInfo] = useState(null);
  const [form, setForm] = useState({});
  const [heroImage, setHeroImage] = useState(null);
  const [logo, setLogo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwLoading, setPwLoading] = useState(false);

  useEffect(() => {
    api.get('/info').then(r => { setInfo(r.data); setForm(r.data || {}); }).catch(() => {});
  }, []);

  const handleSaveInfo = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v !== null && v !== undefined) fd.append(k, v); });
      if (heroImage) fd.append('hero_image', heroImage);
      if (logo) fd.append('logo', logo);
      await api.post('/admin/info', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(t.admin.saved);
    } catch { toast.error(t.admin.errorOccurred); }
    finally { setLoading(false); }
  };

  const handleChangePassword = async e => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      toast.error(lang === 'mr' ? 'पासवर्ड जुळत नाहीत' : 'Passwords do not match');
      return;
    }
    setPwLoading(true);
    try {
      await api.put('/admin/auth/password', { currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success(t.admin.updated);
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch { toast.error(lang === 'mr' ? 'सद्य पासवर्ड चुकीचा आहे' : 'Invalid current password'); }
    finally { setPwLoading(false); }
  };

  const f = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
  const lbl = (mr, en) => lang === 'mr' ? mr : en;

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{t.admin.settings}</h1>

      {/* Grampanchayat Info */}
      <form onSubmit={handleSaveInfo} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="font-bold text-lg text-gray-800 mb-5 pb-3 border-b">{t.admin.gpInfo}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="label">{lbl('नाव (मराठी)', 'Name (Marathi)')}</label><input required className="input-field" value={form.name_mr || ''} onChange={e => f('name_mr', e.target.value)}/></div>
          <div><label className="label">{lbl('नाव (इंग्रजी)', 'Name (English)')}</label><input required className="input-field" value={form.name_en || ''} onChange={e => f('name_en', e.target.value)}/></div>
          <div><label className="label">{lbl('तालुका (मराठी)', 'Taluka (Marathi)')}</label><input required className="input-field" value={form.taluka_mr || ''} onChange={e => f('taluka_mr', e.target.value)}/></div>
          <div><label className="label">{lbl('तालुका (इंग्रजी)', 'Taluka (English)')}</label><input required className="input-field" value={form.taluka_en || ''} onChange={e => f('taluka_en', e.target.value)}/></div>
          <div><label className="label">{lbl('जिल्हा (मराठी)', 'District (Marathi)')}</label><input required className="input-field" value={form.district_mr || ''} onChange={e => f('district_mr', e.target.value)}/></div>
          <div><label className="label">{lbl('जिल्हा (इंग्रजी)', 'District (English)')}</label><input required className="input-field" value={form.district_en || ''} onChange={e => f('district_en', e.target.value)}/></div>
          <div><label className="label">{lbl('राज्य (मराठी)', 'State (Marathi)')}</label><input className="input-field" value={form.state_mr || ''} onChange={e => f('state_mr', e.target.value)}/></div>
          <div><label className="label">{lbl('राज्य (इंग्रजी)', 'State (English)')}</label><input className="input-field" value={form.state_en || ''} onChange={e => f('state_en', e.target.value)}/></div>
          <div><label className="label">{t.common.phone}</label><input type="tel" className="input-field" value={form.phone || ''} onChange={e => f('phone', e.target.value)}/></div>
          <div><label className="label">{t.common.email}</label><input type="email" className="input-field" value={form.email || ''} onChange={e => f('email', e.target.value)}/></div>
          <div><label className="label">{lbl('पिनकोड', 'Pincode')}</label><input className="input-field" value={form.pincode || ''} onChange={e => f('pincode', e.target.value)}/></div>
          <div><label className="label">{lbl('स्थापना वर्ष', 'Established Year')}</label><input className="input-field" value={form.established_year || ''} onChange={e => f('established_year', e.target.value)}/></div>
          <div><label className="label">{lbl('एकूण लोकसंख्या', 'Total Population')}</label><input type="number" className="input-field" value={form.total_population || ''} onChange={e => f('total_population', e.target.value)}/></div>
          <div><label className="label">{lbl('एकूण कुटुंबे', 'Total Households')}</label><input type="number" className="input-field" value={form.total_households || ''} onChange={e => f('total_households', e.target.value)}/></div>
          <div><label className="label">{lbl('डिजिटल ग्राम ग्रामपंचायत आयडी', 'Digital GP ID')}</label><input className="input-field" value={form.digital_gp_id || ''} onChange={e => f('digital_gp_id', e.target.value)}/></div>
          <div><label className="label">{lbl('एकूण मतदार', 'Total Voters')}</label><input type="number" className="input-field" value={form.total_voters || ''} onChange={e => f('total_voters', e.target.value)}/></div>
          <div><label className="label">{lbl('वॉर्ड संख्या', 'Ward Count')}</label><input type="number" className="input-field" value={form.ward_count || ''} onChange={e => f('ward_count', e.target.value)}/></div>
          <div><label className="label">{lbl('मिळकत संख्या', 'Total Property')}</label><input type="number" className="input-field" value={form.total_property || ''} onChange={e => f('total_property', e.target.value)}/></div>
          <div><label className="label">{lbl('पुरुष मतदार', 'Male Voters')}</label><input type="number" className="input-field" value={form.male_voters || ''} onChange={e => f('male_voters', e.target.value)}/></div>
          <div><label className="label">{lbl('स्त्री मतदार', 'Female Voters')}</label><input type="number" className="input-field" value={form.female_voters || ''} onChange={e => f('female_voters', e.target.value)}/></div>
          <div><label className="label">{lbl('क्षेत्रफळ', 'Area')}</label><input className="input-field" placeholder="उदा: 941.26 हेक्टर" value={form.total_area || ''} onChange={e => f('total_area', e.target.value)}/></div>
          <div><label className="label">{lbl('इंस्टाग्राम लिंक', 'Instagram Link')}</label><input className="input-field" placeholder="https://instagram.com/..." value={form.instagram_link || ''} onChange={e => f('instagram_link', e.target.value)}/></div>
          <div className="md:col-span-2"><label className="label">{lbl('फेसबुक लिंक', 'Facebook Link')}</label><input className="input-field" placeholder="https://facebook.com/..." value={form.facebook_link || ''} onChange={e => f('facebook_link', e.target.value)}/></div>
          <div className="md:col-span-2"><label className="label">{lbl('पत्ता (मराठी)', 'Address (Marathi)')}</label><textarea rows={2} className="input-field resize-none" value={form.address_mr || ''} onChange={e => f('address_mr', e.target.value)}/></div>
          <div className="md:col-span-2"><label className="label">{lbl('पत्ता (इंग्रजी)', 'Address (English)')}</label><textarea rows={2} className="input-field resize-none" value={form.address_en || ''} onChange={e => f('address_en', e.target.value)}/></div>
          <div>
            <label className="label">{t.admin.heroImage}</label>
            {info?.hero_image && <img src={`${API_BASE}${info.hero_image}`} alt="" className="w-32 h-20 object-cover rounded-lg mb-2"/>}
            <input type="file" accept="image/*" onChange={e => setHeroImage(e.target.files[0])} className="text-sm text-gray-500"/>
          </div>
          <div>
            <label className="label">{t.admin.logo}</label>
            {info?.logo && <img src={`${API_BASE}${info.logo}`} alt="" className="w-16 h-16 object-cover rounded-full mb-2"/>}
            <input type="file" accept="image/*" onChange={e => setLogo(e.target.files[0])} className="text-sm text-gray-500"/>
          </div>
        </div>
        <button type="submit" disabled={loading} className="btn-primary mt-6 flex items-center gap-2 disabled:opacity-60">
          <FiSave/> {loading ? t.admin.saving : t.admin.saveSettings}
        </button>
      </form>

      {/* Change Password */}
      <form onSubmit={handleChangePassword} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="font-bold text-lg text-gray-800 mb-5 pb-3 border-b">{t.admin.changePassword}</h2>
        <div className="space-y-4 max-w-sm">
          <div><label className="label">{t.admin.currentPassword}</label><input type="password" required className="input-field" value={pwForm.currentPassword} onChange={e => setPwForm(f => ({...f, currentPassword: e.target.value}))}/></div>
          <div><label className="label">{t.admin.newPassword}</label><input type="password" required minLength={6} className="input-field" value={pwForm.newPassword} onChange={e => setPwForm(f => ({...f, newPassword: e.target.value}))}/></div>
          <div><label className="label">{t.admin.confirmPassword}</label><input type="password" required className="input-field" value={pwForm.confirmPassword} onChange={e => setPwForm(f => ({...f, confirmPassword: e.target.value}))}/></div>
          <button type="submit" disabled={pwLoading} className="btn-primary disabled:opacity-60">
            {pwLoading ? t.admin.saving : t.admin.changePassword}
          </button>
        </div>
      </form>
    </div>
  );
}
