import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import * as admin from '../controllers/adminController.js';
import { login, getProfile, changePassword } from '../controllers/authController.js';

const router = express.Router();

// Auth
router.post('/auth/login', login);
router.get('/auth/profile', authMiddleware, getProfile);
router.put('/auth/password', authMiddleware, changePassword);

// Dashboard
router.get('/dashboard/stats', authMiddleware, admin.getDashboardStats);

// Info
router.post('/info', authMiddleware, upload.fields([{ name: 'hero_image' }, { name: 'logo' }]), admin.upsertInfo);

// Members
router.get('/members', authMiddleware, admin.getMembers);
router.post('/members', authMiddleware, upload.single('photo'), admin.createMember);
router.put('/members/:id', authMiddleware, upload.single('photo'), admin.updateMember);
router.delete('/members/:id', authMiddleware, admin.deleteMember);

// Schemes
router.get('/schemes', authMiddleware, admin.getSchemes);
router.post('/schemes', authMiddleware, upload.fields([{ name: 'image' }, { name: 'file' }]), admin.createScheme);
router.put('/schemes/:id', authMiddleware, upload.fields([{ name: 'image' }, { name: 'file' }]), admin.updateScheme);
router.delete('/schemes/:id', authMiddleware, admin.deleteScheme);

// News
router.get('/news', authMiddleware, admin.getNewsAdmin);
router.post('/news', authMiddleware, upload.fields([{ name: 'image' }, { name: 'file' }]), admin.createNews);
router.put('/news/:id', authMiddleware, upload.fields([{ name: 'image' }, { name: 'file' }]), admin.updateNews);
router.delete('/news/:id', authMiddleware, admin.deleteNews);

// Gallery
router.get('/gallery', authMiddleware, admin.getGalleryAdmin);
router.post('/gallery', authMiddleware, upload.single('image'), admin.createGallery);
router.delete('/gallery/:id', authMiddleware, admin.deleteGallery);

// Documents
router.get('/documents', authMiddleware, admin.getDocumentsAdmin);
router.post('/documents', authMiddleware, upload.single('file'), admin.createDocument);
router.delete('/documents/:id', authMiddleware, admin.deleteDocument);

// Announcements
router.get('/announcements', authMiddleware, admin.getAnnouncementsAdmin);
router.post('/announcements', authMiddleware, admin.createAnnouncement);
router.put('/announcements/:id', authMiddleware, admin.updateAnnouncement);
router.delete('/announcements/:id', authMiddleware, admin.deleteAnnouncement);

// Complaints
router.get('/complaints', authMiddleware, admin.getComplaints);
router.put('/complaints/:id', authMiddleware, admin.updateComplaint);

// Suvichar
router.get('/suvichar', authMiddleware, admin.getSuvichar);
router.post('/suvichar', authMiddleware, admin.createSuvichar);
router.put('/suvichar/:id', authMiddleware, admin.updateSuvichar);
router.delete('/suvichar/:id', authMiddleware, admin.deleteSuvichar);

// Slider
router.get('/slider', authMiddleware, admin.getSlider);
router.post('/slider', authMiddleware, upload.single('file'), admin.createSlider);
router.put('/slider/:id', authMiddleware, upload.single('file'), admin.updateSlider);
router.delete('/slider/:id', authMiddleware, admin.deleteSlider);

// Leadership
router.get('/leadership', authMiddleware, admin.getLeadership);
router.post('/leadership', authMiddleware, upload.single('photo'), admin.createLeadership);
router.put('/leadership/:id', authMiddleware, upload.single('photo'), admin.updateLeadership);
router.delete('/leadership/:id', authMiddleware, admin.deleteLeadership);

// UPI Info
router.get('/upi', authMiddleware, admin.getUpiInfo);
router.post('/upi', authMiddleware, admin.upsertUpiInfo);

// Post Master
router.get('/posts', authMiddleware, admin.getPostMaster);
router.post('/posts', authMiddleware, admin.createPostMaster);
router.put('/posts/:id', authMiddleware, admin.updatePostMaster);
router.delete('/posts/:id', authMiddleware, admin.deletePostMaster);

// Development Works
router.get('/works', authMiddleware, admin.getDevelopmentWorks);
router.post('/works', authMiddleware, admin.createDevelopmentWork);
router.put('/works/:id', authMiddleware, admin.updateDevelopmentWork);
router.delete('/works/:id', authMiddleware, admin.deleteDevelopmentWork);

// GP Events
router.get('/events', authMiddleware, admin.getGpEvents);
router.post('/events', authMiddleware, upload.single('image'), admin.createGpEvent);
router.put('/events/:id', authMiddleware, upload.single('image'), admin.updateGpEvent);
router.delete('/events/:id', authMiddleware, admin.deleteGpEvent);

// Awards
router.get('/awards', authMiddleware, admin.getAwards);
router.post('/awards', authMiddleware, upload.single('image'), admin.createAward);
router.put('/awards/:id', authMiddleware, upload.single('image'), admin.updateAward);
router.delete('/awards/:id', authMiddleware, admin.deleteAward);

// Distinguished Persons
router.get('/distinguished', authMiddleware, admin.getDistinguishedPersons);
router.post('/distinguished', authMiddleware, upload.single('photo'), admin.createDistinguishedPerson);
router.put('/distinguished/:id', authMiddleware, upload.single('photo'), admin.updateDistinguishedPerson);
router.delete('/distinguished/:id', authMiddleware, admin.deleteDistinguishedPerson);

// Emergency Contacts
router.get('/emergency-contacts', authMiddleware, admin.getEmergencyContacts);
router.post('/emergency-contacts', authMiddleware, admin.createEmergencyContact);
router.put('/emergency-contacts/:id', authMiddleware, admin.updateEmergencyContact);
router.delete('/emergency-contacts/:id', authMiddleware, admin.deleteEmergencyContact);

// Schools
router.get('/schools', authMiddleware, admin.getSchools);
router.post('/schools', authMiddleware, upload.fields([{ name: 'principal_photo' }, { name: 'school_photo' }]), admin.createSchool);
router.put('/schools/:id', authMiddleware, upload.fields([{ name: 'principal_photo' }, { name: 'school_photo' }]), admin.updateSchool);
router.delete('/schools/:id', authMiddleware, admin.deleteSchool);

// Admin Divisions
router.get('/divisions', authMiddleware, admin.getAdminDivisions);
router.post('/divisions', authMiddleware, admin.createAdminDivision);
router.put('/divisions/:id', authMiddleware, admin.updateAdminDivision);
router.delete('/divisions/:id', authMiddleware, admin.deleteAdminDivision);

// Admin Officers
router.get('/officers', authMiddleware, admin.getAdminOfficers);
router.post('/officers', authMiddleware, upload.single('photo'), admin.createAdminOfficer);
router.put('/officers/:id', authMiddleware, upload.single('photo'), admin.updateAdminOfficer);
router.delete('/officers/:id', authMiddleware, admin.deleteAdminOfficer);

export default router;
