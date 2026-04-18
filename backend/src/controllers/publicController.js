import prisma from '../utils/prisma.js';

export const getGrampanchayatInfo = async (req, res) => {
  try {
    const info = await prisma.grampanchayatInfo.findFirst();
    res.json(info);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getMembers = async (req, res) => {
  try {
    const { category } = req.query;
    const where = { isActive: true };
    if (category) where.category = category;
    const members = await prisma.member.findMany({ where, orderBy: { order: 'asc' } });
    res.json(members);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getSchemes = async (req, res) => {
  try {
    const { category } = req.query;
    const where = { isActive: true };
    if (category) where.category = category;
    const schemes = await prisma.scheme.findMany({ where, orderBy: { createdAt: 'desc' } });
    res.json(schemes);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getNews = async (req, res) => {
  try {
    const { category, page = 1, limit = 10 } = req.query;
    const where = { isPublished: true };
    if (category) where.category = category;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [news, total] = await Promise.all([
      prisma.news.findMany({ where, orderBy: { publishedAt: 'desc' }, skip, take: parseInt(limit) }),
      prisma.news.count({ where })
    ]);
    res.json({ news, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getNewsById = async (req, res) => {
  try {
    const news = await prisma.news.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!news) return res.status(404).json({ error: 'Not found' });
    res.json(news);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getGallery = async (req, res) => {
  try {
    const { category } = req.query;
    const where = {};
    if (category) where.category = category;
    const gallery = await prisma.gallery.findMany({ where, orderBy: { createdAt: 'desc' } });
    res.json(gallery);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getDocuments = async (req, res) => {
  try {
    const { category } = req.query;
    const where = { isPublic: true };
    if (category) where.category = category;
    const docs = await prisma.document.findMany({ where, orderBy: { createdAt: 'desc' } });
    res.json(docs);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getAnnouncements = async (req, res) => {
  try {
    const announcements = await prisma.announcement.findMany({
      where: { isActive: true }, orderBy: { order: 'asc' }
    });
    res.json(announcements);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const submitComplaint = async (req, res) => {
  try {
    const complaint = await prisma.complaint.create({ data: req.body });
    res.status(201).json(complaint);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getSuvichar = async (req, res) => {
  try {
    const list = await prisma.suvichar.findMany({ where: { isActive: true }, orderBy: { order: 'asc' } });
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getSlider = async (req, res) => {
  try {
    const list = await prisma.slider.findMany({ where: { isActive: true }, orderBy: { order: 'asc' } });
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getLeadership = async (req, res) => {
  try {
    const list = await prisma.leadership.findMany({ where: { isActive: true }, orderBy: { order: 'asc' } });
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getUpiInfo = async (req, res) => {
  try {
    const info = await prisma.upiInfo.findFirst();
    res.json(info || {});
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const getDevelopmentWorks = async (req, res) => {
  try { res.json(await prisma.developmentWork.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

export const getGpEvents = async (req, res) => {
  try { res.json(await prisma.gpEvent.findMany({ where: { isActive: true }, orderBy: { event_date: 'desc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

export const getAwards = async (req, res) => {
  try { res.json(await prisma.award.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

export const getDistinguishedPersons = async (req, res) => {
  try { res.json(await prisma.distinguishedPerson.findMany({ where: { isActive: true }, orderBy: { order: 'asc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

export const getEmergencyContacts = async (req, res) => {
  try { res.json(await prisma.emergencyContact.findMany({ orderBy: { order: 'asc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

export const getSchools = async (req, res) => {
  try { res.json(await prisma.school.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

export const getAdminDivisions = async (req, res) => {
  try { res.json(await prisma.adminDivision.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

export const getAdminOfficers = async (req, res) => {
  try { res.json(await prisma.adminOfficer.findMany({ where: { isActive: true }, orderBy: { order: 'asc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
