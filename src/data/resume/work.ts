/**
 * Conforms to https://jsonresume.org/schema/
 */
export interface Position {
  name: string;
  position: string;
  url: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  highlights?: string[];
}

const work: Position[] = [
  {
    name: 'Zoocasa',
    position: 'Senior Software Engineer',
    url: 'https://www.zoocasa.com',
    startDate: 'Jun 2025',
    summary: `Designed and developed scalable real estate technology solutions powering property search, customer experiences, and digital workflows for home buyers, sellers, and real estate professionals.`,
    highlights: [
      'Architected and developed scalable full-stack applications, APIs, and backend services supporting Zoocasa’s real estate search and digital platform ecosystem.',
      'Built and optimized high-performance web applications, improving user experience, application reliability, and platform scalability.',
      'Developed data-driven solutions integrating property information, search functionality, analytics, and intelligent workflows to enhance customer engagement.',
      'Implemented cloud-based software solutions, automation, and engineering best practices to improve deployment efficiency, system performance, and maintainability.',
      'Collaborated with product managers, designers, QA engineers, and cross-functional teams to deliver secure, reliable, and customer-focused technology solutions.',
    ],
  },
  {
    name: 'Botree Software International',
    position: 'Senior Software Engineer',
    url: 'https://www.botree.ai',
    startDate: 'Apr 2024',
    endDate: 'May 2025',
    summary: `Worked as a Senior Software Engineer at Botree Software International Pvt.Limited on entereprise SaaS products, designing, developing, and maintaining scalable web applications and backend services for Route-to-Market (RTM), Sales Force Automation (SFA), and Distributor Management System (DMS) solutions used by global consumer goods organizations.`,
    highlights: [
      'Designed and developed scalable enterprise software solutions, including backend services, APIs, and cloud-based applications supporting business-critical workflows',
      'Built and integrated AI-powered features, automation solutions, and intelligent workflows to improve application capabilities, operational efficiency, and user experiences.',
      'Developed and optimized RESTful APIs, microservices, database solutions, and system integrations while ensuring performance, reliability, and scalability.',
      'Collaborated with product managers, architects, QA engineers, and cross-functional teams to deliver high-quality software using Agile development practices.',
      'Led technical design discussions, performed code reviews, mentored developers, and contributed to engineering best practices, architecture improvements, and continuous innovation.'
    ],
  },
  {
    name: 'Samsidh Software Solutions',
    position: 'Software Engineer',
    url: 'https://www.devhouse.dev/',
    startDate: 'Jul 2022',
    endDate: 'Mar 2023',
    summary: `Worked as a Software Engineer at Samsidh Software Solutions LLP, delivering AI-powered applications, enterprise software, cloud solutions, full-stack web applications, and digital transformation initiatives for clients across multiple industries.`,
    highlights: [
      'Developed and delivered AI-powered applications, enterprise software, and full-stack web solutions for clients across multiple industries.',
      'Designed, built, and maintained scalable, high-quality software throughout the entire development lifecycle.',
      'Collaborated with cross-functional teams to translate business requirements into reliable and user-focused software solutions.',
      'Contributed to cloud-based applications and digital transformation initiatives, improving performance, scalability, and operational efficiency.',
      'Participated in code reviews, testing, debugging, and continuous improvements to ensure software quality and successful project delivery.'
    ],
  },
  {
    name: 'Zepo Commerce',
    position: 'Web Development Intern',
    url: 'https://www.zepocommerce.com/',
    startDate: 'Jul 2020',
    endDate: 'Jun 2022',
    summary: `Zepo Commerce was where I began my professional journey in software development, providing my first industry experience in building web applications and working with modern development practices. During my internship, I collaborated with experienced engineers on client projects and developed a strong foundation in frontend, backend, and eCommerce technologies.`,
    highlights: [
      'Assisted in developing and maintaining responsive web applications using HTML5, CSS3, JavaScript, Bootstrap, PHP, and MySQL, ensuring cross-browser compatibility and responsive design.',
      'Contributed to the development and customization of WordPress and Magento websites, implementing new features, resolving defects, and enhancing eCommerce functionality.',
      'Supported the integration of REST APIs and third-party services, while participating in testing, debugging, and application performance optimization.',
      'Collaborated with senior developers, designers, and QA engineers to deliver high-quality web solutions using Git and Agile/Scrum development practices.',
      'Built a strong foundation in full-stack web development, software engineering best practices, version control, code reviews, and deployment workflows through hands-on experience on client projects.',
    ],
  },
];

export default work;
