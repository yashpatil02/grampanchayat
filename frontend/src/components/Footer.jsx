import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaYoutube, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const { lang, t } = useLang();
  const year = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/members', label: t.nav.members },
    { to: '/schemes', label: t.nav.schemes },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/news', label: t.nav.news },
    { to: '/documents', label: t.nav.documents },
    { to: '/rti', label: t.nav.rti },
    { to: '/contact', label: t.nav.contact },
  ];

  const govLinks = [
    { href: 'https://maharashtra.gov.in', label: lang === 'mr' ? 'महाराष्ट्र शासन' : 'Govt. of Maharashtra' },
    { href: 'https://rdprd.gov.in', label: lang === 'mr' ? 'ग्रामविकास विभाग' : 'Rural Development Dept.' },
    { href: 'https://egramswaraj.gov.in', label: 'e-Gram Swaraj' },
    { href: 'https://pgrs.in', label: lang === 'mr' ? 'तक्रार निवारण' : 'Grievance Portal' },
    { href: 'https://mahaabhilekh.maharashtra.gov.in', label: lang === 'mr' ? 'महा अभिलेख' : 'Maha Abhilekh' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">GP</span>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg leading-tight">
                {lang === 'mr' ? 'ग्रामपंचायत' : 'Grampanchayat'}
              </h3>
              <p className="text-gray-400 text-xs">{lang === 'mr' ? 'महाराष्ट्र' : 'Maharashtra'}</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            {lang === 'mr'
              ? 'स्वच्छ, समृद्ध आणि विकसित गावासाठी वचनबद्ध ग्रामपंचायत.'
              : 'Committed Grampanchayat for a clean, prosperous and developed village.'
            }
          </p>
          <div className="flex gap-3">
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors"><FaFacebook size={20}/></a>
            <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors"><FaTwitter size={20}/></a>
            <a href="#" className="text-gray-400 hover:text-red-500 transition-colors"><FaYoutube size={20}/></a>
            <a href="#" className="text-gray-400 hover:text-green-400 transition-colors"><FaWhatsapp size={20}/></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold text-base mb-4 border-b border-gray-700 pb-2">{t.footer.quickLinks}</h4>
          <ul className="space-y-2">
            {quickLinks.map(link => (
              <li key={link.to}>
                <Link to={link.to} className="text-gray-400 hover:text-orange-400 text-sm transition-colors flex items-center gap-1">
                  <span className="text-orange-600">›</span> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Gov Links */}
        <div>
          <h4 className="text-white font-semibold text-base mb-4 border-b border-gray-700 pb-2">{t.footer.usefulLinks}</h4>
          <ul className="space-y-2">
            {govLinks.map(link => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer"
                  className="text-gray-400 hover:text-orange-400 text-sm transition-colors flex items-center gap-1">
                  <span className="text-orange-600">›</span> {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold text-base mb-4 border-b border-gray-700 pb-2">{t.common.address}</h4>
          <div className="space-y-3 text-sm text-gray-400">
            <div className="flex gap-2">
              <FiMapPin className="text-orange-500 shrink-0 mt-0.5" size={16}/>
              <span>{lang === 'mr' ? 'कापशी, तालुका कारंजा, जिल्हा वाशिम, महाराष्ट्र - ४४४१०५' : 'Kapshi, Taluka Karanja, Dist. Washim, Maharashtra - 444105'}</span>
            </div>
            <div className="flex gap-2 items-center">
              <FiPhone className="text-orange-500 shrink-0" size={16}/>
              <a href="tel:07258222111" className="hover:text-white transition-colors">07258-222111</a>
            </div>
            <div className="flex gap-2 items-center">
              <FiMail className="text-orange-500 shrink-0" size={16}/>
              <a href="mailto:kapshi.gp@maharashtra.gov.in" className="hover:text-white transition-colors text-xs break-all">kapshi.gp@maharashtra.gov.in</a>
            </div>
          </div>
          <div className="mt-4 p-3 bg-gray-800 rounded-lg text-xs text-gray-400">
            <p className="font-semibold text-gray-300 mb-1">{lang === 'mr' ? 'कार्यालयीन वेळ' : 'Office Hours'}</p>
            <p>{lang === 'mr' ? 'सोम - शनि: सकाळी ९:३० - संध्याकाळी ५:३०' : 'Mon - Sat: 9:30 AM - 5:30 PM'}</p>
            <p className="text-red-400 mt-1">{lang === 'mr' ? 'रविवार: बंद' : 'Sunday: Closed'}</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© {year} {lang === 'mr' ? 'ग्रामपंचायत, महाराष्ट्र' : 'Grampanchayat, Maharashtra'}. {t.footer.rights}.</p>
          <p>{t.footer.designed}</p>
        </div>
      </div>
    </footer>
  );
}
