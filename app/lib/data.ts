import {
  Users,
  MapPin,
  Package,
  Heart,
  Wheat,
  Beef,
  Stethoscope,
  BookOpen,
  Shield,
  Home,
  GraduationCap,
  Droplets,
} from 'lucide-react';

// Impact Statistics
export const impactStats = [
  {
    title: 'Beneficiaries Served',
    value: '50,000+',
    icon: Users,
    description: 'Families supported this year',
  },
  {
    title: 'Regions Covered',
    value: '8',
    icon: MapPin,
    description: 'Across Somalia',
  },
  {
    title: 'Active Programs',
    value: '12',
    icon: Package,
    description: 'Ongoing initiatives',
  },
  {
    title: 'Aid Distributed',
    value: '$2.5M',
    icon: Heart,
    description: 'In humanitarian assistance',
  },
];

// Programs Data
export const programs = [
  {
    id: 'food-security',
    title: 'Food Security Program',
    description: 'Comprehensive food assistance and agricultural support to ensure food security for vulnerable communities.',
    icon: Wheat,
    category: 'Food & Agriculture',
    beneficiaries: 25000,
    link: '/programs#food-security',
  },
  {
    id: 'livestock-support',
    title: 'Livestock Support Initiative',
    description: 'Veterinary care, feed support, and breeding programs to sustain livestock-dependent livelihoods.',
    icon: Beef,
    category: 'Livestock',
    beneficiaries: 15000,
    link: '/programs#livestock-support',
  },
  {
    id: 'health-services',
    title: 'Mobile Health Services',
    description: 'Mobile clinics providing essential healthcare services to remote and underserved communities.',
    icon: Stethoscope,
    category: 'Health',
    beneficiaries: 30000,
    link: '/programs#health-services',
  },
  {
    id: 'education-access',
    title: 'Education Access Program',
    description: 'School feeding programs, educational materials, and teacher training to improve access to quality education.',
    icon: GraduationCap,
    category: 'Education',
    beneficiaries: 20000,
    link: '/programs#education-access',
  },
  {
    id: 'water-sanitation',
    title: 'Water & Sanitation',
    description: 'Clean water access and sanitation facilities to prevent waterborne diseases and improve hygiene.',
    icon: Droplets,
    category: 'Infrastructure',
    beneficiaries: 35000,
    link: '/programs#water-sanitation',
  },
  {
    id: 'emergency-relief',
    title: 'Emergency Relief',
    description: 'Rapid response to natural disasters and conflicts with immediate relief supplies and support.',
    icon: Shield,
    category: 'Emergency',
    beneficiaries: 18000,
    link: '/programs#emergency-relief',
  },
];

// FAQ Data
export const faqs = [
  {
    question: 'How do I apply for aid assistance?',
    answer: 'You can apply for aid assistance by registering on our platform and submitting your application through the beneficiary portal. Our team will review your application and contact you within 48 hours.',
  },
  {
    question: 'What types of aid programs are available?',
    answer: 'We offer various programs including food security, livestock support, health services, education access, water and sanitation, and emergency relief. Each program is designed to address specific community needs.',
  },
  {
    question: 'How is aid distributed to beneficiaries?',
    answer: 'Aid distribution follows a transparent process using digital tracking systems. Beneficiaries receive aid through designated distribution points with proper verification and documentation.',
  },
  {
    question: 'Can I volunteer or partner with Badbado?',
    answer: 'Yes, we welcome volunteers and partners. Contact our partnerships team to discuss collaboration opportunities and volunteer programs.',
  },
  {
    question: 'How can I track the impact of aid programs?',
    answer: 'You can view our public dashboard and annual reports to see the impact of our programs. We publish regular updates on beneficiaries served and program outcomes.',
  },
  {
    question: 'What regions do you currently serve?',
    answer: 'We currently serve 8 regions across Somalia, focusing on areas with the highest humanitarian needs. Our mobile teams extend services to remote communities.',
  },
];

// Knowledge Articles
export const knowledgeArticles = [
  {
    id: 'sustainable-farming-practices',
    slug: 'sustainable-farming-practices',
    title: 'Sustainable Farming Practices for Somali Farmers',
    excerpt: 'Learn about drought-resistant crops, water conservation techniques, and modern farming methods adapted to Somali climate conditions.',
    category: 'Farmers',
    author: 'Dr. Ahmed Hassan',
    date: '2024-01-15',
    readTime: '5 min',
    icon: Wheat,
    featured: true,
    content: 'Detailed article content about sustainable farming...',
  },
  {
    id: 'livestock-health-management',
    slug: 'livestock-health-management',
    title: 'Livestock Health Management in Arid Regions',
    excerpt: 'Essential guide to preventing common livestock diseases and maintaining herd health in challenging environmental conditions.',
    category: 'Livestock',
    author: 'Dr. Fatima Ali',
    date: '2024-01-10',
    readTime: '7 min',
    icon: Beef,
    featured: false,
    content: 'Comprehensive guide on livestock health...',
  },
  {
    id: 'malaria-prevention-strategies',
    slug: 'malaria-prevention-strategies',
    title: 'Malaria Prevention Strategies in Rural Communities',
    excerpt: 'Effective methods for malaria prevention including bed nets distribution, environmental management, and community education.',
    category: 'Health Issues',
    author: 'Dr. Mohamed Abdi',
    date: '2024-01-08',
    readTime: '6 min',
    icon: Stethoscope,
    featured: false,
    content: 'Malaria prevention strategies content...',
  },
  {
    id: 'water-conservation-techniques',
    slug: 'water-conservation-techniques',
    title: 'Water Conservation Techniques for Drylands',
    excerpt: 'Practical water harvesting and conservation methods suitable for Somali communities facing water scarcity.',
    category: 'Farmers',
    author: 'Eng. Hassan Omar',
    date: '2024-01-05',
    readTime: '4 min',
    icon: Droplets,
    featured: false,
    content: 'Water conservation techniques content...',
  },
  {
    id: 'community-based-healthcare',
    slug: 'community-based-healthcare',
    title: 'Building Community-Based Healthcare Systems',
    excerpt: 'How communities can establish and maintain local healthcare initiatives with limited resources.',
    category: 'Health Issues',
    author: 'Dr. Amina Yusuf',
    date: '2024-01-03',
    readTime: '8 min',
    icon: Heart,
    featured: false,
    content: 'Community healthcare systems content...',
  },
  {
    id: 'resilient-livestock-breeding',
    slug: 'resilient-livestock-breeding',
    title: 'Resilient Livestock Breeding Programs',
    excerpt: 'Developing drought-resistant and disease-tolerant livestock breeds for sustainable pastoral livelihoods.',
    category: 'Livestock',
    author: 'Dr. Ibrahim Ahmed',
    date: '2024-01-01',
    readTime: '6 min',
    icon: Beef,
    featured: false,
    content: 'Livestock breeding programs content...',
  },
];

// Trust Partners (for About page)
export const trustPartners = [
  { name: 'UNICEF', logo: '/logos/unicef.png' },
  { name: 'World Food Programme', logo: '/logos/wfp.png' },
  { name: 'Red Cross', logo: '/logos/redcross.png' },
  { name: 'WHO', logo: '/logos/who.png' },
  { name: 'Save the Children', logo: '/logos/savethechildren.png' },
  { name: 'CARE International', logo: '/logos/care.png' },
];

// Timeline data for About page
export const timeline = [
  {
    year: '2018',
    title: 'Foundation',
    description: 'Badbado Aid Management System was established to address growing humanitarian needs in Somalia.',
  },
  {
    year: '2019',
    title: 'First Programs',
    description: 'Launched initial food security and health programs serving 5,000 beneficiaries.',
  },
  {
    year: '2020',
    title: 'Digital Transformation',
    description: 'Implemented digital tracking system for transparent aid distribution during COVID-19 response.',
  },
  {
    year: '2021',
    title: 'Expansion',
    description: 'Extended services to 8 regions and partnered with international organizations.',
  },
  {
    year: '2022',
    title: 'Innovation',
    description: 'Introduced mobile health clinics and community-based programs.',
  },
  {
    year: '2023',
    title: 'Growth',
    description: 'Served over 50,000 beneficiaries with comprehensive aid programs.',
  },
];

// Mock Beneficiaries Data
export const mockBeneficiaries = [
  { id: 1, name: 'Ahmed Hassan', region: 'Mogadishu', status: 'Active', lastAid: '2024-01-10', needs: ['Food', 'Medical'], phone: '+252 61 1234567' },
  { id: 2, name: 'Fatima Ali', region: 'Hargeisa', status: 'Active', lastAid: '2024-01-08', needs: ['Shelter'], phone: '+252 63 2345678' },
  { id: 3, name: 'Mohamed Omar', region: 'Kismayo', status: 'Pending', lastAid: '2024-01-05', needs: ['Food', 'Water'], phone: '+252 64 3456789' },
  { id: 4, name: 'Amina Yusuf', region: 'Baidoa', status: 'Active', lastAid: '2024-01-12', needs: ['Education'], phone: '+252 65 4567890' },
  { id: 5, name: 'Hassan Ibrahim', region: 'Mogadishu', status: 'Active', lastAid: '2024-01-09', needs: ['Medical'], phone: '+252 66 5678901' },
  { id: 6, name: 'Zahra Ahmed', region: 'Hargeisa', status: 'Inactive', lastAid: '2023-12-15', needs: ['Food'], phone: '+252 67 6789012' },
];

// Mock Distributions Data
export const mockDistributions = [
  { id: 1, beneficiary: 'Ahmed Hassan', type: 'Food Aid', quantity: '50kg Rice', date: '2024-01-10', status: 'Completed', location: 'Mogadishu Center' },
  { id: 2, beneficiary: 'Fatima Ali', type: 'Shelter Kit', quantity: '1 Kit', date: '2024-01-08', status: 'Completed', location: 'Hargeisa Hub' },
  { id: 3, beneficiary: 'Mohamed Omar', type: 'Water Purification', quantity: '10 Tablets', date: '2024-01-05', status: 'Pending', location: 'Kismayo Depot' },
  { id: 4, beneficiary: 'Amina Yusuf', type: 'School Supplies', quantity: '1 Set', date: '2024-01-12', status: 'Completed', location: 'Baidoa School' },
];

// Mock Donations Data
export const mockDonations = [
  { id: 1, donor: 'UNICEF', amount: '$50,000', type: 'Cash', date: '2024-01-15', purpose: 'Food Security Program' },
  { id: 2, donor: 'Red Cross', amount: '1000 Food Packs', type: 'In-kind', date: '2024-01-10', purpose: 'Emergency Relief' },
  { id: 3, donor: 'WHO', amount: '$30,000', type: 'Cash', date: '2024-01-08', purpose: 'Health Services' },
];

// Mock Inventory Data
export const mockInventory = [
  { id: 1, item: 'Rice', quantity: 5000, unit: 'kg', location: 'Mogadishu Warehouse', status: 'Available' },
  { id: 2, item: 'Water Tablets', quantity: 10000, unit: 'tablets', location: 'Hargeisa Depot', status: 'Low Stock' },
  { id: 3, item: 'Medical Kits', quantity: 200, unit: 'kits', location: 'Kismayo Clinic', status: 'Available' },
];

// Mock Audit Logs
export const mockAuditLogs = [
  { id: 1, action: 'User Login', user: 'Field Officer', timestamp: '2024-01-15 09:00', details: 'Successful login from mobile app' },
  { id: 2, action: 'Aid Distribution', user: 'Admin', timestamp: '2024-01-14 14:30', details: 'Distributed 50kg rice to Ahmed Hassan' },
  { id: 3, action: 'Beneficiary Update', user: 'NGO', timestamp: '2024-01-13 11:15', details: 'Updated contact info for Fatima Ali' },
];

// Mock Reports Data
export const mockReports = [
  { id: 1, title: 'Monthly Aid Distribution Report', type: 'Distribution', date: '2024-01-01', status: 'Generated' },
  { id: 2, title: 'Beneficiary Needs Assessment', type: 'Assessment', date: '2024-01-05', status: 'Pending' },
  { id: 3, title: 'Financial Summary Q4', type: 'Financial', date: '2024-01-10', status: 'Generated' },
];