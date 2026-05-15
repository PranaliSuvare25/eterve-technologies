export const siteStats = [
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 250, suffix: "+", label: "Happy Clients" },
  { value: 8, suffix: "+", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Technologies", href: "#technologies" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    id: 1,
    title: "Web Development",
    icon: "Globe",
    color: "#6366f1",
    description:
      "Crafting blazing-fast, pixel-perfect web applications using modern frameworks and best practices.",
    features: [
      "React & Next.js",
      "Node.js & GraphQL",
      "Performance Optimization",
      "SEO & Accessibility",
    ],
  },
  {
    id: 2,
    title: "Mobile Development",
    icon: "Smartphone",
    color: "#8b5cf6",
    description:
      "Native and cross-platform mobile apps that deliver exceptional user experiences on every device.",
    features: [
      "React Native & Flutter",
      "iOS & Android",
      "Offline-First Architecture",
      "App Store Optimization",
    ],
  },
  {
    id: 3,
    title: "UI/UX Design",
    icon: "Palette",
    color: "#ec4899",
    description:
      "Human-centered design that converts visitors into loyal customers through intuitive interfaces.",
    features: [
      "Design Systems",
      "Prototyping & Wireframing",
      "User Research",
      "Brand Identity",
    ],
  },
  {
    id: 4,
    title: "Cloud Solutions",
    icon: "Cloud",
    color: "#06b6d4",
    description:
      "Scalable, secure cloud infrastructure that grows with your business and keeps costs in check.",
    features: [
      "AWS & Azure",
      "Kubernetes & Docker",
      "CI/CD Pipelines",
      "Cost Optimization",
    ],
  },
  {
    id: 5,
    title: "AI & Machine Learning",
    icon: "Brain",
    color: "#10b981",
    description:
      "Intelligent automation and predictive analytics that turn your data into competitive advantage.",
    features: [
      "LLM Integration",
      "Computer Vision",
      "Predictive Analytics",
      "AI Chatbots",
    ],
  },
  {
    id: 6,
    title: "Digital Marketing",
    icon: "TrendingUp",
    color: "#f59e0b",
    description:
      "Data-driven campaigns that amplify your brand and drive measurable growth across every channel.",
    features: [
      "SEO & Content Strategy",
      "PPC Campaigns",
      "Social Media",
      "Conversion Rate Optimization",
    ],
  },
];

export const techStack = [
  { name: "React", icon: "SiReact", color: "#61DAFB" },
  { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff" },
  { name: "Node.js", icon: "SiNodedotjs", color: "#339933" },
  { name: "Python", icon: "SiPython", color: "#3776AB" },
  { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
  { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
  { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169E1" },
  { name: "AWS", icon: "SiAmazonwebservices", color: "#FF9900" },
  { name: "Docker", icon: "SiDocker", color: "#2496ED" },
  { name: "Kubernetes", icon: "SiKubernetes", color: "#326CE5" },
  { name: "Flutter", icon: "SiFlutter", color: "#02569B" },
  { name: "React Native", icon: "SiReact", color: "#61DAFB" },
  { name: "GraphQL", icon: "SiGraphql", color: "#E10098" },
  { name: "Redis", icon: "SiRedis", color: "#DC382D" },
  { name: "Nginx", icon: "SiNginx", color: "#009639" },
  { name: "Firebase", icon: "SiFirebase", color: "#FFCA28" },
];

export const portfolio = [
  {
    id: 1,
    title: "NexaBank Dashboard",
    category: "Web",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    description:
      "A real-time fintech dashboard with advanced analytics, multi-currency support, and AI-powered fraud detection.",
    outcome: "+340% transaction throughput",
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    id: 2,
    title: "MediTrack Mobile",
    category: "Mobile",
    tech: ["React Native", "Python", "AWS", "MongoDB"],
    description:
      "HIPAA-compliant healthcare app enabling remote patient monitoring, appointment scheduling, and telemedicine.",
    outcome: "2.1M+ active patients",
    gradient: "from-pink-500 to-rose-600",
  },
  {
    id: 3,
    title: "CloudOps Platform",
    category: "Cloud",
    tech: ["Kubernetes", "Docker", "AWS", "Terraform"],
    description:
      "Enterprise DevOps platform with automated scaling, cost intelligence, and multi-cloud orchestration.",
    outcome: "60% infrastructure cost reduction",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    id: 4,
    title: "Aria AI Assistant",
    category: "AI",
    tech: ["Python", "TensorFlow", "React", "Redis"],
    description:
      "Conversational AI platform with domain-specific fine-tuning, voice synthesis, and enterprise knowledge retrieval.",
    outcome: "4.9/5 user satisfaction",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: 5,
    title: "ShopFlow Commerce",
    category: "Web",
    tech: ["Next.js", "GraphQL", "PostgreSQL", "Stripe"],
    description:
      "Headless e-commerce platform with personalized recommendations, live inventory sync, and sub-second checkout.",
    outcome: "+220% conversion rate",
    gradient: "from-orange-500 to-amber-600",
  },
  {
    id: 6,
    title: "LogiTrack Fleet",
    category: "Mobile",
    tech: ["Flutter", "Firebase", "Node.js", "Google Maps"],
    description:
      "Real-time fleet management app with predictive maintenance alerts, route optimization, and driver analytics.",
    outcome: "35% fuel savings achieved",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: 7,
    title: "Sentinel Security",
    category: "Cloud",
    tech: ["Python", "AWS", "Elasticsearch", "Docker"],
    description:
      "Zero-trust security platform with AI-driven threat detection, automated incident response, and compliance reporting.",
    outcome: "99.99% threat detection accuracy",
    gradient: "from-red-500 to-pink-600",
  },
  {
    id: 8,
    title: "DataMind Analytics",
    category: "AI",
    tech: ["Python", "Apache Spark", "React", "PostgreSQL"],
    description:
      "Self-service business intelligence platform with natural language querying, automated insights, and predictive forecasting.",
    outcome: "10x faster data decisions",
    gradient: "from-blue-500 to-indigo-600",
  },
];

export const whyChooseUs = [
  {
    title: "Technical Excellence",
    description:
      "Senior engineers with 5+ years each in their domain, committed to clean code and best practices.",
    progress: 97,
    icon: "Code2",
  },
  {
    title: "On-Time Delivery",
    description:
      "Agile sprints, transparent project tracking, and proactive communication ensure we never miss a deadline.",
    progress: 94,
    icon: "Clock",
  },
  {
    title: "Client Satisfaction",
    description:
      "Our relentless focus on outcomes over outputs has earned us a 98% client retention rate.",
    progress: 98,
    icon: "Star",
  },
  {
    title: "Innovation Index",
    description:
      "We invest 20% of engineering time in R&D so your product benefits from the latest tech breakthroughs.",
    progress: 91,
    icon: "Lightbulb",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "CTO",
    company: "NexaBank",
    text: "Eterve completely transformed our legacy banking system into a modern, scalable platform. The team's technical depth and attention to UX detail were unmatched. We shipped 3 months ahead of schedule.",
    rating: 5,
  },
  {
    id: 2,
    name: "James Okafor",
    role: "CEO",
    company: "MediTrack Health",
    text: "Choosing Eterve for our telehealth app was the best product decision we made. They navigated complex HIPAA requirements without slowing down development velocity. Absolutely world-class team.",
    rating: 5,
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "VP Engineering",
    company: "CloudOps Inc.",
    text: "The Kubernetes migration that two previous vendors failed to complete, Eterve delivered in eight weeks. Their cloud engineers are genuinely among the best I've worked with in 15 years.",
    rating: 5,
  },
  {
    id: 4,
    name: "Lucas Fernández",
    role: "Founder",
    company: "ShopFlow",
    text: "Our conversion rate jumped 220% after Eterve rebuilt our e-commerce frontend. The performance optimizations and UX improvements they shipped were game-changing for our bottom line.",
    rating: 5,
  },
  {
    id: 5,
    name: "Aiko Tanaka",
    role: "Head of AI",
    company: "DataMind Corp.",
    text: "The AI platform Eterve built for us processes 50 million events daily with sub-100ms latency. Their ML engineers understood our business domain immediately and delivered beyond scope.",
    rating: 5,
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    icon: "Search",
    description:
      "Deep dive into your business goals, user needs, and technical landscape to define a clear project roadmap.",
  },
  {
    step: "02",
    title: "Planning",
    icon: "Map",
    description:
      "Detailed sprint planning, architecture design, tech stack selection, and resource allocation for zero surprises.",
  },
  {
    step: "03",
    title: "Design",
    icon: "Pen",
    description:
      "Wireframes, prototypes, and high-fidelity UI designs reviewed and approved before a single line of code is written.",
  },
  {
    step: "04",
    title: "Development",
    icon: "Terminal",
    description:
      "Agile development with bi-weekly demos, continuous integration, automated testing, and transparent progress tracking.",
  },
  {
    step: "05",
    title: "Testing",
    icon: "CheckCircle",
    description:
      "Comprehensive QA covering unit, integration, performance, security, and accessibility — nothing ships untested.",
  },
  {
    step: "06",
    title: "Launch",
    icon: "Rocket",
    description:
      "Zero-downtime deployment, post-launch monitoring, hypercare support, and knowledge transfer to your team.",
  },
];

export const faqItems = [
  {
    q: "What industries do you serve?",
    a: "We work across fintech, healthcare, e-commerce, logistics, SaaS, and enterprise software. Our teams are trained to absorb domain context quickly, so we can deliver specialized solutions regardless of industry.",
  },
  {
    q: "How long does a typical project take?",
    a: "Project timelines depend on scope and complexity. A focused MVP typically takes 6–10 weeks. Full-scale platforms range from 3–9 months. We always provide a detailed timeline in the proposal phase.",
  },
  {
    q: "Do you offer post-launch support?",
    a: "Yes. Every project includes 90 days of post-launch support at no additional cost. Beyond that, we offer flexible retainer plans covering maintenance, monitoring, performance optimization, and new feature development.",
  },
  {
    q: "How do you handle intellectual property?",
    a: "All code, designs, and deliverables are 100% your property upon final payment. We sign comprehensive NDAs and IP assignment agreements before any work begins.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Absolutely. We seamlessly embed into existing engineering teams as a staff augmentation partner, or operate independently as a full delivery team — whatever model fits your organization.",
  },
  {
    q: "What is your development methodology?",
    a: "We use Agile Scrum with two-week sprints, daily standups, and bi-weekly client demos. Every sprint includes full regression testing so you always have a shippable product.",
  },
  {
    q: "How do you ensure code quality?",
    a: "Every pull request goes through peer code review, automated linting, unit test coverage gates, and static analysis. We maintain >85% test coverage across all client projects.",
  },
  {
    q: "Do you build MVPs for startups?",
    a: "Yes, and we love it. Our MVP methodology helps startups validate ideas fast and affordably. We've helped 40+ early-stage companies raise seed and Series A funding off our work.",
  },
];

export const contactInfo = {
  email: "hello@eterve.tech",
  phone: "+1 (415) 801-9400",
  address: "340 Pine Street, Suite 800, San Francisco, CA 94104",
  linkedin: "https://linkedin.com/company/eterve",
  twitter: "https://twitter.com/etervetech",
  github: "https://github.com/eterve",
};

export const heroRoles = [
  "Web Development",
  "Mobile Apps",
  "Cloud Solutions",
  "AI Integration",
  "UI/UX Design",
];
