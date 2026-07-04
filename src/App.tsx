import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaAws,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaJenkins,
  FaLinux,
  FaPython,
  FaServer,
  FaRocket,
  FaShieldAlt,
  FaCloud,
  FaCode,
  FaDownload,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaBriefcase,
  FaGraduationCap,
  FaTools,
  FaUserAstronaut,
  FaJava,
  FaSearch
} from 'react-icons/fa';
import {
  SiKubernetes,
  SiTerraform,
  SiPrometheus,
  SiGrafana,
  SiHelm,
  SiAnsible,
  SiGitlab,
  SiMysql,
  SiMongodb,
  SiSnyk,
  SiTrivy,
  SiReact
} from 'react-icons/si';
import { GiShieldBounces, GiCube } from 'react-icons/gi';

const navItems = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Certifications', 'Education', 'Contact'];

const floatingIcons = [
  { icon: <FaAws />, label: 'AWS' },
  { icon: <FaDocker />, label: 'Docker' },
  { icon: <SiKubernetes />, label: 'Kubernetes' },
  { icon: <SiTerraform />, label: 'Terraform' },
  { icon: <FaJenkins />, label: 'Jenkins' },
  { icon: <FaGithub />, label: 'GitHub' },
  { icon: <FaLinux />, label: 'Linux' },
  { icon: <FaPython />, label: 'Python' },
  { icon: <SiPrometheus />, label: 'Prometheus' },
  { icon: <SiGrafana />, label: 'Grafana' }
];

const skillGroups = [
  {
    category: 'Cloud',
    skills: [
      { name: 'AWS', icon: FaAws, tooltip: 'Cloud infrastructure and services' },
      { name: 'EC2', icon: FaServer, tooltip: 'Compute and scalable hosting' },
      { name: 'EKS', icon: SiKubernetes, tooltip: 'Managed Kubernetes orchestration' },
      { name: 'IAM', icon: FaShieldAlt, tooltip: 'Identity and access management' },
      { name: 'S3', icon: FaCloud, tooltip: 'Object storage and backups' },
      { name: 'CloudFormation', icon: FaCloud, tooltip: 'Infrastructure as code' }
    ]
  },
  {
    category: 'DevOps',
    skills: [
      { name: 'Docker', icon: FaDocker, tooltip: 'Containerization' },
      { name: 'Kubernetes', icon: SiKubernetes, tooltip: 'Container orchestration' },
      { name: 'Helm', icon: SiHelm, tooltip: 'Package management for Kubernetes' },
      { name: 'Terraform', icon: SiTerraform, tooltip: 'Multi-cloud IaC' },
      { name: 'Ansible', icon: SiAnsible, tooltip: 'Configuration automation' },
      { name: 'Jenkins', icon: FaJenkins, tooltip: 'CI/CD pipelines' },
      { name: 'GitLab CI/CD', icon: SiGitlab, tooltip: 'Pipelines and registry' },
      { name: 'Git', icon: FaGitAlt, tooltip: 'Version control' },
      { name: 'GitHub', icon: FaGithub, tooltip: 'Automation and collaboration' },
      { name: 'Linux', icon: FaLinux, tooltip: 'Operating system automation' },
      { name: 'Bash', icon: FaCode, tooltip: 'Shell scripting' }
    ]
  },
  {
    category: 'Programming',
    skills: [
      { name: 'Python', icon: FaPython, tooltip: 'Automation and scripting' },
      { name: 'Java', icon: FaJava, tooltip: 'Backend systems' },
      { name: 'ReactJS', icon: SiReact, tooltip: 'Frontend UI development' }
    ]
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MySQL', icon: SiMysql, tooltip: 'Relational database' },
      { name: 'MongoDB', icon: SiMongodb, tooltip: 'Document database' }
    ]
  },
  {
    category: 'Monitoring',
    skills: [
      { name: 'Prometheus', icon: SiPrometheus, tooltip: 'Metrics collection' },
      { name: 'Grafana', icon: SiGrafana, tooltip: 'Visual dashboards' }
    ]
  },
  {
    category: 'DevSecOps',
    skills: [
      { name: 'SonarQube', icon: FaShieldAlt, tooltip: 'Code quality analysis' },
      { name: 'OWASP ZAP', icon: FaShieldAlt, tooltip: 'Security testing' },
      { name: 'Snyk', icon: SiSnyk, tooltip: 'Dependency security' },
      { name: 'Trivy', icon: SiTrivy, tooltip: 'Container and IaC scanning' },
      { name: 'Semgrep', icon: FaSearch, tooltip: 'Static analysis' }
    ]
  }
];

const experience = [
  {
    title: 'DevOps Engineer Intern',
    company: 'Altimetrik India',
    period: 'October 2024 – October 2025',
    highlights: [
      'Designed CI/CD pipelines using Jenkins and GitLab CI/CD.',
      'Reduced manual deployment effort by 45%.',
      'Containerized microservices using Docker.',
      'Deployed applications to AWS EKS.',
      'Automated infrastructure provisioning using Terraform and Ansible.',
      'Integrated SonarQube, OWASP ZAP, Trivy, and Snyk.',
      'Implemented monitoring using Prometheus and Grafana.',
      'Managed Kubernetes workloads with rolling updates and zero-downtime deployments.'
    ]
  }
];

const certifications = [
  'Docker & Kubernetes: The Complete Guide',
  'Terraform for Beginners',
  'CI/CD with Jenkins Pipelines',
  'Flask + Python Bootcamp',
  'Introduction to Cybersecurity Tools & Attacks',
  'AWS IAM'
];

const services = [
  'Cloud Infrastructure',
  'CI/CD Automation',
  'Docker Containerization',
  'Kubernetes Deployment',
  'AWS Migration',
  'Infrastructure as Code',
  'DevSecOps Implementation',
  'Monitoring & Alerting'
];

const stats = [
  { value: 1, suffix: '+', label: 'Years Experience' },
  { value: 15, suffix: '+', label: 'DevOps Technologies' },
  { value: 10, suffix: '+', label: 'Cloud Tools' },
  { value: 100, suffix: '%', label: 'Deployment Automation Focus' },
  { value: 45, suffix: '%', label: 'Manual Deployment Reduction' },
  { value: 40, suffix: '%', label: 'Infrastructure Provisioning Improvement' }
];

function AnimatedCounter({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [end]);

  return <span>{count}{suffix}</span>;
}

function App() {
  const [isDark, setIsDark] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoaded(true), 1200);
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className={isDark ? 'dark' : ''}>
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950"
          >
            <div className="rounded-full border border-cyan-400/40 border-t-cyan-300 px-8 py-4 text-sm uppercase tracking-[0.5em] text-slate-100">
              Initializing Experience...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-slate-950 text-slate-100 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
        <div className="fixed inset-x-0 top-0 z-50 h-1 bg-slate-800/80">
          <div className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400" style={{ width: `${scrollProgress * 100}%` }} />
        </div>

        <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
            <a href="#home" className="text-lg font-semibold tracking-[0.3em] text-slate-100">SONIA</a>
            <div className="hidden items-center gap-6 md:flex">
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-slate-300 transition hover:text-cyan-300">
                  {item}
                </a>
              ))}
            </div>
            <button
              onClick={() => setIsDark((prev) => !prev)}
              className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              {isDark ? 'Light' : 'Dark'}
            </button>
          </nav>
        </header>

        <main id="home" className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute left-[-10%] top-16 h-72 w-72 rounded-full bg-blue-600/25 blur-3xl" />
            <div className="absolute right-[-8%] top-24 h-80 w-80 rounded-full bg-violet-600/25 blur-3xl" />
            <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />
            {[...Array(20)].map((_, index) => (
              <div
                key={index}
                className="absolute h-2 w-2 rounded-full bg-white/20"
                style={{
                  top: `${10 + index * 4}%`,
                  left: `${5 + (index % 8) * 12}%`,
                  animation: `float ${4 + (index % 4)}s ease-in-out infinite`
                }}
              />
            ))}
          </div>

          <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-32">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                <GiShieldBounces /> Available for impactful DevOps roles
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold leading-tight sm:text-6xl">Gurramavari Sonia</h1>
                <p className="text-2xl font-medium text-slate-300 sm:text-3xl">DevOps Engineer</p>
                <p className="text-xl font-medium text-cyan-300">Cloud Engineer • AWS | Kubernetes | DevSecOps</p>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-slate-400">
                Building secure, scalable, and automated cloud infrastructure through modern CI/CD, container orchestration, and DevSecOps practices.
              </p>
              <p className="max-w-2xl text-base leading-8 text-slate-400">
                DevOps Engineer with 1 year of hands-on experience designing CI/CD pipelines, containerizing applications, automating cloud infrastructure, and implementing DevSecOps practices. Passionate about highly available, secure, and scalable cloud-native systems using AWS, Kubernetes, Docker, Terraform, and modern automation tools.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-medium text-white shadow-premium transition hover:scale-105">Hire Me</a>
                <a href="#projects" className="rounded-full border border-white/15 bg-white/10 px-6 py-3 font-medium text-slate-100 transition hover:border-cyan-400/40 hover:text-cyan-300">View Projects</a>
                <a href="/Sonia_Resume.pdf" className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-6 py-3 font-medium text-cyan-300 transition hover:scale-105">Download Resume <FaDownload className="ml-2 inline" /></a>
              </div>
              <div className="flex flex-wrap gap-3 pt-2 text-sm text-slate-400">
                {['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitHub', 'Linux', 'Python', 'Prometheus', 'Grafana'].map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{tag}</span>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative mx-auto w-full max-w-xl">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-500/30 via-violet-500/20 to-cyan-400/30 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur-xl">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Profile Snapshot</p>
                    <h2 className="text-2xl font-semibold text-white">Cloud Native Engineer</h2>
                  </div>
                  <div className="rounded-full border border-cyan-400/40 bg-cyan-400/10 p-3 text-cyan-300">
                    <FaUserAstronaut size={24} />
                  </div>
                </div>
                <div className="mb-6 flex items-center gap-6 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <img
                    src="/profile-photo.jpg"
                    alt="Sonia Gurramavari"
                    className="h-24 w-24 rounded-full border border-cyan-400/30 object-cover shadow-lg shadow-cyan-500/20"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-white">Sonia Gurramavari</h3>
                    <p className="text-slate-400">1 year DevOps experience • Intern at Altimetrik</p>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {['CI/CD Pipelines', 'AWS EKS', 'Terraform', 'Monitoring'].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                      <div className="text-sm text-slate-400">{item}</div>
                      <div className="mt-2 text-lg font-semibold text-white">Enabled</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {floatingIcons.map(({ icon, label }, index) => (
                    <motion.div
                      key={label}
                      initial={{ y: 0 }}
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 2.8 + index * 0.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="rounded-full border border-white/10 bg-slate-800/80 p-3 text-xl text-cyan-300"
                      title={label}
                    >
                      {icon}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </section>
        </main>

        <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="About Me" title="A cloud-native engineer focused on reliability, security, and automation" description="I enjoy turning infrastructure complexity into resilient systems that ship faster and stay secure." />
          <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <img
                src="/profile-photo.jpg"
                alt="Sonia Gurramavari"
                className="mb-6 h-28 w-28 rounded-full border border-cyan-400/30 object-cover shadow-lg shadow-cyan-500/20"
              />
              <p className="text-lg leading-8 text-slate-400">
                I bring 1 year of practical DevOps experience, a strong foundation in Kubernetes, Docker, Terraform, AWS, and a clear passion for building secure automation pipelines.
              </p>
              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <div className="flex items-center gap-3"><FaBriefcase className="text-cyan-300" /> Worked as DevOps Engineer Intern at Altimetrik India</div>
                <div className="flex items-center gap-3"><FaShieldAlt className="text-cyan-300" /> Built complete DevSecOps pipelines</div>
                <div className="flex items-center gap-3"><GiCube className="text-cyan-300" /> Strong grasp of Kubernetes, Docker, Terraform and AWS</div>
                <div className="flex items-center gap-3"><FaRocket className="text-cyan-300" /> Excited by Infrastructure as Code and Platform Engineering</div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-800/80 p-8 backdrop-blur-xl">
              <div className="space-y-6">
                {[
                  ['1 year', 'DevOps Engineering experience'],
                  ['DevSecOps', 'Pipelines, scanning, secure shipping'],
                  ['Kubernetes', 'Container orchestration and reliability'],
                  ['Cloud Native', 'Automation and platform engineering']
                ].map(([title, text]) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <h3 className="text-xl font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-slate-400">{text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="Tech Stack" title="A polished toolkit built for modern cloud delivery" description="Every skill is chosen to support secure, scalable, and automated engineering workflows." />
          <div className="mt-12 space-y-10">
            {skillGroups.map((group, index) => (
              <motion.div key={group.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: index * 0.05 }}>
                <h3 className="mb-6 text-2xl font-semibold text-white">{group.category}</h3>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {group.skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <div key={skill.name} className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/10" title={skill.tooltip}>
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/60 to-cyan-400/40 text-2xl text-cyan-200">
                          <Icon />
                        </div>
                        <h4 className="text-lg font-medium text-white">{skill.name}</h4>
                        <p className="mt-2 text-sm text-slate-400">{skill.tooltip}</p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="Experience" title="A growth-focused engineering journey" description="Building robust delivery systems in fast-moving team environments." />
          <div className="mt-12 space-y-8">
            {experience.map((item, index) => (
              <motion.div key={item.company} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }} className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-800/70 p-8 backdrop-blur-xl">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{item.period}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{item.company}</h3>
                    <p className="text-lg text-slate-300">{item.title}</p>
                  </div>
                  <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">Agile Delivery</div>
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <div key={highlight} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-300">
                      {highlight}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="Featured Project" title="QueryMaster" description="Enterprise database query management platform with RBAC, audit logs, and secure cloud deployment." />
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mt-12 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/85 to-slate-800/80 shadow-2xl backdrop-blur-xl">
            <div className="grid gap-10 p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Enterprise Database Query Management Platform</p>
                <h3 className="mt-4 text-3xl font-semibold text-white">Secure SQL and MongoDB query execution with control and visibility</h3>
                <p className="mt-6 text-lg leading-8 text-slate-400">
                  Built a full-stack enterprise platform enabling secure execution of SQL and MongoDB queries with role-based access control, audit logging, query history, and automated cloud-native deployment.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {['ReactJS', 'Flask', 'Docker', 'Kubernetes', 'AWS EKS', 'GitLab CI/CD', 'MySQL', 'MongoDB', 'RBAC', 'DevSecOps'].map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">{tech}</span>
                  ))}
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {['RBAC Authentication', 'Audit Logs', 'Dockerized Application', 'Responsive Dashboard'].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-300">{item}</div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href="#contact" className="rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 font-medium text-white transition hover:scale-105">Live Demo</a>
                  <a href="#contact" className="rounded-full border border-white/15 bg-white/10 px-5 py-3 font-medium text-slate-100 transition hover:border-cyan-400/40 hover:text-cyan-300">GitHub Repository</a>
                  <a href="#contact" className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 font-medium text-cyan-300 transition hover:scale-105">Case Study</a>
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6">
                <div className="rounded-[1.25rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-blue-600/10 p-6">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Security & Delivery</span>
                    <span className="text-cyan-300">95%</span>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-slate-800">
                    <div className="h-2 w-[95%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                  </div>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {['SonarQube', 'OWASP ZAP', 'Snyk', 'Trivy'].map((tool) => (
                      <div key={tool} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-sm text-slate-300">{tool}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="certifications" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="Certifications" title="Credentials that reinforce hands-on execution" description="Continuous learning keeps my delivery pipelines grounded in modern practices." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {certifications.map((item, index) => (
              <motion.div key={item} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/40">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/60 to-cyan-400/40 text-cyan-200"><FaGraduationCap /></div>
                <h3 className="text-xl font-semibold text-white">{item}</h3>
                <p className="mt-3 text-slate-400">Applied learning in modern cloud and automation workflows.</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="education" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="Education" title="Academic foundation with strong technical performance" description="Consistently strong academics aligned with engineering excellence." />
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {[
              { degree: 'B.Tech', field: 'Electronics and Communication Engineering', institution: 'Rajiv Gandhi University of Knowledge Technologies', score: 'CGPA 9.08' },
              { degree: 'HSC', field: '', institution: '', score: 'CGPA 9.45' },
              { degree: 'SSC', field: '', institution: '', score: 'CGPA 9.8' }
            ].map((item) => (
              <motion.div key={item.degree} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl">
                <div className="mb-4 flex justify-center text-cyan-300"><FaGraduationCap size={26} /></div>
                <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
                <p className="mt-2 text-slate-300">{item.field}</p>
                <p className="mt-2 text-slate-400">{item.institution}</p>
                <p className="mt-6 text-2xl font-semibold text-cyan-300">{item.score}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="Why Hire Me" title="Impact-oriented delivery with measurable engineering value" description="I combine reliability, security, and automation to make cloud platforms faster to ship and easier to scale." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-800/70 p-8 text-center backdrop-blur-xl">
                <div className="text-4xl font-semibold text-cyan-300"><AnimatedCounter end={stat.value} suffix={stat.suffix} /></div>
                <p className="mt-3 text-slate-300">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="Services" title="Engineering support that scales with your platform" description="From cloud foundations to secure delivery pipelines, I can help teams move faster with confidence." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <motion.div key={service} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.04 }} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/40">
                <div className="mb-4 text-cyan-300"><FaTools /></div>
                <h3 className="text-lg font-semibold text-white">{service}</h3>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-800/70 p-8 shadow-2xl backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Contact</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">Let’s build a more reliable cloud platform.</h2>
              <p className="mt-4 text-lg leading-8 text-slate-400">Open to full-time DevOps, Cloud Engineer, and platform engineering opportunities.</p>
              <div className="mt-8 space-y-4 text-slate-300">
                <a href="mailto:soniagurramvari@gmail.com" className="flex items-center gap-3 transition hover:text-cyan-300">
                  <FaEnvelope className="text-cyan-300" /> soniagurramvari@gmail.com
                </a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-cyan-300">
                  <FaLinkedin className="text-cyan-300" /> LinkedIn Profile
                </a>
                <a href="https://github.com/" target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-cyan-300">
                  <FaGithub className="text-cyan-300" /> GitHub Profile
                </a>
                <div className="flex items-center gap-3"><FaMapMarkerAlt className="text-cyan-300" /> Bengaluru, Karnataka</div>
              </div>
            </div>
            <form className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input className="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="Name" />
                <input className="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="Email" />
              </div>
              <input className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="Subject" />
              <textarea className="min-h-[140px] w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="Message" />
              <button className="rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-medium text-white transition hover:scale-105">Send Message</button>
            </form>
          </div>
        </section>

        <footer className="border-t border-white/10 bg-slate-950/80">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between lg:px-8">
            <p>© 2026 Sonia Gurramavari. Crafted for modern cloud engineering teams.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#home" className="hover:text-cyan-300">Back to Top</a>
              <a href="/Sonia_Resume.pdf" className="hover:text-cyan-300">Resume</a>
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-cyan-300">GitHub</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-cyan-300">LinkedIn</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-slate-400">{description}</p>
    </div>
  );
}

export default App;
