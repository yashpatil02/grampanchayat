import { API_BASE } from '../utils/config';
import { useState, useEffect } from 'react';
import { useLang } from '../context/LanguageContext';
import api from '../utils/api';
import { FiTarget, FiEye, FiCheckCircle, FiPhone } from 'react-icons/fi';
import { FaBuilding, FaUsers, FaRoad, FaTree, FaFacebook, FaInstagram } from 'react-icons/fa';

export default function About() {
  const { lang, t } = useLang();
  const [info, setInfo] = useState(null);
  const [leadership, setLeadership] = useState([]);
  const [divisions, setDivisions] = useState([]);
  const [officers, setOfficers] = useState([]);

  useEffect(() => {
    api.get('/info').then(r => setInfo(r.data)).catch(() => {});
    api.get('/leadership').then(r => setLeadership(r.data)).catch(() => {});
    api.get('/divisions').then(r => setDivisions(r.data)).catch(() => {});
    api.get('/officers').then(r => setOfficers(r.data)).catch(() => {});
  }, []);

  const functions = [
    { icon: <FaRoad/>, mr: 'रस्ते व पायाभूत सुविधांचा विकास', en: 'Development of roads and infrastructure' },
    { icon: <FaTree/>, mr: 'स्वच्छता व पर्यावरण संरक्षण', en: 'Sanitation and environmental protection' },
    { icon: <FaUsers/>, mr: 'शिक्षण व आरोग्य सेवा', en: 'Education and healthcare services' },
    { icon: <FaBuilding/>, mr: 'कर आकारणी व संकलन', en: 'Tax assessment and collection' },
    { icon: <FiCheckCircle/>, mr: 'जन्म-मृत्यू नोंदणी', en: 'Birth and death registration' },
    { icon: <FiCheckCircle/>, mr: 'शासकीय योजनांची अंमलबजावणी', en: 'Implementation of government schemes' },
    { icon: <FiCheckCircle/>, mr: 'पाणीपुरवठा व्यवस्थापन', en: 'Water supply management' },
    { icon: <FiCheckCircle/>, mr: 'ग्रामपंचायत मालमत्तेचे व्यवस्थापन', en: 'Management of Grampanchayat property' },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-3xl md:text-4xl font-bold">{t.about.title}</h1>
          <p className="text-blue-200 mt-2 text-sm">
            {lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home'} › {t.about.title}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-12">
        {/* Info Grid */}
        {info && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8 mb-8 md:mb-12">
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <FaBuilding className="text-orange-600"/> {lang === 'mr' ? 'ग्रामपंचायत माहिती' : 'Grampanchayat Info'}
              </h2>
              <div className="space-y-3">
                {[
                  { label: lang === 'mr' ? 'ग्रामपंचायत नाव' : 'GP Name', value: lang === 'mr' ? info.name_mr : info.name_en },
                  { label: t.about.taluka, value: lang === 'mr' ? info.taluka_mr : info.taluka_en },
                  { label: t.about.district, value: lang === 'mr' ? info.district_mr : info.district_en },
                  { label: t.about.state, value: lang === 'mr' ? info.state_mr : info.state_en },
                  { label: t.about.pincode, value: info.pincode },
                  { label: t.about.established, value: info.established_year },
                  { label: lang === 'mr' ? 'डिजिटल GP आयडी' : 'Digital GP ID', value: info.digital_gp_id },
                  { label: t.home.population, value: info.total_population?.toLocaleString() },
                  { label: t.home.households, value: info.total_households?.toLocaleString() },
                  { label: lang === 'mr' ? 'एकूण मतदार' : 'Total Voters', value: info.total_voters?.toLocaleString() },
                  { label: lang === 'mr' ? 'पुरुष मतदार' : 'Male Voters', value: info.male_voters?.toLocaleString() },
                  { label: lang === 'mr' ? 'स्त्री मतदार' : 'Female Voters', value: info.female_voters?.toLocaleString() },
                  { label: lang === 'mr' ? 'वॉर्ड संख्या' : 'Ward Count', value: info.ward_count },
                  { label: lang === 'mr' ? 'मिळकत संख्या' : 'Properties', value: info.total_property?.toLocaleString() },
                  { label: t.home.area, value: info.total_area },
                ].filter(item => item.value).map(item => (
                  <div key={item.label} className="flex border-b border-gray-100 pb-2.5">
                    <span className="font-semibold text-gray-600 w-44 shrink-0 text-sm">{item.label}</span>
                    <span className="text-gray-800 text-sm">{item.value}</span>
                  </div>
                ))}
                {/* Contact & social */}
                <div className="flex gap-3 pt-2 flex-wrap">
                  {info.phone && <a href={`tel:${info.phone}`} className="flex items-center gap-1.5 text-orange-600 text-sm font-medium hover:underline"><FiPhone size={14}/>{info.phone}</a>}
                  {info.facebook_link && <a href={info.facebook_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-blue-600 text-sm font-medium hover:underline"><FaFacebook size={14}/>Facebook</a>}
                  {info.instagram_link && <a href={info.instagram_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-pink-600 text-sm font-medium hover:underline"><FaInstagram size={14}/>Instagram</a>}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Vision */}
              <div className="card p-6 border-l-4 border-orange-500">
                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <FiEye className="text-orange-600"/> {t.about.vision}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {lang === 'mr'
                    ? 'स्वच्छ, समृद्ध आणि विकसित गाव निर्माण करणे. प्रत्येक नागरिकाला मूलभूत सुविधा पुरवून त्यांचे जीवनमान उंचावणे.'
                    : 'To create a clean, prosperous and developed village. To improve the standard of living of every citizen by providing basic facilities.'
                  }
                </p>
              </div>

              {/* Mission */}
              <div className="card p-6 border-l-4 border-green-600">
                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <FiTarget className="text-green-600"/> {t.about.mission}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {lang === 'mr'
                    ? 'ग्रामपंचायतीची शासन व्यवस्था पारदर्शक, जबाबदार आणि प्रभावी बनविणे. शासकीय योजनांचा लाभ प्रत्येक घटकापर्यंत पोहोचविणे.'
                    : 'To make the governance of Grampanchayat transparent, accountable and effective. To reach the benefits of government schemes to every section.'
                  }
                </p>
              </div>

              {/* History */}
              <div className="card p-6 border-l-4 border-blue-600">
                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <FaBuilding className="text-blue-600"/> {t.about.history}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {lang === 'mr'
                    ? `${info.name_mr} ची स्थापना ${info.established_year || '१९६२'} मध्ये झाली. तेव्हापासून ग्रामपंचायत गावाच्या विकासासाठी अखंडपणे कार्यरत आहे.`
                    : `${info.name_en} was established in ${info.established_year || '1962'}. Since then, the Grampanchayat has been continuously working for the development of the village.`
                  }
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Functions */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="section-title">{t.about.functions}</h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto mt-2"/>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {functions.map((fn, i) => (
              <div key={i} className="card p-5 flex gap-3 items-start hover:-translate-y-1 transition-transform">
                <div className="text-orange-500 shrink-0 mt-0.5 text-xl">{fn.icon}</div>
                <p className="text-gray-700 text-sm">{lang === 'mr' ? fn.mr : fn.en}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership */}
        {leadership.length > 0 && (
          <div className="mb-12">
            <div className="text-center mb-8">
              <h2 className="section-title">{lang === 'mr' ? 'राज्य व जिल्हा स्तरावरील प्रमुख पदाधिकारी' : 'State & District Level Officials'}</h2>
              <div className="w-20 h-1 bg-blue-600 mx-auto mt-2"/>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
              {leadership.map(leader => (
                <div key={leader.id} className="card p-4 text-center hover:-translate-y-1 transition-transform">
                  <div className="w-20 h-20 mx-auto rounded-full overflow-hidden mb-3 border-3 border-blue-100 shadow">
                    {leader.photo
                      ? <img src={`${API_BASE}${leader.photo}`} alt={leader.name} className="w-full h-full object-cover"/>
                      : <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xl font-bold">{leader.name[0]}</div>
                    }
                  </div>
                  <h3 className="font-bold text-gray-800 text-sm">{leader.name}</h3>
                  <p className="text-blue-600 text-xs font-semibold mt-1">{leader.post}</p>
                  {leader.constituency && <p className="text-gray-500 text-xs mt-0.5">{leader.constituency}</p>}
                  {leader.phone && <p className="text-gray-400 text-xs mt-1 flex items-center justify-center gap-1"><FiPhone size={10}/>{leader.phone}</p>}
                  <span className={`badge text-xs mt-2 ${leader.level === 'state' ? 'bg-orange-100 text-orange-700' : leader.level === 'district' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                    {leader.level === 'state' ? 'राज्य' : leader.level === 'district' ? 'जिल्हा' : 'तालुका'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Admin Officers */}
        {officers.length > 0 && (
          <div className="mb-12">
            <div className="text-center mb-8">
              <h2 className="section-title">{lang === 'mr' ? 'प्रशासकीय अधिकारी' : 'Administrative Officers'}</h2>
              <div className="w-20 h-1 bg-orange-500 mx-auto mt-2"/>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
              {officers.map(officer => (
                <div key={officer.id} className="card p-4 text-center hover:-translate-y-1 transition-transform">
                  <div className="w-20 h-20 mx-auto rounded-full overflow-hidden mb-3 border-2 border-orange-100 shadow">
                    {officer.photo
                      ? <img src={`${API_BASE}${API_BASE}/${officer.photo}`} alt={officer.name} className="w-full h-full object-cover"/>
                      : <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xl font-bold">{officer.name?.[0]}</div>
                    }
                  </div>
                  <h3 className="font-bold text-gray-800 text-sm">{officer.name}</h3>
                  {officer.department && <p className="text-gray-500 text-xs mt-0.5">{officer.department}</p>}
                  {officer.mobile && (
                    <a href={`tel:${officer.mobile}`} className="text-gray-400 text-xs mt-1 flex items-center justify-center gap-1 hover:text-orange-600">
                      <FiPhone size={10}/>{officer.mobile}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Admin Divisions */}
        {divisions.length > 0 && (
          <div>
            <div className="text-center mb-8">
              <h2 className="section-title">{lang === 'mr' ? 'प्रशासकीय विभागणी (गट व गण)' : 'Administrative Divisions'}</h2>
              <div className="w-20 h-1 bg-green-600 mx-auto mt-2"/>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{lang === 'mr' ? 'ग्रामपंचायत गट नाव' : 'GP Gat Name'}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{lang === 'mr' ? 'पंचायत समिती गण १' : 'Panchayat Samiti Gan 1'}</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">{lang === 'mr' ? 'पंचायत समिती गण २' : 'Panchayat Samiti Gan 2'}</th>
                  </tr>
                </thead>
                <tbody>
                  {divisions.map(d => (
                    <tr key={d.id} className="border-b last:border-0 hover:bg-gray-50">
                      <td className="px-5 py-3 font-medium text-gray-800">{d.gat_name}</td>
                      <td className="px-5 py-3 text-gray-600">{d.gan1 || '-'}</td>
                      <td className="px-5 py-3 text-gray-600">{d.gan2 || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
