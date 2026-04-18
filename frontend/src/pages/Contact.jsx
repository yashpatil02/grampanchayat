import { useState, useEffect } from 'react';
import { useLang } from '../context/LanguageContext';
import api from '../utils/api';
import { FiPhone, FiMail, FiMapPin, FiClock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const DEPT_LABELS = {
  police: { mr: 'पोलीस', en: 'Police' },
  fire: { mr: 'अग्निशमन', en: 'Fire Brigade' },
  hospital: { mr: 'रुग्णालय', en: 'Hospital' },
  ambulance: { mr: 'रुग्णवाहिका', en: 'Ambulance' },
  electricity: { mr: 'वीज विभाग', en: 'Electricity' },
  water: { mr: 'पाणी पुरवठा', en: 'Water Supply' },
  grampanchayat: { mr: 'ग्रामपंचायत', en: 'Grampanchayat' },
  other: { mr: 'इतर', en: 'Other' },
};

export default function Contact() {
  const { lang, t } = useLang();
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [emergency, setEmergency] = useState([]);

  useEffect(() => {
    api.get('/public/emergency-contacts').then(r => setEmergency(r.data)).catch(() => {});
  }, []);

  const deptLabel = v => DEPT_LABELS[v]?.[lang === 'mr' ? 'mr' : 'en'] || v;

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/complaints', form);
      setSuccess(true);
      setForm({ name: '', phone: '', email: '', subject: '', message: '' });
    } catch {
      setError(lang === 'mr' ? 'काही त्रुटी आली. पुन्हा प्रयत्न करा.' : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-3xl md:text-4xl font-bold">{t.contact.title}</h1>
          <p className="text-blue-200 mt-2 text-sm">{lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home'} › {t.contact.title}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-12 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="card p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">{lang === 'mr' ? 'ग्रामपंचायत कार्यालय' : 'Grampanchayat Office'}</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
                  <FiMapPin className="text-orange-600" size={18}/>
                </div>
                <div>
                  <p className="font-semibold text-gray-700 text-sm mb-0.5">{t.contact.address}</p>
                  <p className="text-gray-600 text-sm">
                    {lang === 'mr' ? 'कापशी, तालुका कारंजा, जिल्हा वाशिम, महाराष्ट्र - ४४४१०५' : 'Kapshi, Taluka Karanja, District Washim, Maharashtra - 444105'}
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                  <FiPhone className="text-green-600" size={18}/>
                </div>
                <div>
                  <p className="font-semibold text-gray-700 text-sm mb-0.5">{t.common.phone}</p>
                  <a href="tel:07258222111" className="text-gray-600 text-sm hover:text-orange-600 transition-colors">07258-222111</a>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <FiMail className="text-blue-600" size={18}/>
                </div>
                <div>
                  <p className="font-semibold text-gray-700 text-sm mb-0.5">{t.common.email}</p>
                  <a href="mailto:kapshi.gp@maharashtra.gov.in" className="text-gray-600 text-sm hover:text-orange-600 transition-colors">kapshi.gp@maharashtra.gov.in</a>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center shrink-0">
                  <FiClock className="text-purple-600" size={18}/>
                </div>
                <div>
                  <p className="font-semibold text-gray-700 text-sm mb-0.5">{t.contact.officeHours}</p>
                  <p className="text-gray-600 text-sm">{lang === 'mr' ? 'सोमवार - शनिवार: सकाळी ९:३० - संध्याकाळी ५:३०' : 'Monday - Saturday: 9:30 AM - 5:30 PM'}</p>
                  <p className="text-red-500 text-xs mt-0.5">{lang === 'mr' ? 'रविवार: बंद' : 'Sunday: Closed'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="card overflow-hidden h-64 bg-gray-100 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <FiMapPin size={48} className="mx-auto mb-2"/>
              <p className="text-sm">{lang === 'mr' ? 'नकाशा' : 'Map'}</p>
              <p className="text-xs">Kapshi, Karanja, Washim</p>
            </div>
          </div>
        </div>

        {/* Complaint Form */}
        <div className="card p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">{t.contact.complaintForm}</h2>

          {success ? (
            <div className="text-center py-12">
              <FiCheckCircle className="text-green-500 mx-auto mb-4" size={60}/>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{lang === 'mr' ? 'धन्यवाद!' : 'Thank You!'}</h3>
              <p className="text-gray-600">{t.contact.successMsg}</p>
              <button onClick={() => setSuccess(false)} className="btn-primary mt-6">
                {lang === 'mr' ? 'नवीन तक्रार' : 'New Complaint'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.yourName} *</label>
                <input required type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="input-field" placeholder={t.contact.yourName}/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.yourPhone} *</label>
                <input required type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="input-field" placeholder="9876543210"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.yourEmail}</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="input-field" placeholder="example@email.com"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.subject} *</label>
                <input required type="text" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  className="input-field"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.message} *</label>
                <textarea required rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  className="input-field resize-none"/>
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
                {loading ? (lang === 'mr' ? 'पाठवत आहे...' : 'Submitting...') : t.contact.submitComplaint}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Emergency Contacts */}
      {emergency.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 pb-12">
          <div className="card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <FiAlertCircle className="text-red-600" size={20}/>
              </div>
              <h2 className="text-xl font-bold text-gray-800">{lang === 'mr' ? 'आपत्कालीन संपर्क' : 'Emergency Contacts'}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {emergency.map(item => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-red-50 rounded-xl border border-red-100">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shrink-0">
                    <FiPhone className="text-white" size={16}/>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{deptLabel(item.department)}</p>
                    {item.name && <p className="text-gray-500 text-xs">{item.name}</p>}
                    <div className="flex gap-2 mt-0.5">
                      {item.mobile && <a href={`tel:${item.mobile}`} className="text-red-600 text-sm font-medium hover:underline">{item.mobile}</a>}
                      {item.telephone && <span className="text-gray-500 text-xs">{item.telephone}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
