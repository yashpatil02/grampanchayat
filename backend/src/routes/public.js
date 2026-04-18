import express from 'express';
import {
  getGrampanchayatInfo, getMembers, getSchemes, getNews, getNewsById,
  getGallery, getDocuments, getAnnouncements, submitComplaint,
  getSuvichar, getSlider, getLeadership, getUpiInfo,
  getDevelopmentWorks, getGpEvents, getAwards, getDistinguishedPersons,
  getEmergencyContacts, getSchools, getAdminDivisions, getAdminOfficers
} from '../controllers/publicController.js';

const router = express.Router();

router.get('/info', getGrampanchayatInfo);
router.get('/members', getMembers);
router.get('/schemes', getSchemes);
router.get('/news', getNews);
router.get('/news/:id', getNewsById);
router.get('/gallery', getGallery);
router.get('/documents', getDocuments);
router.get('/announcements', getAnnouncements);
router.post('/complaints', submitComplaint);
router.get('/suvichar', getSuvichar);
router.get('/slider', getSlider);
router.get('/leadership', getLeadership);
router.get('/upi', getUpiInfo);
router.get('/works', getDevelopmentWorks);
router.get('/events', getGpEvents);
router.get('/awards', getAwards);
router.get('/distinguished', getDistinguishedPersons);
router.get('/emergency-contacts', getEmergencyContacts);
router.get('/schools', getSchools);
router.get('/divisions', getAdminDivisions);
router.get('/officers', getAdminOfficers);

export default router;
