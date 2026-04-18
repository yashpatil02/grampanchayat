import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLang } from '../../context/LanguageContext';
import { FiMail, FiLock, FiLogIn, FiGlobe } from 'react-icons/fi';

export default function AdminLogin() {
  const { login } = useAuth();
  const { lang, toggleLang, t } = useLang();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/admin');
    } catch {
      setError(lang === 'mr' ? 'ईमेल किंवा पासवर्ड चुकीचा आहे' : 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-orange-700 flex items-center justify-center px-4">
      {/* Language toggle */}
      <div className="absolute top-4 right-4">
        <button onClick={toggleLang}
          className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors">
          <FiGlobe size={15}/>
          {lang === 'mr' ? 'English' : 'मराठी'}
        </button>
      </div>

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-xl">
            <span className="text-orange-600 font-bold text-2xl md:text-3xl">GP</span>
          </div>
          <h1 className="text-white text-2xl md:text-3xl font-bold">{t.admin.adminPanel}</h1>
          <p className="text-blue-200 mt-2">{lang === 'mr' ? 'ग्रामपंचायत प्रशासन प्रणाली' : 'Grampanchayat Administration System'}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-5 md:p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">{t.admin.login}</h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3 mb-4">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.admin.emailLabel}</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18}/>
                <input type="email" required value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="input-field pl-10"
                  placeholder="admin@grampanchayat.gov.in"/>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.admin.passwordLabel}</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18}/>
                <input type="password" required value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="input-field pl-10" placeholder="••••••••"/>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer">
              <FiLogIn size={18}/>
              {loading ? (lang === 'mr' ? 'लॉगिन होत आहे...' : 'Logging in...') : t.admin.loginBtn}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t text-center">
            <p className="text-gray-400 text-xs">
              {lang === 'mr' ? 'डीफॉल्ट:' : 'Default:'} admin@grampanchayat.gov.in / admin123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
