import { API_BASE } from '../utils/config';
import { useState, useEffect } from 'react';
import api from '../utils/api';
import { useLang } from '../context/LanguageContext';
import { FiAward } from 'react-icons/fi';

export default function Awards() {
  const { lang } = useLang();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/public/awards').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-yellow-600 to-orange-500 text-white py-14">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold">{lang === 'mr' ? 'पुरस्कार व सन्मान' : 'Awards & Honors'}</h1>
          <p className="text-yellow-100 mt-2">{lang === 'mr' ? 'ग्रामपंचायतीस मिळालेले पुरस्कार व सन्मान' : 'Awards and recognition received by the Grampanchayat'}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {loading ? (
          <div className="text-center text-gray-400 py-20">{lang === 'mr' ? 'लोड होत आहे...' : 'Loading...'}</div>
        ) : items.length === 0 ? (
          <div className="text-center text-gray-400 py-20">{lang === 'mr' ? 'कोणतेही पुरस्कार नाहीत' : 'No awards found'}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(item => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                {item.image
                  ? <img src={`${API_BASE}${API_BASE}/${item.image}`} alt={item.name} className="w-full h-44 object-cover"/>
                  : <div className="w-full h-44 bg-gradient-to-br from-yellow-50 to-orange-100 flex items-center justify-center"><FiAward size={48} className="text-yellow-400"/></div>
                }
                <div className="p-5">
                  {(item.year_from || item.year_to) && (
                    <span className="text-xs font-semibold bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
                      {item.year_from}{item.year_to && ` - ${item.year_to}`}
                    </span>
                  )}
                  <h3 className="font-bold text-gray-800 text-base mt-2">{item.name}</h3>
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
