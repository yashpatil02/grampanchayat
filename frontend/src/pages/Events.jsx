import { API_BASE } from '../utils/config';
import { useState, useEffect } from 'react';
import api from '../utils/api';
import { useLang } from '../context/LanguageContext';
import { FiCalendar } from 'react-icons/fi';

export default function Events() {
  const { lang } = useLang();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/public/events').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const title = lang === 'mr' ? 'ग्रामपंचायतीचे कार्यक्रम' : 'GP Events';
  const subtitle = lang === 'mr' ? 'ग्रामपंचायतीने आयोजित केलेले कार्यक्रम व उपक्रम' : 'Programs and initiatives organized by the Grampanchayat';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 text-white py-14">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
          <p className="text-green-100 mt-2">{subtitle}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {loading ? (
          <div className="text-center text-gray-400 py-20">{lang === 'mr' ? 'लोड होत आहे...' : 'Loading...'}</div>
        ) : items.length === 0 ? (
          <div className="text-center text-gray-400 py-20">{lang === 'mr' ? 'कोणतेही कार्यक्रम नाहीत' : 'No events found'}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(item => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                {item.image
                  ? <img src={`${API_BASE}${API_BASE}/${item.image}`} alt={item.name} className="w-full h-48 object-cover"/>
                  : <div className="w-full h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center"><FiCalendar size={40} className="text-green-400"/></div>
                }
                <div className="p-5">
                  {item.event_date && (
                    <div className="flex items-center gap-1.5 text-green-600 text-xs font-semibold mb-2">
                      <FiCalendar size={12}/>
                      {new Date(item.event_date).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </div>
                  )}
                  <h3 className="font-bold text-gray-800 text-base">{item.name}</h3>
                  {item.description && <p className="text-gray-500 text-sm mt-2 line-clamp-3">{item.description}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
