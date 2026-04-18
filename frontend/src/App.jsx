import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';

// Public Layout
import Header from './components/Header';
import Footer from './components/Footer';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Members from './pages/Members';
import Schemes from './pages/Schemes';
import Gallery from './pages/Gallery';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import Documents from './pages/Documents';
import RTI from './pages/RTI';
import Contact from './pages/Contact';
import Events from './pages/Events';
import Awards from './pages/Awards';
import DistinguishedPersons from './pages/DistinguishedPersons';
import Schools from './pages/Schools';
import DevelopmentWorks from './pages/DevelopmentWorks';

// Admin
import AdminLayout from './components/AdminLayout';
import AdminLogin from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import AdminMembers from './pages/admin/AdminMembers';
import AdminNews from './pages/admin/AdminNews';
import AdminSchemes from './pages/admin/AdminSchemes';
import AdminGallery from './pages/admin/AdminGallery';
import AdminDocuments from './pages/admin/AdminDocuments';
import AdminAnnouncements from './pages/admin/AdminAnnouncements';
import AdminComplaints from './pages/admin/AdminComplaints';
import AdminSettings from './pages/admin/AdminSettings';
import AdminSuvichar from './pages/admin/AdminSuvichar';
import AdminSlider from './pages/admin/AdminSlider';
import AdminLeadership from './pages/admin/AdminLeadership';
import AdminPostMaster from './pages/admin/AdminPostMaster';
import AdminUpiInfo from './pages/admin/AdminUpiInfo';
import AdminDevelopmentWork from './pages/admin/AdminDevelopmentWork';
import AdminGpEvents from './pages/admin/AdminGpEvents';
import AdminAwards from './pages/admin/AdminAwards';
import AdminDistinguishedPersons from './pages/admin/AdminDistinguishedPersons';
import AdminEmergencyContacts from './pages/admin/AdminEmergencyContacts';
import AdminSchools from './pages/admin/AdminSchools';
import AdminDivisions from './pages/admin/AdminDivisions';
import AdminOfficers from './pages/admin/AdminOfficers';

function PublicLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header/>
      <main className="flex-1">{children}</main>
      <Footer/>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center h-screen text-gray-400">Loading...</div>;
  if (!admin) return <Navigate to="/admin/login" replace/>;
  return <AdminLayout>{children}</AdminLayout>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<PublicLayout><Home/></PublicLayout>}/>
      <Route path="/about" element={<PublicLayout><About/></PublicLayout>}/>
      <Route path="/members" element={<PublicLayout><Members/></PublicLayout>}/>
      <Route path="/schemes" element={<PublicLayout><Schemes/></PublicLayout>}/>
      <Route path="/gallery" element={<PublicLayout><Gallery/></PublicLayout>}/>
      <Route path="/news" element={<PublicLayout><News/></PublicLayout>}/>
      <Route path="/news/:id" element={<PublicLayout><NewsDetail/></PublicLayout>}/>
      <Route path="/documents" element={<PublicLayout><Documents/></PublicLayout>}/>
      <Route path="/rti" element={<PublicLayout><RTI/></PublicLayout>}/>
      <Route path="/contact" element={<PublicLayout><Contact/></PublicLayout>}/>
      <Route path="/events" element={<PublicLayout><Events/></PublicLayout>}/>
      <Route path="/awards" element={<PublicLayout><Awards/></PublicLayout>}/>
      <Route path="/distinguished" element={<PublicLayout><DistinguishedPersons/></PublicLayout>}/>
      <Route path="/schools" element={<PublicLayout><Schools/></PublicLayout>}/>
      <Route path="/works" element={<PublicLayout><DevelopmentWorks/></PublicLayout>}/>

      {/* Admin routes */}
      <Route path="/admin/login" element={<AdminLogin/>}/>
      <Route path="/admin" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
      <Route path="/admin/members" element={<ProtectedRoute><AdminMembers/></ProtectedRoute>}/>
      <Route path="/admin/news" element={<ProtectedRoute><AdminNews/></ProtectedRoute>}/>
      <Route path="/admin/schemes" element={<ProtectedRoute><AdminSchemes/></ProtectedRoute>}/>
      <Route path="/admin/gallery" element={<ProtectedRoute><AdminGallery/></ProtectedRoute>}/>
      <Route path="/admin/documents" element={<ProtectedRoute><AdminDocuments/></ProtectedRoute>}/>
      <Route path="/admin/announcements" element={<ProtectedRoute><AdminAnnouncements/></ProtectedRoute>}/>
      <Route path="/admin/complaints" element={<ProtectedRoute><AdminComplaints/></ProtectedRoute>}/>
      <Route path="/admin/settings" element={<ProtectedRoute><AdminSettings/></ProtectedRoute>}/>
      <Route path="/admin/suvichar" element={<ProtectedRoute><AdminSuvichar/></ProtectedRoute>}/>
      <Route path="/admin/slider" element={<ProtectedRoute><AdminSlider/></ProtectedRoute>}/>
      <Route path="/admin/leadership" element={<ProtectedRoute><AdminLeadership/></ProtectedRoute>}/>
      <Route path="/admin/posts" element={<ProtectedRoute><AdminPostMaster/></ProtectedRoute>}/>
      <Route path="/admin/upi" element={<ProtectedRoute><AdminUpiInfo/></ProtectedRoute>}/>
      <Route path="/admin/works" element={<ProtectedRoute><AdminDevelopmentWork/></ProtectedRoute>}/>
      <Route path="/admin/events" element={<ProtectedRoute><AdminGpEvents/></ProtectedRoute>}/>
      <Route path="/admin/awards" element={<ProtectedRoute><AdminAwards/></ProtectedRoute>}/>
      <Route path="/admin/distinguished" element={<ProtectedRoute><AdminDistinguishedPersons/></ProtectedRoute>}/>
      <Route path="/admin/emergency-contacts" element={<ProtectedRoute><AdminEmergencyContacts/></ProtectedRoute>}/>
      <Route path="/admin/schools" element={<ProtectedRoute><AdminSchools/></ProtectedRoute>}/>
      <Route path="/admin/divisions" element={<ProtectedRoute><AdminDivisions/></ProtectedRoute>}/>
      <Route path="/admin/officers" element={<ProtectedRoute><AdminOfficers/></ProtectedRoute>}/>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <AppRoutes/>
          <Toaster position="top-right" toastOptions={{ duration: 3000 }}/>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
