export interface Skill {
  title: string;
  competency: number;
  category: string[];
}

export interface Category {
  name: string;
  color: string;
}

const skills: Skill[] = [
  // Languages
  {
    title: 'C',
    competency: 5,
    category: ['Languages'],
  },
  {
    title: 'C++',
    competency: 5,
    category: ['Languages'],
  },
  {
    title: 'C#',
    competency: 5,
    category: ['Languages'],
  },
  {
    title: 'Python',
    competency: 5,
    category: ['Languages', 'ML Engineering'],
  },
  {
    title: 'Java',
    competency: 5,
    category: ['Languages', 'ML Engineering'],
  },
  {
    title: 'Scala',
    competency: 5,
    category: ['Languages', 'ML Engineering'],
  },
  {
    title: 'JavaScript',
    competency: 5,
    category: ['Languages'],
  },
  {
    title: 'TypeScript',
    competency: 5,
    category: ['Languages'],
  },
  {
    title: 'SQL',
    competency: 5,
    category: ['Languages', 'Databases', 'ML Engineering'],
  },
    {
    title: 'HTML',
    competency: 5,
    category: ['Languages'],
  },
    {
    title: 'CSS',
    competency: 5,
    category: ['Languages'],
  },
  // AI & LLM
  {
    title: 'AI Agents',
    competency: 5,
    category: ['ML Engineering'],
  },
  {
    title: 'LLM Evaluation',
    competency: 5,
    category: ['ML Engineering'],
  },
  {
    title: 'AI Red-teaming',
    competency: 5,
    category: ['ML Engineering'],
  },
  {
    title: 'LLM APIs',
    competency: 5,
    category: ['ML Engineering'],
  },
  {
    title: 'RAG',
    competency: 4,
    category: ['ML Engineering'],
  },
  {
    title: 'Prompt Engineering',
    competency: 4,
    category: ['ML Engineering'],
  },
  {
    title: 'Vector Databases',
    competency: 4,
    category: ['ML Engineering', 'Databases'],
  },
  {
    title: 'PyTorch',
    competency: 4,
    category: ['ML Engineering'],
  },
  {
    title: 'Pandas',
    competency: 5,
    category: ['ML Engineering'],
  },
  {
    title: 'LangChain',
    competency: 5,
    category: ['ML Engineering'],
  },
  // Backend Technologies
  {
    title: 'Node.js',
    competency: 5,
    category: ['Backend Technologies'],
  },
  {
    title: 'Express.js',
    competency: 5,
    category: ['Backend Technologies'],
  },
  {
    title: 'FastAPI',
    competency: 5,
    category: ['Backend Technologies'],
  },
  {
    title: 'REST APIs',
    competency: 5,
    category: ['Backend Technologies'],
  },
  {
    title: '.NET',
    competency: 5,
    category: ['Backend Technologies'],
  },
  {
    title: 'Microservices',
    competency: 5,
    category: ['Backend Technologies'],
  },
  // Front-End Technologies
  {
    title: 'React.js',
    competency: 5,
    category: ['Front-End Technologies'],
  },
  {
    title: 'Next.js',
    competency: 5,
    category: ['Front-End Technologies'],
  },
  {
    title: 'Angular',
    competency: 4,
    category: ['Front-End Technologies'],
  },
    {
    title: 'Vue.js',
    competency: 4,
    category: ['Front-End Technologies'],
  },
    {
    title: 'Tailwind CSS',
    competency: 5,
    category: ['Front-End Technologies'],
  },
  // Databases
  {
    title: 'PostgreSQL',
    competency: 5,
    category: ['Databases'],
  },
  {
    title: 'Redis',
    competency: 5,
    category: ['Databases'],
  },
  {
    title: 'MySQL',
    competency: 5,
    category: ['Databases'],
  },
  {
    title: 'SQL Server',
    competency: 5,
    category: ['Databases'],
  },
  {
    title: 'MongoDB',
    competency: 5,
    category: ['Databases'],
  },
  // Cloud & DevOps
  {
    title: 'AWS',
    competency: 4,
    category: ['Cloud & DevOps'],
  },
  {
    title: 'Docker',
    competency: 4,
    category: ['Cloud & DevOps'],
  },
  {
    title: 'Azure',
    competency: 4,
    category: ['Cloud & DevOps'],
  },
  {
    title: 'Kubernetes',
    competency: 4,
    category: ['Cloud & DevOps'],
  },
  {
    title: 'CI/CD',
    competency: 4,
    category: ['Cloud & DevOps'],
  },
  {
    title: 'GitHub Actions',
    competency: 4,
    category: ['Cloud & DevOps'],
  },
  {
    title: 'Observability',
    competency: 4,
    category: ['ML Engineering'],
  },
  // CMS & eCommerce
  {
    title: 'Enterprise SaaS',
    competency: 4,
    category: ['CMS & eCommerce'],
  },
  {
    title: 'Real Estate Technology (PropTech)',
    competency: 4,
    category: ['CMS & eCommerce'],
  },
  {
    title: 'Route-to-Market (RTM)',
    competency: 4,
    category: ['CMS & eCommerce'],
  },
  {
    title: 'Sales Force Automation (SFA)',
    competency: 4,
    category: ['CMS & eCommerce'],
  },
  {
    title: 'Distributor Management Systems (DMS)',
    competency: 4,
    category: ['CMS & eCommerce'],
  },
  {
    title: 'Digital Transformation',
    competency: 4,
    category: ['CMS & eCommerce'],
  },
  {
    title: 'eCommerce',
    competency: 4,
    category: ['CMS & eCommerce'],
  },

].map((skill) => ({ ...skill, category: skill.category.sort() }));

/**
 * Build categories from skills, all using the accent color token.
 */
function buildCategories(skillsList: Skill[]): Category[] {
  const uniqueCategories = Array.from(
    new Set(skillsList.flatMap(({ category }) => category)),
  ).sort();

  return uniqueCategories.map((category) => ({
    name: category,
    color: 'var(--color-accent)',
  }));
}

const categories: Category[] = buildCategories(skills);

export { categories, skills };
