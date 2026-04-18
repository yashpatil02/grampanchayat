import { API_BASE } from '../utils/config';
import { useState, useEffect } from 'react';
import api from '../utils/api';
import { useLang } from '../context/LanguageContext';

const CATEGORIES = [
  { value: 'freedom_fighter', mr: 'स्वातंत्र्यसैनिक', en: 'Freedom Fighter' },
  { value: 'politician', mr: 'राजकारणी', en: 'Politician' },
  { value: 'social_worker', mr: 'समाजसेवक', en: 'Social Worker' },
  { value: 'sportsperson', mr: 'क्रीडापटू', en: 'Sportsperson' },
  { value: 'artist', mr: 'कलाकार', en: 'Artist' },
  { value: 'other', mr: 'इतर', en: 'Other' },
];

export default function DistinguishedPersons() {
  const { lang } = useLang();
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/public/distinguished').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const catLabel = v => CATEGORIES.find(c => c.value === v)?.[lang === 'mr' ? 'mr' : 'en'] || v;
  const filtered = filter === 'all' ? items : items.filter(i => i.category === filter);
  const usedCats = [...new Set(items.map(i => i.category))];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-purple-700 to-purple-600 text-white py-14">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold">{lang === 'mr' ? 'गौरवशाली व्यक्ती' : 'Distinguished Persons'}</h1>
          <p className="text-purple-200 mt-2">{lang === 'mr' ? 'आमच्या गावाचे गौरव' : 'Pride of our village'}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Category filter */}
        {usedCats.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            <button onClick={() => setFilter('all')} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === 'all' ? 'bg-purple-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
              {lang === 'mr' ? 'सर्व' : 'All'}
            </button>
            {usedCats.map(c => (
              <button key={c} onClick={() => setFilter(c)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === c ? 'bg-purple-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                {catLabel(c)}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="text-center text-gray-400 py-20">{lang === 'mr' ? 'लोड होत आहे...' : 'Loading...'}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-400 py-20">{lang === 'mr' ? 'कोणतेही व्यक्ती नाहीत' : 'No persons found'}</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {filtered.map(item => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                {item.photo
                  ? <img src={`${API_BASE}${API_BASE}/${item.photo}`} alt={item.name} className="w-20 h-20 object-cover rounded-full border-4 border-purple-100 mb-3"/>
                  : <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-2xl mb-3">{item.name?.[0]}</div>
                }
                <h3 className="font-bold text-gray-800 text-sm leading-tight">{item.name}</h3>
                <span className="mt-1.5 text-xs text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">{catLabel(item.category)}</span>
                {item.description && <p className="text-gray-400 text-xs mt-2 line-clamp-2">{item.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
