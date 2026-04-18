import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLang } from '../../context/LanguageContext';
import { FiMail, FiLock, FiLogIn, FiGlobe, FiEye, FiEyeOff, FiShield } from 'react-icons/fi';

export default function AdminLogin() {
  const { login } = useAuth();
  const { lang, toggleLang, t } = useLang();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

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
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 flex-col items-center justify-center px-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-orange-500/10 rounded-full -translate-x-1/2 -translate-y-1/2"/>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full translate-x-1/3 translate-y-1/3"/>

        {/* Village background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80"
            alt="village"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/85 via-blue-900/80 to-indigo-900/85"/>
        </div>

        <div className="relative z-10 text-center px-8">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl ring-4 ring-orange-400/40">
            <span className="text-orange-600 font-bold text-4xl">GP</span>
          </div>
          <h1 className="text-white text-4xl font-bold mb-2">ग्रामपंचायत</h1>
          <p className="text-orange-300 font-semibold text-lg mb-2">
            {lang === 'mr' ? 'कापशी ग्रामपंचायत' : 'Kapshi Grampanchayat'}
          </p>
          <p className="text-blue-200 text-sm mb-10">
            {lang === 'mr' ? 'तालुका कारंजा · जिल्हा वाशिम · महाराष्ट्र' : 'Taluka Karanja · Dist. Washim · Maharashtra'}
          </p>

          <div className="grid grid-cols-2 gap-4 text-left">
            {[
              { icon: '🌾', mr: 'शेती व विकास', en: 'Agriculture & Development' },
              { icon: '💧', mr: 'पाणी पुरवठा', en: 'Water Supply' },
              { icon: '🏫', mr: 'शिक्षण सेवा', en: 'Education Services' },
              { icon: '🛣️', mr: 'रस्ते व पायाभूत', en: 'Roads & Infrastructure' },
              { icon: '🏥', mr: 'आरोग्य सेवा', en: 'Health Services' },
              { icon: '📜', mr: 'शासकीय योजना', en: 'Govt. Schemes' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm text-blue-100 font-medium">{lang === 'mr' ? item.mr : item.en}</span>
              </div>
            ))}
          </div>

          <p className="text-blue-300/60 text-xs mt-10">
            © {new Date().getFullYear()} {lang === 'mr' ? 'ग्रामपंचायत प्रशासन प्रणाली' : 'Grampanchayat Administration System'}
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 bg-gray-50">
        {/* Language toggle */}
        <div className="absolute top-4 right-4">
          <button onClick={toggleLang}
            className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm">
            <FiGlobe size={15}/>
            {lang === 'mr' ? 'English' : 'मराठी'}
          </button>
        </div>

        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3 shadow-xl">
              <span className="text-white font-bold text-2xl">GP</span>
            </div>
            <h1 className="text-gray-800 text-2xl font-bold">ग्रामपंचायत</h1>
            <p className="text-gray-500 text-sm mt-1">{lang === 'mr' ? 'ग्रामपंचायत प्रशासन प्रणाली' : 'Administration System'}</p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <FiShield className="text-orange-600" size={20}/>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{t.admin.login}</h2>
                <p className="text-gray-400 text-xs">{lang === 'mr' ? 'आपले क्रेडेन्शियल्स एंटर करा' : 'Enter your credentials to continue'}</p>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3 mb-5 flex items-center gap-2">
                <span className="text-red-500">⚠️</span> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t.admin.emailLabel}</label>
                <div className="relative">
                  <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17}/>
                  <input
                    type="email" required value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all bg-gray-50 focus:bg-white"
                    placeholder={lang === 'mr' ? 'तुमचा ईमेल टाका' : 'Enter your email'}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t.admin.passwordLabel}</label>
                <div className="relative">
                  <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17}/>
                  <input
                    type={showPass ? 'text' : 'password'} required value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl pl-10 pr-11 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all bg-gray-50 focus:bg-white"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPass(s => !s)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPass ? <FiEyeOff size={17}/> : <FiEye size={17}/>}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer mt-2">
                {loading
                  ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>{lang === 'mr' ? 'लॉगिन होत आहे...' : 'Logging in...'}</>
                  : <><FiLogIn size={18}/>{t.admin.loginBtn}</>
                }
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-center gap-2">
              <FiShield size={12} className="text-gray-300"/>
              <p className="text-gray-400 text-xs">
                {lang === 'mr' ? 'सुरक्षित प्रशासन प्रणाली' : 'Secure Administration System'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
