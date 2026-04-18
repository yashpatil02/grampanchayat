import { useState, useEffect } from 'react';
import api from '../utils/api';
import { useLang } from '../context/LanguageContext';

const STATUS_OPTIONS = [
  { value: 'ongoing', mr: 'चालू', en: 'Ongoing', color: 'bg-blue-100 text-blue-700' },
  { value: 'completed', mr: 'पूर्ण', en: 'Completed', color: 'bg-green-100 text-green-700' },
  { value: 'pending', mr: 'प्रलंबित', en: 'Pending', color: 'bg-yellow-100 text-yellow-700' },
];

export default function DevelopmentWorks() {
  const { lang } = useLang();
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/public/works').then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const statusInfo = v => STATUS_OPTIONS.find(s => s.value === v) || { mr: v, en: v, color: 'bg-gray-100 text-gray-600' };
  const filtered = filter === 'all' ? items : items.filter(i => i.status === filter);

  const fmt = n => n ? `₹ ${Number(n).toLocaleString('en-IN')}` : '-';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-orange-700 to-orange-500 text-white py-14">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold">{lang === 'mr' ? 'ग्रामपंचायत विकास कामे' : 'Development Works'}</h1>
          <p className="text-orange-100 mt-2">{lang === 'mr' ? 'ग्रामपंचायतीने हाती घेतलेली विकास कामे' : 'Development works undertaken by the Grampanchayat'}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Summary stats */}
        {items.length > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            {STATUS_OPTIONS.map(s => {
              const count = items.filter(i => i.status === s.value).length;
              return (
                <div key={s.value} className={`rounded-xl p-4 text-center ${s.color}`}>
                  <p className="text-2xl font-bold">{count}</p>
                  <p className="text-sm font-medium mt-0.5">{lang === 'mr' ? s.mr : s.en}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[{ value: 'all', mr: 'सर्व', en: 'All' }, ...STATUS_OPTIONS].map(s => (
            <button key={s.value} onClick={() => setFilter(s.value)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === s.value ? 'bg-orange-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
              {lang === 'mr' ? s.mr : s.en}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center text-gray-400 py-20">{lang === 'mr' ? 'लोड होत आहे...' : 'Loading...'}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-400 py-20">{lang === 'mr' ? 'कोणतीही कामे नाहीत' : 'No works found'}</div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{lang === 'mr' ? 'योजना / कामाचे नाव' : 'Scheme / Work Name'}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{lang === 'mr' ? 'मंजूर निधी' : 'Approved Fund'}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{lang === 'mr' ? 'खर्च निधी' : 'Spent Fund'}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{lang === 'mr' ? 'स्थिती' : 'Status'}</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(item => {
                    const s = statusInfo(item.status);
                    return (
                      <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50">
                        <td className="px-5 py-3">
                          <p className="font-medium text-gray-800">{item.work_name}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{item.scheme_name}{item.year && ` · ${item.year}`}</p>
                        </td>
                        <td className="px-5 py-3 text-gray-700">{fmt(item.approved_fund)}</td>
                        <td className="px-5 py-3 text-gray-700">{fmt(item.spent_fund)}</td>
                        <td className="px-5 py-3">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${s.color}`}>{lang === 'mr' ? s.mr : s.en}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
