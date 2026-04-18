import { useLang } from '../context/LanguageContext';
import { FiFileText, FiUser, FiClock, FiDollarSign, FiAlertCircle } from 'react-icons/fi';

export default function RTI() {
  const { lang, t } = useLang();

  const steps = lang === 'mr' ? [
    'अर्ज विहित नमुन्यात लिहा किंवा ऑनलाईन अर्ज करा',
    '₹10 शुल्क (IPO / डिमांड ड्राफ्ट / कॅश) जमा करा',
    'जन माहिती अधिकाऱ्यांना अर्ज सादर करा',
    '३० दिवसांत माहिती मिळेल',
    'जीवन-मृत्यूशी संबंधित असल्यास ४८ तासांत',
  ] : [
    'Write application in prescribed format or apply online',
    'Pay ₹10 fee (IPO / Demand Draft / Cash)',
    'Submit application to Public Information Officer',
    'Information will be received within 30 days',
    'For life and death related matters within 48 hours',
  ];

  const exemptions = lang === 'mr' ? [
    'राष्ट्रीय सुरक्षाशी संबंधित माहिती',
    'व्यक्तिगत गोपनीयतेशी संबंधित माहिती',
    'न्यायालयीन कार्यवाहीशी संबंधित माहिती',
    'व्यावसायिक गोपनीय माहिती',
  ] : [
    'Information related to national security',
    'Information related to personal privacy',
    'Information related to court proceedings',
    'Commercially confidential information',
  ];

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-teal-900 to-teal-700 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-3xl md:text-4xl font-bold">{t.rti.title}</h1>
          <p className="text-teal-200 mt-2">{t.rti.subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* What is RTI */}
          <div className="card p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FiFileText className="text-orange-600"/> {lang === 'mr' ? 'माहितीचा अधिकार म्हणजे काय?' : 'What is RTI?'}
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {lang === 'mr'
                ? 'माहितीचा अधिकार अधिनियम, २००५ अंतर्गत प्रत्येक भारतीय नागरिकाला शासकीय यंत्रणाकडून माहिती मिळविण्याचा अधिकार आहे. ग्रामपंचायत एक सार्वजनिक प्राधिकरण असल्याने, नागरिक ग्रामपंचायतीकडून कोणतीही माहिती मागू शकतात.'
                : 'Under the Right to Information Act, 2005, every Indian citizen has the right to obtain information from government machinery. As Grampanchayat is a public authority, citizens can request any information from the Grampanchayat.'
              }
            </p>
          </div>

          {/* How to Apply */}
          <div className="card p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <FiClock className="text-orange-600"/> {t.rti.howToApply}
            </h2>
            <div className="space-y-4">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">{i + 1}</div>
                  <p className="text-gray-700 mt-1">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Fee & Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-6 border-l-4 border-green-500">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><FiDollarSign className="text-green-600"/> {t.rti.fee}</h3>
              <ul className="text-gray-600 text-sm space-y-2">
                <li>• {lang === 'mr' ? 'अर्ज शुल्क: ₹१०' : 'Application fee: ₹10'}</li>
                <li>• {lang === 'mr' ? 'प्रत्येक पानासाठी: ₹२' : 'Per page: ₹2'}</li>
                <li>• {lang === 'mr' ? 'BPL नागरिकांसाठी: मुफ्त' : 'For BPL citizens: Free'}</li>
              </ul>
            </div>
            <div className="card p-6 border-l-4 border-blue-500">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><FiClock className="text-blue-600"/> {t.rti.timeLimit}</h3>
              <ul className="text-gray-600 text-sm space-y-2">
                <li>• {lang === 'mr' ? 'सामान्य: ३० दिवस' : 'Normal: 30 days'}</li>
                <li>• {lang === 'mr' ? 'जीवन-मृत्यू: ४८ तास' : 'Life & death: 48 hours'}</li>
                <li>• {lang === 'mr' ? 'तृतीय पक्ष: ४० दिवस' : 'Third party: 40 days'}</li>
              </ul>
            </div>
          </div>

          {/* Exemptions */}
          <div className="card p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FiAlertCircle className="text-red-500"/> {t.rti.exemptions}
            </h2>
            <ul className="space-y-3">
              {exemptions.map((item, i) => (
                <li key={i} className="flex gap-2 text-gray-600">
                  <span className="text-red-500 shrink-0 mt-0.5">✗</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* PIO Details */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4 text-lg border-b pb-2">{t.rti.officer}</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="font-semibold text-gray-800">{lang === 'mr' ? 'श्री. महेश गायकवाड' : 'Shri. Mahesh Gaikwad'}</p>
              <p>{lang === 'mr' ? 'ग्रामसेवक, कापशी ग्रामपंचायत' : 'Gramsevak, Kapshi Grampanchayat'}</p>
              <p>07258-222111</p>
              <p>kapshi.gp@maharashtra.gov.in</p>
            </div>
          </div>

          {/* Appeal Officer */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4 text-lg border-b pb-2">{t.rti.appealOfficer}</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="font-semibold text-gray-800">{lang === 'mr' ? 'तहसीलदार, कारंजा' : 'Tehsildar, Karanja'}</p>
              <p>{lang === 'mr' ? 'तालुका कार्यालय, कारंजा' : 'Taluka Office, Karanja'}</p>
            </div>
          </div>

          {/* Online RTI */}
          <div className="card p-6 bg-orange-50 border border-orange-200">
            <h3 className="font-bold text-orange-800 mb-3">{lang === 'mr' ? 'ऑनलाइन RTI' : 'Online RTI'}</h3>
            <p className="text-orange-700 text-sm mb-4">
              {lang === 'mr' ? 'rtionline.gov.in वर जाऊन ऑनलाइन अर्ज करा' : 'Apply online at rtionline.gov.in'}
            </p>
            <a href="https://rtionline.gov.in" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm py-2 block text-center">
              rtionline.gov.in
            </a>
          </div>

          {/* Download form */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">{lang === 'mr' ? 'अर्ज नमुना' : 'Application Form'}</h3>
            <Link to="/documents?cat=rti" className="btn-secondary text-sm py-2 block text-center">
              {t.common.download} Form
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
