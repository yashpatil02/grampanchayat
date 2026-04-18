import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import api from '../utils/api';
import { FiUsers, FiHome, FiMap, FiGrid, FiArrowRight, FiCalendar, FiAlertCircle, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaHandshake, FaLeaf, FaWater, FaRoad } from 'react-icons/fa';

const DEMO_SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80',
    caption_mr: 'सुजलाम सुफलाम शेती',
    caption_en: 'Fertile farmland',
  },
  {
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',
    caption_mr: 'निसर्गरम्य परिसर',
    caption_en: 'Scenic natural surroundings',
  },
  {
    url: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=1920&q=80',
    caption_mr: 'हिरवागार गाव',
    caption_en: 'Lush green village',
  },
  {
    url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80',
    caption_mr: 'ग्रामीण जीवन',
    caption_en: 'Rural life',
  },
];

function StatCard({ icon, value, label, color }) {
  return (
    <div className={`card p-4 md:p-6 text-center border-t-4 ${color} group hover:-translate-y-1 transition-transform duration-300`}>
      <div className="flex justify-center mb-2 text-2xl md:text-4xl text-gray-400 group-hover:scale-110 transition-transform">{icon}</div>
      <div className="text-xl md:text-3xl font-bold text-gray-800 mb-1">{value}</div>
      <div className="text-gray-500 text-xs md:text-sm">{label}</div>
    </div>
  );
}

function NewsCard({ item, lang }) {
  const catColors = { news: 'bg-blue-100 text-blue-700', notice: 'bg-red-100 text-red-700', circular: 'bg-green-100 text-green-700', tender: 'bg-yellow-100 text-yellow-700' };
  return (
    <Link to={`/news/${item.id}`} className="card p-3 md:p-5 flex gap-3 md:gap-4 group hover:-translate-y-1 transition-transform duration-300">
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden shrink-0 bg-gray-100">
        {item.image
          ? <img src={`http://localhost:5000${item.image}`} alt="" className="w-full h-full object-cover" />
          : <div className="w-full h-full flex items-center justify-center text-gray-400"><FiAlertCircle size={28}/></div>
        }
      </div>
      <div className="flex-1 min-w-0">
        <span className={`badge text-xs mb-2 ${catColors[item.category] || 'bg-gray-100 text-gray-600'}`}>{item.category.toUpperCase()}</span>
        <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 group-hover:text-orange-600 transition-colors">
          {lang === 'mr' ? item.title_mr : item.title_en}
        </h3>
        <p className="text-gray-500 text-xs mt-1 flex items-center gap-1">
          <FiCalendar size={11}/> {new Date(item.publishedAt).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN')}
        </p>
      </div>
    </Link>
  );
}

function MemberCard({ member, lang }) {
  return (
    <div className="card p-3 md:p-5 text-center group hover:-translate-y-2 transition-transform duration-300">
      <div className="w-16 h-16 md:w-24 md:h-24 mx-auto rounded-full overflow-hidden mb-2 md:mb-4 border-4 border-orange-100 group-hover:border-orange-400 transition-colors shadow-md">
        {member.photo
          ? <img src={`http://localhost:5000${member.photo}`} alt={member.name_en} className="w-full h-full object-cover"/>
          : <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-2xl font-bold">
              {(lang === 'mr' ? member.name_mr : member.name_en)[0]}
            </div>
        }
      </div>
      <h3 className="font-bold text-gray-800 text-sm">{lang === 'mr' ? member.name_mr : member.name_en}</h3>
      <p className="text-orange-600 text-xs font-semibold mt-1">{lang === 'mr' ? member.post_mr : member.post_en}</p>
      {member.phone && <p className="text-gray-500 text-xs mt-2">{member.phone}</p>}
    </div>
  );
}

export default function Home() {
  const { lang, t } = useLang();
  const [info, setInfo] = useState(null);
  const [members, setMembers] = useState([]);
  const [news, setNews] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [slider, setSlider] = useState([]);
  const [suvichar, setSuvichar] = useState([]);
  const [slideIdx, setSlideIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/info'),
      api.get('/members'),
      api.get('/news?limit=4'),
      api.get('/schemes'),
      api.get('/gallery'),
      api.get('/slider'),
      api.get('/suvichar'),
    ]).then(([infoR, membR, newsR, schemR, gallR, slideR, suvR]) => {
      setInfo(infoR.data);
      setMembers(membR.data.slice(0, 6));
      setNews(newsR.data.news || []);
      setSchemes(schemR.data.slice(0, 3));
      setGallery(gallR.data.slice(0, 8));
      setSlider(slideR.data || []);
      setSuvichar(suvR.data || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const activeSlides = slider.length > 0 ? slider : DEMO_SLIDES;

  useEffect(() => {
    if (activeSlides.length < 2) return;
    const timer = setInterval(() => setSlideIdx(i => (i + 1) % activeSlides.length), 5000);
    return () => clearInterval(timer);
  }, [activeSlides.length]);

  const prevSlide = () => setSlideIdx(i => (i - 1 + activeSlides.length) % activeSlides.length);
  const nextSlide = () => setSlideIdx(i => (i + 1) % activeSlides.length);

  const getSlideUrl = slide =>
    slide.url?.startsWith('http') ? slide.url : `http://localhost:5000${slide.url}`;

  const gp_name = info ? (lang === 'mr' ? info.name_mr : info.name_en) : '';

  const quickLinks = [
    { to: '/schemes', icon: <FaHandshake/>, label: lang === 'mr' ? 'योजना' : 'Schemes', color: 'bg-blue-500' },
    { to: '/documents', icon: <FiHome/>, label: lang === 'mr' ? 'कागदपत्रे' : 'Documents', color: 'bg-green-600' },
    { to: '/news?cat=notice', icon: <FiAlertCircle/>, label: lang === 'mr' ? 'सूचना' : 'Notices', color: 'bg-red-500' },
    { to: '/gallery', icon: <FiGrid/>, label: lang === 'mr' ? 'दालन' : 'Gallery', color: 'bg-purple-500' },
    { to: '/rti', icon: <FaLeaf/>, label: 'RTI', color: 'bg-yellow-600' },
    { to: '/contact', icon: <FaWater/>, label: lang === 'mr' ? 'संपर्क' : 'Contact', color: 'bg-teal-600' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[55vh] md:min-h-[70vh] flex items-center overflow-hidden">
        {/* Background: dark fallback */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-blue-900 to-green-900"/>

        {/* Crossfade slides */}
        {activeSlides.map((slide, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-1000 ${i === slideIdx ? 'opacity-100' : 'opacity-0'}`}>
            <img
              src={getSlideUrl(slide)}
              alt=""
              className="w-full h-full object-cover"
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}

        {/* Dark overlay */}
        <div className="absolute inset-0 hero-gradient"/>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-20 w-full">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-8 md:h-12 bg-orange-500 rounded"/>
              <span className="text-orange-300 font-semibold text-sm md:text-lg">{t.hero.welcome}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white mb-3 leading-tight">{gp_name}</h1>
            <p className="text-base md:text-2xl text-orange-300 font-semibold mb-2">{t.hero.tagline}</p>
            <p className="text-gray-300 text-sm md:text-lg mb-4 md:mb-8 line-clamp-2 md:line-clamp-none">{t.hero.subTagline}</p>
            {info && (
              <p className="text-gray-200 text-xs md:text-sm mb-5 md:mb-8">
                {lang === 'mr'
                  ? `${info.taluka_mr} तालुका | ${info.district_mr} जिल्हा | ${info.state_mr}`
                  : `Taluka ${info.taluka_en} | Dist. ${info.district_en} | ${info.state_en}`
                }
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              <Link to="/about" className="btn-primary flex items-center gap-2 text-sm px-4 py-2">
                {t.hero.learnMore} <FiArrowRight size={14}/>
              </Link>
              <Link to="/contact" className="btn-secondary flex items-center gap-2 text-sm px-4 py-2">
                {t.hero.contactUs}
              </Link>
            </div>
          </div>
        </div>

        {/* Prev / Next arrows */}
        {activeSlides.length > 1 && (
          <>
            <button onClick={prevSlide}
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 bg-black/30 hover:bg-black/60 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-colors">
              <FiChevronLeft size={22}/>
            </button>
            <button onClick={nextSlide}
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 bg-black/30 hover:bg-black/60 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-colors">
              <FiChevronRight size={22}/>
            </button>
          </>
        )}

        {/* Dots */}
        {activeSlides.length > 1 && (
          <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {activeSlides.map((_, i) => (
              <button key={i} onClick={() => setSlideIdx(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === slideIdx ? 'bg-orange-400 w-6' : 'bg-white/60 w-2'}`}/>
            ))}
          </div>
        )}

        {/* Wave shape */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg">
            <path fill="#f8fafc" d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z"/>
          </svg>
        </div>
      </section>

      {/* Suvichar Strip */}
      {suvichar.length > 0 && (
        <div className="bg-gradient-to-r from-orange-600 to-orange-500 py-3 px-4">
          <div className="max-w-7xl mx-auto flex items-center gap-3">
            <span className="text-white font-bold text-2xl font-serif shrink-0">"</span>
            <p className="text-white text-sm font-medium text-center flex-1">
              {suvichar[Math.floor(Date.now() / 86400000) % suvichar.length]?.text}
            </p>
            <span className="text-white font-bold text-2xl font-serif shrink-0">"</span>
          </div>
        </div>
      )}

      {/* Quick Links */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {quickLinks.map(ql => (
            <Link key={ql.to} to={ql.to}
              className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className={`${ql.color} text-white w-12 h-12 rounded-full flex items-center justify-center text-xl group-hover:scale-110 transition-transform`}>{ql.icon}</div>
              <span className="text-xs font-semibold text-gray-700 text-center leading-tight">{ql.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Statistics */}
      {info && (
        <section className="bg-gradient-to-r from-orange-50 to-orange-100 py-8 md:py-14">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-6 md:mb-10">
              <h2 className="section-title">{t.home.statistics}</h2>
              <div className="w-20 h-1 bg-orange-500 mx-auto mt-2"/>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
              {info.total_population && <StatCard icon={<FiUsers/>} value={info.total_population.toLocaleString()} label={t.home.population} color="border-orange-500"/>}
              {info.total_households && <StatCard icon={<FiHome/>} value={info.total_households.toLocaleString()} label={t.home.households} color="border-green-500"/>}
              {info.total_area && <StatCard icon={<FiMap/>} value={info.total_area} label={t.home.area} color="border-blue-500"/>}
              <StatCard icon={<FiGrid/>} value="9" label={t.home.wardCount} color="border-purple-500"/>
            </div>
          </div>
        </section>
      )}

      {/* Chief Members */}
      {members.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-8 md:py-14">
          <div className="text-center mb-6 md:mb-10">
            <p className="section-subtitle">{t.home.chiefOfficials}</p>
            <h2 className="section-title">{t.home.committeeName}</h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto mt-2"/>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-5">
            {members.map(m => <MemberCard key={m.id} member={m} lang={lang}/>)}
          </div>
          <div className="text-center mt-8">
            <Link to="/members" className="btn-primary inline-flex items-center gap-2">
              {t.common.viewAll} <FiArrowRight/>
            </Link>
          </div>
        </section>
      )}

      {/* Schemes */}
      {schemes.length > 0 && (
        <section className="bg-blue-900 py-8 md:py-14">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <p className="text-blue-300 font-semibold text-lg mb-1">{t.home.importantSchemes}</p>
              <h2 className="text-white text-3xl font-bold">{t.schemes.title}</h2>
              <div className="w-20 h-1 bg-orange-500 mx-auto mt-2"/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {schemes.map(s => (
                <div key={s.id} className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-6 text-white hover:bg-white/20 transition-colors group">
                  <span className={`badge text-xs mb-3 ${s.category === 'central' ? 'bg-orange-500' : s.category === 'state' ? 'bg-green-600' : 'bg-blue-500'}`}>
                    {lang === 'mr' ? (s.category === 'central' ? 'केंद्र' : s.category === 'state' ? 'राज्य' : 'स्थानिक') : s.category.toUpperCase()}
                  </span>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-orange-300 transition-colors">
                    {lang === 'mr' ? s.title_mr : s.title_en}
                  </h3>
                  <p className="text-blue-200 text-sm line-clamp-3">
                    {lang === 'mr' ? s.description_mr : s.description_en}
                  </p>
                  {s.amount && <p className="mt-3 text-orange-300 font-semibold text-sm">💰 {s.amount}</p>}
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/schemes" className="btn-secondary inline-flex items-center gap-2">
                {t.common.viewAll} <FiArrowRight/>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Latest News */}
      {news.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-8 md:py-14">
          <div className="text-center mb-6 md:mb-10">
            <p className="section-subtitle">{t.home.latestNews}</p>
            <h2 className="section-title">{t.news.title}</h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto mt-2"/>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {news.map(item => <NewsCard key={item.id} item={item} lang={lang}/>)}
          </div>
          <div className="text-center mt-8">
            <Link to="/news" className="btn-primary inline-flex items-center gap-2">
              {t.common.viewAll} <FiArrowRight/>
            </Link>
          </div>
        </section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="bg-gray-100 py-8 md:py-14">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <p className="section-subtitle">{t.home.galleryTitle}</p>
              <h2 className="section-title">{t.gallery.title}</h2>
              <div className="w-20 h-1 bg-orange-500 mx-auto mt-2"/>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {gallery.map(item => (
                <div key={item.id} className="relative overflow-hidden rounded-xl shadow-md group aspect-square bg-gray-200">
                  <img src={`http://localhost:5000${item.image}`} alt={item.title_en}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end">
                    <p className="text-white text-sm font-semibold p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      {lang === 'mr' ? item.title_mr : item.title_en}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/gallery" className="btn-primary inline-flex items-center gap-2">
                {t.common.viewAll} <FiArrowRight/>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Development works banner */}
      <section className="bg-gradient-to-r from-green-700 to-green-900 py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">
            {lang === 'mr' ? 'विकासाच्या दिशेने' : 'Towards Development'}
          </h2>
          <p className="text-green-200 text-lg mb-8">
            {lang === 'mr'
              ? 'रस्ते, पाणी, शिक्षण आणि आरोग्य - चौफेर विकास'
              : 'Roads, Water, Education & Health - All-round Development'
            }
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <FaRoad size={32}/>, label: lang === 'mr' ? 'रस्ते' : 'Roads' },
              { icon: <FaWater size={32}/>, label: lang === 'mr' ? 'पाणीपुरवठा' : 'Water' },
              { icon: <FaLeaf size={32}/>, label: lang === 'mr' ? 'पर्यावरण' : 'Environment' },
              { icon: <FaHandshake size={32}/>, label: lang === 'mr' ? 'सहकार' : 'Cooperation' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-2 opacity-90 hover:opacity-100 hover:-translate-y-1 transition-all">
                <div className="text-green-300">{item.icon}</div>
                <span className="text-white font-semibold">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
