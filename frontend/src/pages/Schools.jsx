import { API_BASE } from '../utils/config';
import { useState, useEffect } from 'react';
import api from '../utils/api';
import { useLang } from '../context/LanguageContext';
import { FiPhone, FiMail, FiUsers, FiBook } from 'react-icons/fi';

export default function Schools() {
  const { lang } = useLang();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/public/schools').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-14">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold">{lang === 'mr' ? 'गावातील शाळा' : 'Village Schools'}</h1>
          <p className="text-blue-200 mt-2">{lang === 'mr' ? 'गावातील शैक्षणिक संस्थांची माहिती' : 'Information about educational institutions in the village'}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {loading ? (
          <div className="text-center text-gray-400 py-20">{lang === 'mr' ? 'लोड होत आहे...' : 'Loading...'}</div>
        ) : items.length === 0 ? (
          <div className="text-center text-gray-400 py-20">{lang === 'mr' ? 'कोणतीही शाळा नाही' : 'No schools found'}</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {items.map(item => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                {item.school_photo && (
                  <img src={`${API_BASE}${API_BASE}/${item.school_photo}`} alt={item.name} className="w-full h-44 object-cover"/>
                )}
                <div className="p-6">
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-lg leading-tight">{item.name}</h3>
                      {item.address && <p className="text-gray-500 text-sm mt-1">{item.address}</p>}
                      <div className="flex flex-wrap gap-2 mt-2">
                        {item.management_type && <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{item.management_type}</span>}
                        {item.medium && <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full">{item.medium} {lang === 'mr' ? 'माध्यम' : 'Medium'}</span>}
                        {item.established && <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{lang === 'mr' ? 'स्थापना:' : 'Est.'} {item.established}</span>}
                      </div>
                    </div>
                    {item.principal_photo && (
                      <img src={`${API_BASE}${API_BASE}/${item.principal_photo}`} alt={item.principal_name} className="w-14 h-14 object-cover rounded-full border-2 border-gray-100 shrink-0"/>
                    )}
                  </div>

                  {/* Stats */}
                  {(item.boys != null || item.girls != null || item.teachers != null) && (
                    <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100">
                      {item.boys != null && (
                        <div className="text-center">
                          <p className="font-bold text-gray-800">{item.boys}</p>
                          <p className="text-xs text-gray-500">{lang === 'mr' ? 'मुले' : 'Boys'}</p>
                        </div>
                      )}
                      {item.girls != null && (
                        <div className="text-center">
                          <p className="font-bold text-gray-800">{item.girls}</p>
                          <p className="text-xs text-gray-500">{lang === 'mr' ? 'मुली' : 'Girls'}</p>
                        </div>
                      )}
                      {(item.boys != null && item.girls != null) && (
                        <div className="text-center">
                          <p className="font-bold text-gray-800">{(item.boys || 0) + (item.girls || 0)}</p>
                          <p className="text-xs text-gray-500">{lang === 'mr' ? 'एकूण विद्यार्थी' : 'Total Students'}</p>
                        </div>
                      )}
                      {item.teachers != null && (
                        <div className="text-center">
                          <p className="font-bold text-gray-800">{item.teachers}</p>
                          <p className="text-xs text-gray-500">{lang === 'mr' ? 'शिक्षक' : 'Teachers'}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Principal & Contact */}
                  {(item.principal_name || item.phone || item.email) && (
                    <div className="mt-3 space-y-1">
                      {item.principal_name && <p className="text-sm text-gray-600"><span className="font-medium">{lang === 'mr' ? 'मुख्याध्यापक:' : 'Principal:'}</span> {item.principal_name}</p>}
                      {item.phone && (
                        <a href={`tel:${item.phone}`} className="flex items-center gap-1.5 text-sm text-blue-600 hover:underline">
                          <FiPhone size={13}/> {item.phone}
                        </a>
                      )}
                      {item.email && (
                        <a href={`mailto:${item.email}`} className="flex items-center gap-1.5 text-sm text-blue-600 hover:underline">
                          <FiMail size={13}/> {item.email}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
