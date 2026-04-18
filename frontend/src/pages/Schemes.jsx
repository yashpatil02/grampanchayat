import { API_BASE } from '../utils/config';
import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import api from '../utils/api';
import { FiDownload, FiCalendar, FiUsers, FiSearch, FiExternalLink, FiFileText } from 'react-icons/fi';
import { FaHandshake, FaBuilding, FaScroll, FaArrowRight } from 'react-icons/fa';

// ─── Static village programs data ───────────────────────────────────────────
const VILLAGE_PROGRAMS_MR = [
  { id: 1, title: 'स्वच्छता अभियान', date: '२५ जानेवारी २०२५', desc: 'ग्रामपंचायत स्वच्छता अभियान - संपूर्ण गाव स्वच्छता मोहीम', icon: '🧹', status: 'completed' },
  { id: 2, title: 'वृक्षारोपण कार्यक्रम', date: '५ जून २०२५', desc: 'जागतिक पर्यावरण दिनानिमित्त ५०० झाडे लावण्याचा कार्यक्रम', icon: '🌳', status: 'upcoming' },
  { id: 3, title: 'आरोग्य शिबीर', date: '१५ फेब्रुवारी २०२५', desc: 'मोफत आरोग्य तपासणी शिबीर - रक्तदाब, मधुमेह, डोळे तपासणी', icon: '🏥', status: 'completed' },
  { id: 4, title: 'महिला बचत गट प्रशिक्षण', date: '१० मार्च २०२५', desc: 'महिला बचत गटांसाठी व्यवसाय प्रशिक्षण कार्यशाळा', icon: '👩‍🤝‍👩', status: 'completed' },
  { id: 5, title: 'ग्रामसभा बैठक', date: '२६ एप्रिल २०२५', desc: 'वार्षिक ग्रामसभा - गाव विकास आराखडा सादरीकरण', icon: '🏛️', status: 'upcoming' },
  { id: 6, title: 'खेळ स्पर्धा', date: '२० फेब्रुवारी २०२५', desc: 'क्रीडा दिनानिमित्त गाव पातळीवरील खेळ स्पर्धा', icon: '🏆', status: 'completed' },
];
const VILLAGE_PROGRAMS_EN = [
  { id: 1, title: 'Cleanliness Drive', date: '25 January 2025', desc: 'Grampanchayat Swachhata Abhiyan - Village-wide cleanliness campaign', icon: '🧹', status: 'completed' },
  { id: 2, title: 'Tree Plantation Program', date: '5 June 2025', desc: 'Plantation of 500 trees on World Environment Day', icon: '🌳', status: 'upcoming' },
  { id: 3, title: 'Health Camp', date: '15 February 2025', desc: 'Free health check-up camp - BP, diabetes, eye check-up', icon: '🏥', status: 'completed' },
  { id: 4, title: 'Women SHG Training', date: '10 March 2025', desc: 'Business training workshop for Women Self-Help Groups', icon: '👩‍🤝‍👩', status: 'completed' },
  { id: 5, title: 'Gram Sabha Meeting', date: '26 April 2025', desc: 'Annual Gram Sabha - Village Development Plan presentation', icon: '🏛️', status: 'upcoming' },
  { id: 6, title: 'Sports Competition', date: '20 February 2025', desc: 'Village-level sports competition on Sports Day', icon: '🏆', status: 'completed' },
];

// ─── Static GR (Shasan Nirnay) data ─────────────────────────────────────────
const GR_LIST_MR = [
  { id: 1, title: 'ग्रामपंचायत निधी वितरण GR', gr_no: 'GP/2025/123', date: '१५ जाने २०२५', dept: 'ग्रामविकास विभाग', desc: 'ग्रामपंचायतींना वित्त आयोगाचा निधी वितरित करण्याबाबत शासन निर्णय' },
  { id: 2, title: 'पाणीपुरवठा योजना GR', gr_no: 'GOM/JJM/2025/45', date: '२० फेब्रु २०२५', dept: 'जलजीवन मिशन', desc: 'जलजीवन मिशन अंतर्गत पाणीपुरवठा योजनेसाठी निधी मंजुरीबाबत' },
  { id: 3, title: 'MGNREGS मजुरी दर GR', gr_no: 'MGNREGS/2025/67', date: '१ मार्च २०२५', dept: 'रोजगार विभाग', desc: 'महात्मा गांधी रोजगार हमी योजनेतील मजुरीदर सुधारणेबाबत' },
  { id: 4, title: 'स्वच्छ भारत मिशन GR', gr_no: 'SBM/GP/2025/89', date: '५ मार्च २०२५', dept: 'पाणी व स्वच्छता विभाग', desc: 'स्वच्छ भारत मिशन ग्रामीण - नवीन शौचालय बांधकाम अनुदानाबाबत' },
  { id: 5, title: 'PM आवास योजना GR', gr_no: 'PMAY/2025/234', date: '१० मार्च २०२५', dept: 'गृह विभाग', desc: 'प्रधानमंत्री आवास योजना ग्रामीण - नवीन लाभार्थी निवडीबाबत निर्देश' },
];
const GR_LIST_EN = [
  { id: 1, title: 'Grampanchayat Fund Distribution GR', gr_no: 'GP/2025/123', date: '15 Jan 2025', dept: 'Rural Development Dept.', desc: 'Govt. Resolution regarding distribution of Finance Commission funds to Grampanchayats' },
  { id: 2, title: 'Water Supply Scheme GR', gr_no: 'GOM/JJM/2025/45', date: '20 Feb 2025', dept: 'Jal Jeevan Mission', desc: 'Fund approval for water supply scheme under Jal Jeevan Mission' },
  { id: 3, title: 'MGNREGS Wage Rate GR', gr_no: 'MGNREGS/2025/67', date: '1 March 2025', dept: 'Employment Dept.', desc: 'Revision of wage rates under Mahatma Gandhi Employment Guarantee Scheme' },
  { id: 4, title: 'Swachh Bharat Mission GR', gr_no: 'SBM/GP/2025/89', date: '5 March 2025', dept: 'Water & Sanitation Dept.', desc: 'Swachh Bharat Mission Gramin - New toilet construction grant' },
  { id: 5, title: 'PM Awas Yojana GR', gr_no: 'PMAY/2025/234', date: '10 March 2025', dept: 'Housing Dept.', desc: 'PMAY Gramin - Instructions regarding selection of new beneficiaries' },
];

// ─── Tab components ──────────────────────────────────────────────────────────
function GovtSchemes({ lang, t }) {
  const [schemes, setSchemes] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/schemes').then(r => setSchemes(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const CATS = ['all', 'central', 'state', 'local'];
  const catLabel = c => ({ all: lang === 'mr' ? 'सर्व' : 'All', central: lang === 'mr' ? 'केंद्र सरकारी' : 'Central Govt.', state: lang === 'mr' ? 'राज्य शासन' : 'State Govt.', local: lang === 'mr' ? 'स्थानिक' : 'Local' }[c] || c);
  const catColor = c => ({ central: 'bg-orange-100 text-orange-700', state: 'bg-green-100 text-green-700', local: 'bg-blue-100 text-blue-700' }[c] || 'bg-gray-100 text-gray-600');
  const catBorder = c => ({ central: 'border-t-orange-500', state: 'border-t-green-600', local: 'border-t-blue-600' }[c] || 'border-t-gray-400');

  const filtered = schemes.filter(s => {
    const matchCat = filter === 'all' || s.category === filter;
    const title = lang === 'mr' ? s.title_mr : s.title_en;
    return matchCat && (!search || title.toLowerCase().includes(search.toLowerCase()));
  });

  return (
    <div>
      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative max-w-xs w-full">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder={lang === 'mr' ? 'योजना शोधा...' : 'Search schemes...'}
            className="input-field pl-9 text-sm"/>
        </div>
        <div className="flex flex-wrap gap-2">
          {CATS.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${filter === c ? 'bg-orange-600 text-white border-orange-600' : 'bg-white text-gray-600 border-gray-200 hover:border-orange-400 hover:text-orange-600'}`}>
              {catLabel(c)}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400">{lang === 'mr' ? 'लोड होत आहे...' : 'Loading...'}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">{lang === 'mr' ? 'कोणतीही योजना आढळली नाही' : 'No schemes found'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map(s => (
            <div key={s.id} className={`card border-t-4 ${catBorder(s.category)} overflow-hidden group`} style={{transition:'all 0.3s'}}>
              {s.image && (
                <div className="h-44 overflow-hidden bg-gray-100">
                  <img src={`${API_BASE}${s.image}`} alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                </div>
              )}
              {!s.image && (
                <div className="h-20 bg-gradient-to-r from-orange-50 to-green-50 flex items-center justify-center">
                  <FaHandshake className="text-orange-300" size={40}/>
                </div>
              )}
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className={`badge text-xs ${catColor(s.category)}`}>{catLabel(s.category)}</span>
                  {s.amount && <span className="text-green-600 font-bold text-sm">💰 {s.amount}</span>}
                </div>
                <h3 className="font-bold text-gray-800 text-base mb-2 group-hover:text-orange-600 transition-colors leading-snug">
                  {lang === 'mr' ? s.title_mr : s.title_en}
                </h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-3">
                  {lang === 'mr' ? s.description_mr : s.description_en}
                </p>
                <div className="border-t pt-3 space-y-1.5">
                  {s.beneficiary && (
                    <p className="flex items-center gap-2 text-xs text-gray-500">
                      <FiUsers className="text-orange-500 shrink-0" size={12}/> {s.beneficiary}
                    </p>
                  )}
                  {s.deadline && (
                    <p className="flex items-center gap-2 text-xs text-red-500">
                      <FiCalendar size={12} className="shrink-0"/>
                      {lang === 'mr' ? 'अंतिम तारीख: ' : 'Deadline: '} {new Date(s.deadline).toLocaleDateString()}
                    </p>
                  )}
                </div>
                <div className="mt-4 flex gap-2 items-center">
                  {s.document_url && (
                    <a href={`${API_BASE}${s.document_url}`} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-gray-500 hover:text-orange-600 transition-colors border border-gray-200 px-3 py-1.5 rounded-full">
                      <FiDownload size={12}/> PDF
                    </a>
                  )}
                  <button className="btn-primary text-xs py-1.5 px-4 ml-auto">
                    {lang === 'mr' ? 'अर्ज करा' : 'Apply Now'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function VillagePrograms({ lang }) {
  const programs = lang === 'mr' ? VILLAGE_PROGRAMS_MR : VILLAGE_PROGRAMS_EN;
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? programs : programs.filter(p => p.status === filter);

  return (
    <div>
      {/* Filter */}
      <div className="flex gap-3 mb-8">
        {['all', 'upcoming', 'completed'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${filter === s ? 'bg-orange-600 text-white border-orange-600' : 'bg-white text-gray-600 border-gray-200 hover:border-orange-400 hover:text-orange-600'}`}>
            {s === 'all' ? (lang === 'mr' ? 'सर्व' : 'All')
              : s === 'upcoming' ? (lang === 'mr' ? 'येणारे' : 'Upcoming')
              : (lang === 'mr' ? 'पूर्ण झालेले' : 'Completed')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(p => (
          <div key={p.id} className="card overflow-hidden group hover:-translate-y-1 transition-transform">
            <div className={`h-3 ${p.status === 'upcoming' ? 'bg-blue-500' : 'bg-green-500'}`}/>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{p.icon}</span>
                <div>
                  <span className={`badge text-xs ${p.status === 'upcoming' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                    {p.status === 'upcoming'
                      ? (lang === 'mr' ? '📅 येणारा' : '📅 Upcoming')
                      : (lang === 'mr' ? '✅ पूर्ण' : '✅ Completed')}
                  </span>
                  <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <FiCalendar size={10}/> {p.date}
                  </p>
                </div>
              </div>
              <h3 className="font-bold text-gray-800 text-base mb-2 group-hover:text-orange-600 transition-colors">
                {p.title}
              </h3>
              <p className="text-gray-500 text-sm">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShasanNirnay({ lang }) {
  const grList = lang === 'mr' ? GR_LIST_MR : GR_LIST_EN;
  const [search, setSearch] = useState('');

  const filtered = grList.filter(g =>
    !search || g.title.toLowerCase().includes(search.toLowerCase()) || g.gr_no.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Search */}
      <div className="relative max-w-sm mb-8">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder={lang === 'mr' ? 'GR क्रमांक किंवा नाव शोधा...' : 'Search GR number or title...'}
          className="input-field pl-9 text-sm"/>
      </div>

      {/* Info box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex gap-3 items-start">
        <span className="text-blue-600 text-xl shrink-0">ℹ️</span>
        <div className="text-sm text-blue-700">
          <p className="font-semibold mb-1">
            {lang === 'mr' ? 'शासन निर्णय (GR) बद्दल' : 'About Government Resolutions (GR)'}
          </p>
          <p className="text-blue-600 text-xs">
            {lang === 'mr'
              ? 'शासन निर्णय म्हणजे महाराष्ट्र सरकारने जारी केलेले अधिकृत आदेश. सर्व GR शोधण्यासाठी GR.maharashtra.gov.in ला भेट द्या.'
              : 'Government Resolutions are official orders issued by the Government of Maharashtra. Visit GR.maharashtra.gov.in to search all GRs.'
            }
          </p>
          <a href="https://gr.maharashtra.gov.in" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 mt-2 text-blue-600 hover:text-blue-800 font-semibold text-xs">
            <FiExternalLink size={11}/> gr.maharashtra.gov.in
          </a>
        </div>
      </div>

      {/* GR Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="text-left px-5 py-3 font-semibold">
                  {lang === 'mr' ? 'GR क्रमांक' : 'GR Number'}
                </th>
                <th className="text-left px-5 py-3 font-semibold">
                  {lang === 'mr' ? 'शासन निर्णय' : 'Government Resolution'}
                </th>
                <th className="text-left px-5 py-3 font-semibold hidden md:table-cell">
                  {lang === 'mr' ? 'विभाग' : 'Department'}
                </th>
                <th className="text-left px-5 py-3 font-semibold hidden md:table-cell">
                  {lang === 'mr' ? 'तारीख' : 'Date'}
                </th>
                <th className="text-center px-5 py-3 font-semibold">
                  {lang === 'mr' ? 'पहा' : 'View'}
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((g, i) => (
                <tr key={g.id} className={`border-b last:border-0 hover:bg-orange-50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                  <td className="px-5 py-4">
                    <span className="font-mono text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded font-semibold">{g.gr_no}</span>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-800 text-sm">{g.title}</p>
                    <p className="text-gray-500 text-xs mt-0.5 line-clamp-2">{g.desc}</p>
                  </td>
                  <td className="px-5 py-4 text-gray-600 text-xs hidden md:table-cell">{g.dept}</td>
                  <td className="px-5 py-4 text-gray-500 text-xs hidden md:table-cell whitespace-nowrap">{g.date}</td>
                  <td className="px-5 py-4 text-center">
                    <a href="https://gr.maharashtra.gov.in" target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 text-xs font-semibold">
                      <FiExternalLink size={12}/> {lang === 'mr' ? 'पहा' : 'View'}
                    </a>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="text-center py-12 text-gray-400">
                  {lang === 'mr' ? 'काहीही सापडले नाही' : 'Nothing found'}
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
const TABS = [
  { key: 'govt',     icon: <FaHandshake/>,  mrLabel: 'शासकीय योजना',     enLabel: 'Govt. Schemes',      color: 'from-green-700 to-green-900' },
  { key: 'programs', icon: <FaBuilding/>,   mrLabel: 'गावातील कार्यक्रम', enLabel: 'Village Programs',   color: 'from-blue-700 to-blue-900' },
  { key: 'gr',       icon: <FaScroll/>,     mrLabel: 'शासन निर्णय (GR)',  enLabel: 'Govt. Resolutions',  color: 'from-purple-700 to-purple-900' },
];

export default function Schemes() {
  const { lang } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'govt';

  const currentTab = TABS.find(t => t.key === activeTab) || TABS[0];
  const label = lang === 'mr' ? currentTab.mrLabel : currentTab.enLabel;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <div className={`bg-gradient-to-r ${currentTab.color} py-12 px-4 transition-all duration-500`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-white/80 text-3xl">{currentTab.icon}</span>
            <h1 className="text-white text-3xl md:text-4xl font-bold">{label}</h1>
          </div>
          <p className="text-white/70 text-sm">
            {lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home'} › {lang === 'mr' ? 'योजना व कार्यक्रम' : 'Schemes & Programs'} › {label}
          </p>
        </div>
      </div>

      {/* Tab bar */}
      <div className="bg-white border-b shadow-sm sticky top-[calc(var(--header-h,0px))] z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto">
            {TABS.map(tab => {
              const isActive = activeTab === tab.key;
              return (
                <button key={tab.key}
                  onClick={() => setSearchParams({ tab: tab.key })}
                  className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold whitespace-nowrap border-b-3 transition-all duration-200 shrink-0 ${isActive
                    ? 'border-orange-500 text-orange-600 bg-orange-50'
                    : 'border-transparent text-gray-600 hover:text-orange-600 hover:bg-gray-50'
                  }`}
                  style={{ borderBottomWidth: isActive ? '3px' : '3px', borderBottomStyle: 'solid', borderBottomColor: isActive ? '#ea580c' : 'transparent' }}>
                  <span className={isActive ? 'text-orange-500' : 'text-gray-400'}>{tab.icon}</span>
                  {lang === 'mr' ? tab.mrLabel : tab.enLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Helpful links row */}
        {activeTab === 'govt' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: lang === 'mr' ? 'PM योजना पोर्टल' : 'PM Schemes Portal', href: 'https://www.india.gov.in/my-government/schemes', icon: '🇮🇳' },
              { label: lang === 'mr' ? 'महाराष्ट्र योजना' : 'Maharashtra Schemes', href: 'https://aaplesarkar.mahaonline.gov.in', icon: '🏛️' },
              { label: lang === 'mr' ? 'e-ग्रामस्वराज' : 'e-GramSwaraj', href: 'https://egramswaraj.gov.in', icon: '💻' },
              { label: lang === 'mr' ? 'MGNREGS' : 'MGNREGS', href: 'https://nrega.nic.in', icon: '⛏️' },
            ].map((link, i) => (
              <a key={i} href={link.href} target="_blank" rel="noopener noreferrer"
                className="card p-4 flex items-center gap-3 hover:-translate-y-1 transition-transform group">
                <span className="text-2xl">{link.icon}</span>
                <span className="text-sm font-medium text-gray-700 group-hover:text-orange-600 transition-colors">{link.label}</span>
                <FiExternalLink className="text-gray-400 group-hover:text-orange-500 ml-auto shrink-0" size={13}/>
              </a>
            ))}
          </div>
        )}

        {activeTab === 'govt'     && <GovtSchemes lang={lang} t={{common:{}, schemes:{}}}/>}
        {activeTab === 'programs' && <VillagePrograms lang={lang}/>}
        {activeTab === 'gr'       && <ShasanNirnay lang={lang}/>}
      </div>
    </div>
  );
}
