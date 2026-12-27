// All site copy lives here. Edit this file to update the portfolio.

export const links = {
  linkedin: 'https://www.linkedin.com/in/naveen-k-84a804238/',
  github: 'https://github.com/Naveen3873',
};

export const impact = [
  { value: '100+', label: 'production REST APIs delivered for high-volume financial transactions' },
  { value: '120+', label: 'MongoDB and SQL queries tuned' },
  { value: 'Millions', label: 'of records exported to Excel through a restructured reports service' },
  { value: '1 month', label: 'to deliver every API and query change for a new Silver scheme, solo' },
];

export const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Doodleblue Innovations',
    place: 'Chennai',
    period: 'June 2024 – Present',
    points: [
      'Lead backend work on Thangamayil DigiGold, a gold and silver savings platform.',
      'Introduced Kafka event-driven communication and drove API Gateway-based microservice refactoring.',
      'Restructured AWS logging and moved older data to a searchable archive to control cloud and database costs.',
      'Fixed a critical TalkFire server issue within one day, after it had stayed unresolved for a week.',
    ],
    recognition: 'Recognition award from the DigiGold client, and company recognition for the TalkFire fix.',
  },
  {
    role: 'Full Stack Developer',
    company: 'Examsdaily',
    place: 'Madurai',
    period: 'August 2021 – May 2024',
    points: [
      'Designed course, video streaming, online exam and billing modules for a multi-tenant SaaS education platform.',
      'Improved responsiveness under high concurrency by optimizing database queries.',
      'Built payroll, attendance and personalized learning modules, and integrated Razorpay payments.',
      'Mentored junior developers through code reviews.',
    ],
  },
];

export const projects = [
  {
    title: 'Thangamayil DigiGold',
    kind: 'Gold and silver savings platform',
    summary:
      'Payments, reporting and scheme management for a platform where customers save in gold and silver.',
    tech: ['Node.js', 'Express.js', 'React', 'MongoDB', 'SQL', 'Redis', 'Kafka', 'AWS'],
    points: [
      'Integrated Razorpay with duplicate-capture handling, reconciliation and payment validation.',
      'Built 19+ dashboards and reporting modules, with exports that handle millions of records.',
      'Secured reporting APIs with JWT, role-based access and audit logging.',
      'Built webhook integrations across APP, GPP and SAP.',
      'Resolved production-critical OTP expiry, payment mismatch and passbook sync issues.',
    ],
  },
  {
    title: 'Telecaller Platform',
    kind: 'WhatsApp campaigns and lead tracking',
    summary: 'Bulk messaging, campaign scheduling and lead follow-up, processed asynchronously.',
    tech: ['Node.js', 'Spring Boot', 'React', 'PostgreSQL', 'Kafka'],
    points: [
      'Built WhatsApp bulk messaging and campaign scheduling with lead follow-ups.',
      'Designed REST APIs for campaign management, tracking and reporting.',
      'Used Kafka and webhooks for asynchronous processing and notifications.',
    ],
  },
  {
    title: 'Internal AI Chatbot',
    kind: 'Retrieval-augmented support, in progress',
    summary: 'A support chatbot that answers from internal knowledge using RAG.',
    tech: ['Python', 'Node.js', 'RAG'],
    points: [
      'Leading development of the retrieval-augmented support chatbot.',
      'Building Python automation for passbook maturity notifications.',
    ],
  },
  {
    title: 'Examsdaily Learning Platform',
    kind: 'Multi-tenant SaaS for education',
    summary: 'Courses, video streaming, online exams and subscription billing for many tenants.',
    tech: ['Node.js', 'Vue.js', 'PostgreSQL', 'MySQL', 'Razorpay'],
    points: [
      'Developed course management, exam, timetable and video streaming modules.',
      'Worked on schema-based multi-tenancy for course management.',
      'Implemented personalized teaching features, including Crack-Ed and One-to-One Learning.',
    ],
  },
];

export const skillGroups = [
  { name: 'Backend', items: ['Java', 'Spring Boot', 'Node.js', 'Express.js', 'Python', 'TypeScript', 'Hibernate/JPA'] },
  { name: 'Data', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Query optimization', 'Data archival'] },
  { name: 'Architecture', items: ['Microservices', 'Apache Kafka', 'REST APIs', 'GraphQL', 'API Gateway', 'System design'] },
  { name: 'Cloud and delivery', items: ['AWS', 'Docker', 'GitHub Actions', 'Git'] },
  { name: 'Security', items: ['Spring Security', 'JWT', 'OAuth2', 'RBAC', 'Audit logging'] },
  { name: 'Integrations', items: ['Razorpay', 'CC Avenue', 'SAP', 'Zendesk', 'Gallabox WhatsApp API', 'MoEngage'] },
  { name: 'Frontend and AI', items: ['React', 'Vue.js', 'HTML5', 'CSS3', 'RAG'] },
];
