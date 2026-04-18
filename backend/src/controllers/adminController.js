import prisma from '../utils/prisma.js';

// ─── Info ───────────────────────────────────────────────────────────────────
export const upsertInfo = async (req, res) => {
  try {
    const existing = await prisma.grampanchayatInfo.findFirst();
    const { id, createdAt, updatedAt, ...body } = req.body;
    const data = { ...body };
    if (req.files?.hero_image) data.hero_image = '/' + req.files.hero_image[0].path.replace(/\\/g, '/');
    if (req.files?.logo) data.logo = '/' + req.files.logo[0].path.replace(/\\/g, '/');
    const intFields = ['total_population', 'total_households', 'total_voters', 'ward_count', 'total_property', 'male_voters', 'female_voters'];
    for (const f of intFields) {
      if (data[f] !== undefined) data[f] = data[f] === '' ? null : parseInt(data[f]) || null;
    }
    const info = existing
      ? await prisma.grampanchayatInfo.update({ where: { id: existing.id }, data })
      : await prisma.grampanchayatInfo.create({ data });
    res.json(info);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Members ────────────────────────────────────────────────────────────────
export const getMembers = async (req, res) => {
  try {
    const members = await prisma.member.findMany({ orderBy: { order: 'asc' } });
    res.json(members);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const createMember = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = '/' + req.file.path.replace(/\\/g, '/');
    if (data.order) data.order = parseInt(data.order);
    if (data.ward_no) data.ward_no = parseInt(data.ward_no);
    data.isActive = data.isActive !== 'false';
    const member = await prisma.member.create({ data });
    res.status(201).json(member);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const updateMember = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = '/' + req.file.path.replace(/\\/g, '/');
    if (data.order) data.order = parseInt(data.order);
    if (data.ward_no) data.ward_no = parseInt(data.ward_no);
    if (data.isActive !== undefined) data.isActive = data.isActive !== 'false';
    const member = await prisma.member.update({ where: { id: parseInt(req.params.id) }, data });
    res.json(member);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const deleteMember = async (req, res) => {
  try {
    await prisma.member.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Schemes ────────────────────────────────────────────────────────────────
export const getSchemes = async (req, res) => {
  try {
    const schemes = await prisma.scheme.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(schemes);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const createScheme = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.files?.image) data.image = '/' + req.files.image[0].path.replace(/\\/g, '/');
    if (req.files?.file) data.document_url = '/' + req.files.file[0].path.replace(/\\/g, '/');
    if (data.deadline) data.deadline = new Date(data.deadline);
    data.isActive = data.isActive !== 'false';
    const scheme = await prisma.scheme.create({ data });
    res.status(201).json(scheme);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const updateScheme = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.files?.image) data.image = '/' + req.files.image[0].path.replace(/\\/g, '/');
    if (req.files?.file) data.document_url = '/' + req.files.file[0].path.replace(/\\/g, '/');
    if (data.deadline) data.deadline = new Date(data.deadline);
    if (data.isActive !== undefined) data.isActive = data.isActive !== 'false';
    const scheme = await prisma.scheme.update({ where: { id: parseInt(req.params.id) }, data });
    res.json(scheme);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const deleteScheme = async (req, res) => {
  try {
    await prisma.scheme.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── News ───────────────────────────────────────────────────────────────────
export const getNewsAdmin = async (req, res) => {
  try {
    const news = await prisma.news.findMany({ orderBy: { publishedAt: 'desc' } });
    res.json(news);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const createNews = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.files?.image) data.image = '/' + req.files.image[0].path.replace(/\\/g, '/');
    if (req.files?.file) data.document_url = '/' + req.files.file[0].path.replace(/\\/g, '/');
    data.isPublished = data.isPublished !== 'false';
    const news = await prisma.news.create({ data });
    res.status(201).json(news);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const updateNews = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.files?.image) data.image = '/' + req.files.image[0].path.replace(/\\/g, '/');
    if (req.files?.file) data.document_url = '/' + req.files.file[0].path.replace(/\\/g, '/');
    if (data.isPublished !== undefined) data.isPublished = data.isPublished !== 'false';
    const news = await prisma.news.update({ where: { id: parseInt(req.params.id) }, data });
    res.json(news);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const deleteNews = async (req, res) => {
  try {
    await prisma.news.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Gallery ────────────────────────────────────────────────────────────────
export const getGalleryAdmin = async (req, res) => {
  try {
    const gallery = await prisma.gallery.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(gallery);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const createGallery = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = '/' + req.file.path.replace(/\\/g, '/');
    if (data.event_date) data.event_date = new Date(data.event_date);
    const item = await prisma.gallery.create({ data });
    res.status(201).json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const deleteGallery = async (req, res) => {
  try {
    await prisma.gallery.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Documents ──────────────────────────────────────────────────────────────
export const getDocumentsAdmin = async (req, res) => {
  try {
    const docs = await prisma.document.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(docs);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const createDocument = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.file_url = '/' + req.file.path.replace(/\\/g, '/');
      data.file_type = req.file.mimetype;
    }
    data.isPublic = data.isPublic !== 'false';
    const doc = await prisma.document.create({ data });
    res.status(201).json(doc);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const deleteDocument = async (req, res) => {
  try {
    await prisma.document.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Announcements ──────────────────────────────────────────────────────────
export const getAnnouncementsAdmin = async (req, res) => {
  try {
    const announcements = await prisma.announcement.findMany({ orderBy: { order: 'asc' } });
    res.json(announcements);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const createAnnouncement = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.order) data.order = parseInt(data.order);
    data.isActive = data.isActive !== 'false';
    const ann = await prisma.announcement.create({ data });
    res.status(201).json(ann);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const updateAnnouncement = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.order) data.order = parseInt(data.order);
    if (data.isActive !== undefined) data.isActive = data.isActive !== 'false';
    const ann = await prisma.announcement.update({ where: { id: parseInt(req.params.id) }, data });
    res.json(ann);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const deleteAnnouncement = async (req, res) => {
  try {
    await prisma.announcement.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Complaints ─────────────────────────────────────────────────────────────
export const getComplaints = async (req, res) => {
  try {
    const complaints = await prisma.complaint.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(complaints);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const updateComplaint = async (req, res) => {
  try {
    const complaint = await prisma.complaint.update({
      where: { id: parseInt(req.params.id) },
      data: req.body
    });
    res.json(complaint);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Suvichar ────────────────────────────────────────────────────────────────
export const getSuvichar = async (req, res) => {
  try {
    const list = await prisma.suvichar.findMany({ orderBy: { order: 'asc' } });
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const createSuvichar = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.order) data.order = parseInt(data.order);
    data.isActive = data.isActive !== 'false';
    const item = await prisma.suvichar.create({ data });
    res.status(201).json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const updateSuvichar = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.order) data.order = parseInt(data.order);
    if (data.isActive !== undefined) data.isActive = data.isActive !== 'false';
    const item = await prisma.suvichar.update({ where: { id: parseInt(req.params.id) }, data });
    res.json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const deleteSuvichar = async (req, res) => {
  try {
    await prisma.suvichar.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Slider ──────────────────────────────────────────────────────────────────
export const getSlider = async (req, res) => {
  try {
    const list = await prisma.slider.findMany({ orderBy: { order: 'asc' } });
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const createSlider = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.url = '/' + req.file.path.replace(/\\/g, '/');
    if (data.order) data.order = parseInt(data.order);
    data.isActive = data.isActive !== 'false';
    const item = await prisma.slider.create({ data });
    res.status(201).json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const updateSlider = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.url = '/' + req.file.path.replace(/\\/g, '/');
    if (data.order) data.order = parseInt(data.order);
    if (data.isActive !== undefined) data.isActive = data.isActive !== 'false';
    const item = await prisma.slider.update({ where: { id: parseInt(req.params.id) }, data });
    res.json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const deleteSlider = async (req, res) => {
  try {
    await prisma.slider.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Leadership ───────────────────────────────────────────────────────────────
export const getLeadership = async (req, res) => {
  try {
    const list = await prisma.leadership.findMany({ orderBy: { order: 'asc' } });
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const createLeadership = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = '/' + req.file.path.replace(/\\/g, '/');
    if (data.order) data.order = parseInt(data.order);
    data.isActive = data.isActive !== 'false';
    const item = await prisma.leadership.create({ data });
    res.status(201).json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const updateLeadership = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = '/' + req.file.path.replace(/\\/g, '/');
    if (data.order) data.order = parseInt(data.order);
    if (data.isActive !== undefined) data.isActive = data.isActive !== 'false';
    const item = await prisma.leadership.update({ where: { id: parseInt(req.params.id) }, data });
    res.json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const deleteLeadership = async (req, res) => {
  try {
    await prisma.leadership.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── UPI Info ─────────────────────────────────────────────────────────────────
export const getUpiInfo = async (req, res) => {
  try {
    const info = await prisma.upiInfo.findFirst();
    res.json(info || {});
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const upsertUpiInfo = async (req, res) => {
  try {
    const existing = await prisma.upiInfo.findFirst();
    const data = { ...req.body };
    const info = existing
      ? await prisma.upiInfo.update({ where: { id: existing.id }, data })
      : await prisma.upiInfo.create({ data });
    res.json(info);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Post Master ──────────────────────────────────────────────────────────────
export const getPostMaster = async (req, res) => {
  try {
    const list = await prisma.postMaster.findMany({ orderBy: { order: 'asc' } });
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const createPostMaster = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.order) data.order = parseInt(data.order);
    const item = await prisma.postMaster.create({ data });
    res.status(201).json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const updatePostMaster = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.order) data.order = parseInt(data.order);
    const item = await prisma.postMaster.update({ where: { id: parseInt(req.params.id) }, data });
    res.json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

export const deletePostMaster = async (req, res) => {
  try {
    await prisma.postMaster.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Development Works ────────────────────────────────────────────────────────
export const getDevelopmentWorks = async (req, res) => {
  try { res.json(await prisma.developmentWork.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const createDevelopmentWork = async (req, res) => {
  try { res.status(201).json(await prisma.developmentWork.create({ data: req.body })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const updateDevelopmentWork = async (req, res) => {
  try { res.json(await prisma.developmentWork.update({ where: { id: parseInt(req.params.id) }, data: req.body })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const deleteDevelopmentWork = async (req, res) => {
  try { await prisma.developmentWork.delete({ where: { id: parseInt(req.params.id) } }); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── GP Events ────────────────────────────────────────────────────────────────
export const getGpEvents = async (req, res) => {
  try { res.json(await prisma.gpEvent.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const createGpEvent = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = '/' + req.file.path.replace(/\\/g, '/');
    if (data.event_date) data.event_date = new Date(data.event_date);
    data.isActive = data.isActive !== 'false';
    res.status(201).json(await prisma.gpEvent.create({ data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const updateGpEvent = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = '/' + req.file.path.replace(/\\/g, '/');
    if (data.event_date) data.event_date = new Date(data.event_date);
    if (data.isActive !== undefined) data.isActive = data.isActive !== 'false';
    res.json(await prisma.gpEvent.update({ where: { id: parseInt(req.params.id) }, data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const deleteGpEvent = async (req, res) => {
  try { await prisma.gpEvent.delete({ where: { id: parseInt(req.params.id) } }); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Awards ───────────────────────────────────────────────────────────────────
export const getAwards = async (req, res) => {
  try { res.json(await prisma.award.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const createAward = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = '/' + req.file.path.replace(/\\/g, '/');
    res.status(201).json(await prisma.award.create({ data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const updateAward = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = '/' + req.file.path.replace(/\\/g, '/');
    res.json(await prisma.award.update({ where: { id: parseInt(req.params.id) }, data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const deleteAward = async (req, res) => {
  try { await prisma.award.delete({ where: { id: parseInt(req.params.id) } }); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Distinguished Persons ────────────────────────────────────────────────────
export const getDistinguishedPersons = async (req, res) => {
  try { res.json(await prisma.distinguishedPerson.findMany({ orderBy: { order: 'asc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const createDistinguishedPerson = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = '/' + req.file.path.replace(/\\/g, '/');
    if (data.order) data.order = parseInt(data.order);
    data.isActive = data.isActive !== 'false';
    res.status(201).json(await prisma.distinguishedPerson.create({ data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const updateDistinguishedPerson = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = '/' + req.file.path.replace(/\\/g, '/');
    if (data.order) data.order = parseInt(data.order);
    if (data.isActive !== undefined) data.isActive = data.isActive !== 'false';
    res.json(await prisma.distinguishedPerson.update({ where: { id: parseInt(req.params.id) }, data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const deleteDistinguishedPerson = async (req, res) => {
  try { await prisma.distinguishedPerson.delete({ where: { id: parseInt(req.params.id) } }); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Emergency Contacts ───────────────────────────────────────────────────────
export const getEmergencyContacts = async (req, res) => {
  try { res.json(await prisma.emergencyContact.findMany({ orderBy: { order: 'asc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const createEmergencyContact = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.order) data.order = parseInt(data.order);
    res.status(201).json(await prisma.emergencyContact.create({ data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const updateEmergencyContact = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.order) data.order = parseInt(data.order);
    res.json(await prisma.emergencyContact.update({ where: { id: parseInt(req.params.id) }, data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const deleteEmergencyContact = async (req, res) => {
  try { await prisma.emergencyContact.delete({ where: { id: parseInt(req.params.id) } }); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Schools ──────────────────────────────────────────────────────────────────
export const getSchools = async (req, res) => {
  try { res.json(await prisma.school.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const createSchool = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.files?.principal_photo) data.principal_photo = '/' + req.files.principal_photo[0].path.replace(/\\/g, '/');
    if (req.files?.school_photo) data.school_photo = '/' + req.files.school_photo[0].path.replace(/\\/g, '/');
    if (data.boys) data.boys = parseInt(data.boys);
    if (data.girls) data.girls = parseInt(data.girls);
    if (data.teachers) data.teachers = parseInt(data.teachers);
    res.status(201).json(await prisma.school.create({ data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const updateSchool = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.files?.principal_photo) data.principal_photo = '/' + req.files.principal_photo[0].path.replace(/\\/g, '/');
    if (req.files?.school_photo) data.school_photo = '/' + req.files.school_photo[0].path.replace(/\\/g, '/');
    if (data.boys) data.boys = parseInt(data.boys);
    if (data.girls) data.girls = parseInt(data.girls);
    if (data.teachers) data.teachers = parseInt(data.teachers);
    res.json(await prisma.school.update({ where: { id: parseInt(req.params.id) }, data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const deleteSchool = async (req, res) => {
  try { await prisma.school.delete({ where: { id: parseInt(req.params.id) } }); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Admin Divisions (Gat & Gan) ──────────────────────────────────────────────
export const getAdminDivisions = async (req, res) => {
  try { res.json(await prisma.adminDivision.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const createAdminDivision = async (req, res) => {
  try { res.status(201).json(await prisma.adminDivision.create({ data: req.body })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const updateAdminDivision = async (req, res) => {
  try { res.json(await prisma.adminDivision.update({ where: { id: parseInt(req.params.id) }, data: req.body })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const deleteAdminDivision = async (req, res) => {
  try { await prisma.adminDivision.delete({ where: { id: parseInt(req.params.id) } }); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Admin Officers ───────────────────────────────────────────────────────────
export const getAdminOfficers = async (req, res) => {
  try { res.json(await prisma.adminOfficer.findMany({ orderBy: { order: 'asc' } })); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const createAdminOfficer = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = '/' + req.file.path.replace(/\\/g, '/');
    if (data.order) data.order = parseInt(data.order);
    data.isActive = data.isActive !== 'false';
    res.status(201).json(await prisma.adminOfficer.create({ data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const updateAdminOfficer = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = '/' + req.file.path.replace(/\\/g, '/');
    if (data.order) data.order = parseInt(data.order);
    if (data.isActive !== undefined) data.isActive = data.isActive !== 'false';
    res.json(await prisma.adminOfficer.update({ where: { id: parseInt(req.params.id) }, data }));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const deleteAdminOfficer = async (req, res) => {
  try { await prisma.adminOfficer.delete({ where: { id: parseInt(req.params.id) } }); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ error: e.message }); }
};

// ─── Dashboard Stats ─────────────────────────────────────────────────────────
export const getDashboardStats = async (req, res) => {
  try {
    const [members, news, schemes, gallery, docs, complaints, announcements] = await Promise.all([
      prisma.member.count(),
      prisma.news.count(),
      prisma.scheme.count(),
      prisma.gallery.count(),
      prisma.document.count(),
      prisma.complaint.count({ where: { status: 'pending' } }),
      prisma.announcement.count({ where: { isActive: true } }),
    ]);
    res.json({ members, news, schemes, gallery, documents: docs, pendingComplaints: complaints, announcements });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
