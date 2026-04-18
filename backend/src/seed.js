import 'dotenv/config';
import bcrypt from 'bcryptjs';
import prisma from './utils/prisma.js';

async function main() {
  console.log('🌱 Seeding database...');

  // Admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.admin.upsert({
    where: { email: 'admin@grampanchayat.gov.in' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@grampanchayat.gov.in',
      password: hashedPassword,
      role: 'admin'
    }
  });

  // Grampanchayat Info
  const existingInfo = await prisma.grampanchayatInfo.findFirst();
  if (!existingInfo) {
    await prisma.grampanchayatInfo.create({
      data: {
        name_mr: 'कापशी ग्रामपंचायत',
        name_en: 'Kapshi Grampanchayat',
        taluka_mr: 'कारंजा',
        taluka_en: 'Karanja',
        district_mr: 'वाशिम',
        district_en: 'Washim',
        state_mr: 'महाराष्ट्र',
        state_en: 'Maharashtra',
        pincode: '444105',
        phone: '07258-222111',
        email: 'kapshi.gp@maharashtra.gov.in',
        address_mr: 'कापशी, तालुका कारंजा, जिल्हा वाशिम, महाराष्ट्र - ४४४१०५',
        address_en: 'Kapshi, Taluka Karanja, District Washim, Maharashtra - 444105',
        established_year: '1962',
        total_population: 3250,
        total_households: 650,
        total_area: '850 हेक्टर',
      }
    });
  }

  // Members
  const memberCount = await prisma.member.count();
  if (memberCount === 0) {
    await prisma.member.createMany({
      data: [
        { name_mr: 'श्री. राजेश पाटील', name_en: 'Shri. Rajesh Patil', post_mr: 'सरपंच', post_en: 'Sarpanch', category: 'sarpanch', order: 1 },
        { name_mr: 'श्रीमती. सुनीता शिंदे', name_en: 'Smt. Sunita Shinde', post_mr: 'उपसरपंच', post_en: 'Upsarpanch', category: 'upsarpanch', order: 2 },
        { name_mr: 'श्री. विजय देशमुख', name_en: 'Shri. Vijay Deshmukh', post_mr: 'सदस्य, वार्ड १', post_en: 'Member, Ward 1', category: 'member', ward_no: 1, order: 3 },
        { name_mr: 'श्रीमती. अनिता जाधव', name_en: 'Smt. Anita Jadhav', post_mr: 'सदस्य, वार्ड २', post_en: 'Member, Ward 2', category: 'member', ward_no: 2, order: 4 },
        { name_mr: 'श्री. संजय वाघ', name_en: 'Shri. Sanjay Wagh', post_mr: 'सदस्य, वार्ड ३', post_en: 'Member, Ward 3', category: 'member', ward_no: 3, order: 5 },
        { name_mr: 'श्री. महेश गायकवाड', name_en: 'Shri. Mahesh Gaikwad', post_mr: 'ग्रामसेवक', post_en: 'Gramsevak', category: 'gramsevak', order: 6 },
      ]
    });
  }

  // Schemes
  const schemeCount = await prisma.scheme.count();
  if (schemeCount === 0) {
    await prisma.scheme.createMany({
      data: [
        {
          title_mr: 'प्रधानमंत्री आवास योजना',
          title_en: 'Pradhan Mantri Awas Yojana',
          description_mr: 'ग्रामीण भागातील गरीब कुटुंबांना पक्के घर मिळवून देण्यासाठी केंद्र शासनाची योजना.',
          description_en: 'Central government scheme to provide permanent houses to poor families in rural areas.',
          category: 'central', beneficiary: 'BPL families', amount: '₹1,20,000'
        },
        {
          title_mr: 'मुख्यमंत्री ग्रामसडक योजना',
          title_en: 'Chief Minister Gram Sadak Yojana',
          description_mr: 'ग्रामीण रस्त्यांचा विकास करण्यासाठी राज्य शासनाची योजना.',
          description_en: 'State government scheme for development of rural roads.',
          category: 'state', beneficiary: 'All villagers'
        },
        {
          title_mr: 'महात्मा गांधी रोजगार हमी योजना',
          title_en: 'MGNREGS',
          description_mr: 'ग्रामीण कुटुंबांना १०० दिवसांचा हमीभावाचा रोजगार देण्याची योजना.',
          description_en: 'Scheme providing 100 days of guaranteed employment to rural households.',
          category: 'central', beneficiary: 'Rural households', amount: '₹220/day'
        },
      ]
    });
  }

  // News
  const newsCount = await prisma.news.count();
  if (newsCount === 0) {
    await prisma.news.createMany({
      data: [
        {
          title_mr: 'ग्रामपंचायत सभेची सूचना',
          title_en: 'Notice of Grampanchayat Meeting',
          content_mr: 'दिनांक २५ एप्रिल २०२५ रोजी सकाळी ११:०० वाजता ग्रामपंचायत कार्यालयात विशेष सभा बोलावण्यात येत आहे.',
          content_en: 'A special meeting is being called on 25 April 2025 at 11:00 AM at the Grampanchayat office.',
          category: 'notice', isPublished: true
        },
        {
          title_mr: 'नवीन पाणीपुरवठा योजना सुरू',
          title_en: 'New Water Supply Scheme Started',
          content_mr: 'गावातील नागरिकांसाठी नवीन पाणीपुरवठा योजना राबविण्यात येत आहे. सर्व नागरिकांना याचा लाभ घेण्याचे आवाहन.',
          content_en: 'A new water supply scheme is being implemented for village residents. All citizens are urged to take benefit.',
          category: 'news', isPublished: true
        },
        {
          title_mr: 'स्वच्छता अभियान यशस्वी',
          title_en: 'Cleanliness Drive Successful',
          content_mr: 'गावात राबविलेले स्वच्छता अभियान यशस्वी झाले. सर्व ग्रामस्थांनी उत्साहाने सहभाग घेतला.',
          content_en: 'The cleanliness drive conducted in the village was successful. All villagers participated enthusiastically.',
          category: 'news', isPublished: true
        },
      ]
    });
  }

  // Announcements
  const annCount = await prisma.announcement.count();
  if (annCount === 0) {
    await prisma.announcement.createMany({
      data: [
        { text_mr: '🔔 ग्रामपंचायत सभा दिनांक २५/०४/२०२५ रोजी सकाळी ११:०० वाजता होणार आहे.', text_en: '🔔 Grampanchayat meeting scheduled on 25/04/2025 at 11:00 AM.', order: 1 },
        { text_mr: '📢 मालमत्ता कर भरण्याची अंतिम तारीख ३०/०४/२०२५ आहे.', text_en: '📢 Last date for property tax payment is 30/04/2025.', order: 2 },
        { text_mr: '✅ नवीन पाणीपुरवठा योजनेसाठी अर्ज स्वीकारले जात आहेत.', text_en: '✅ Applications are being accepted for the new water supply scheme.', order: 3 },
      ]
    });
  }

  console.log('✅ Seeding complete!');
  console.log('📧 Admin: admin@grampanchayat.gov.in');
  console.log('🔑 Password: admin123');
}

main().catch(console.error).finally(() => prisma.$disconnect());
