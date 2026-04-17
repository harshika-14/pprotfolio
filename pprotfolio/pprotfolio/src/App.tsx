/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, ReactNode, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  Moon,
  Sun,
  Search,
  Code2,
  Palette,
  Layout,
  Send,
  ChevronRight,
  Terminal,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/pprotfolio/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/pprotfolio/components/ui/card';
import { Input } from '@/pprotfolio/components/ui/input';
import { Textarea } from '@/pprotfolio/components/ui/textarea';
import { Badge } from '@/pprotfolio/components/ui/badge';
import { Switch } from '@/pprotfolio/components/ui/switch';
import { Label } from '@/pprotfolio/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/pprotfolio/components/ui/tabs';

// --- Types ---

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  link: string;
  category: string;
}

interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
}

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// --- Mock Data ---

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Smart Parking Automation",
    description: "IoT-based solution using IR sensors and ESP8266 for real-time parking availability detection.",
    image: "https://picsum.photos/seed/parking/800/600",
    tech: ["IoT", "IR Sensors", "ESP8266", "Automation"],
    link: "https://github.com/harshika-14",
    category: "Robotics & IoT"
  },
  {
    id: 2,
    title: "Firefighting Drone",
    description: "AI-assisted drone prototype designed for detecting and suppressing fire hazards in real-time.",
    image: "https://picsum.photos/seed/drone/800/600",
    tech: ["AI", "Robotics", "Sensors", "Python"],
    link: "https://github.com/harshika-14",
    category: "Robotics & IoT"
  },
  {
    id: 3,
    title: "Freelance Web Projects",
    description: "Designed and built responsive websites for small businesses and college events focusing on brand identity.",
    image: "https://picsum.photos/seed/freelance/800/600",
    tech: ["HTML", "CSS", "JavaScript", "PHP"],
    link: "https://github.com/harshika-14",
    category: "Web Development"
  },
  {
    id: 4,
    title: "Personal Portfolio",
    description: "A modern, responsive portfolio showcasing design and development work with a minimal aesthetic.",
    image: "https://picsum.photos/seed/portfolio-v2/800/600",
    tech: ["React", "Tailwind", "Motion", "shadcn/ui"],
    link: "https://github.com/harshika-14",
    category: "Web Development"
  }
];

const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "Freelance Graphic & Web Designer",
    company: "Self-employed",
    period: "2023 - Present",
    description: "Developing professional websites and graphic campaigns for multiple clients and college events."
  },
  {
    id: 2,
    role: "Technical Lead",
    company: "Hackblitz Hackathon",
    period: "2025",
    description: "Oversaw design and web setup; ensured technical smoothness during the event. Recognized for outstanding contribution."
  },
  {
    id: 3,
    role: "Lead Designer",
    company: "ACM Student Chapter",
    period: "2024 - Present",
    description: "Designing posters, branding materials, and digital assets for various technical events."
  }
];

const SKILLS = [
  "HTML", "CSS", "JavaScript", "PHP", "SQL", "MERN Stack",
  "Python", "C", "C++",
  "Canva (Advanced)", "Figma",
  "IoT", "Sensors", "Robotics"
];

// --- Components ---

const SectionHeading = ({ children, subtitle }: { children: ReactNode, subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl font-bold tracking-tight mb-2"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-muted-foreground text-lg"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<{ type: 'idle' | 'error' | 'success'; message: string }>({
    type: 'idle',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const navItems = [
    { label: 'Work', id: 'work' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Contact', id: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsMobileNavOpen(false);
  };

  const handleResumeOpen = () => {
    window.open('/resume.pdf', '_blank');
  };

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setFormStatus({ type: 'error', message: 'Please fill all fields before sending.' });
      return;
    }

    setIsSubmitting(true);
    setFormStatus({ type: 'idle', message: '' });

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

    try {
      const response = await fetch(`${apiBaseUrl}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || 'Unable to send message right now.');
      }

      setFormStatus({ type: 'success', message: 'Message sent successfully.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong. Please try again.';
      setFormStatus({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesTab = activeTab === "All" || project.category === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [searchQuery, activeTab]);

  const categories = ["All", ...Array.from(new Set(PROJECTS.map(p => p.category)))];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans transition-colors duration-300">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b-2 border-foreground/10 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter"
          >
            HARSHIKA BIGHANE.
          </motion.div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="hover:text-primary transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Sun className="h-4 w-4 text-muted-foreground" />
              <Switch checked={isDarkMode} onCheckedChange={toggleDarkMode} id="dark-mode" />
              <Moon className="h-4 w-4 text-muted-foreground" />
            </div>
            <Button variant="outline" className="hidden sm:flex border-2 border-foreground/10 hover:border-foreground/20 rounded-xl" onClick={handleResumeOpen}>
              <Download className="mr-2 h-4 w-4" /> Resume
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-xl"
              onClick={() => setIsMobileNavOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {isMobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        <AnimatePresence>
          {isMobileNavOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden border-t border-foreground/10 bg-background/95 backdrop-blur-md"
            >
              <div className="container mx-auto px-5 md:px-8 py-4 flex flex-col gap-2">
                {navItems.map((item) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className="justify-start rounded-xl"
                    onClick={() => scrollToSection(item.id)}
                  >
                    {item.label}
                  </Button>
                ))}
                <Button variant="outline" className="rounded-xl mt-1" onClick={handleResumeOpen}>
                  <Download className="mr-2 h-4 w-4" /> Resume
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="container mx-auto px-5 md:px-8 py-12 space-y-32">
        {/* Hero Section */}
        <section className="min-h-[70vh] flex flex-col justify-center items-start max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-6 px-4 py-1 text-sm rounded-full border-2 border-foreground/5">
              Available for Internships & Freelance
            </Badge>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.9] mb-8">
              Hi, I'm Harshika. <br />
              <span className="text-muted-foreground">Designer & Developer.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
              Creative designer and developer with a strong interest in graphics, UI/UX, and web development. Skilled in Canva, Figma, and front-end technologies.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="h-14 px-8 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1" onClick={() => scrollToSection('work')}>
                View Projects <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-2xl border-2 border-foreground/10 hover:border-foreground/20 hover:bg-foreground/5 transition-all" onClick={() => scrollToSection('contact')}>
                Contact Me
              </Button>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeading subtitle="A little bit about my journey and what drives me.">
              About Me
            </SectionHeading>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a creative and detail-oriented designer with a strong interest in graphics, UI/UX, and web development. I'm currently pursuing my B.Tech in CSE.
              </p>
              <p>
                My approach combines technical skills in programming with creative design intuition. I have a growing knowledge of IoT and automation, which I apply to innovative projects like firefighting drones and smart parking systems.
              </p>
              <div className="pt-4">
                <h4 className="font-bold text-foreground mb-4">Education</h4>
                <div className="border-l-2 border-primary pl-4 py-1">
                  <p className="font-medium text-foreground">B. Tech in Computer Science Engineering</p>
                  <p className="text-sm">Jhulelal Institute of Technology, Nagpur</p>
                  <p className="text-sm font-bold">2023 - PRESENT</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-foreground/5 rounded-3xl p-8 border-2 border-foreground/10">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Terminal className="h-6 w-6" /> Technical Stack
            </h3>
            <div className="flex flex-wrap gap-3">
              {SKILLS.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Badge className="px-4 py-2 text-base rounded-xl border-2 border-foreground/10 bg-background text-foreground hover:bg-primary hover:text-primary-foreground transition-all cursor-default">
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </div>
            <div className="mt-12 p-6 bg-background rounded-2xl border-2 border-foreground/5">
              <h4 className="font-bold mb-4">Leadership & Activities</h4>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                  <p><span className="font-bold">Secretary, NSS:</span> Led village camps and social initiatives, managed volunteer teams.</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                  <p><span className="font-bold">Event Lead:</span> Managed decoration and backstage for major college events (Jallosh 2K25).</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="work">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <SectionHeading subtitle="Selected projects that showcase my technical and creative skills.">
              Projects
            </SectionHeading>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects..."
                  className="pl-10 rounded-xl border-2 border-foreground/10 focus:border-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full sm:w-auto">
                <TabsList className="rounded-xl border-2 border-foreground/10 p-1 h-auto bg-background">
                  {categories.map(cat => (
                    <TabsTrigger key={cat} value={cat} className="rounded-lg px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      {cat}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  className="w-full"
                >
                  <Card className="group h-full overflow-hidden border border-foreground/15 rounded-lg hover:border-primary/50 transition-all duration-200 hover:shadow-md bg-card flex flex-col">
                    <div className="aspect-[16/9] overflow-hidden relative">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Button variant="secondary" size="sm" className="rounded-md h-8 px-3 text-xs" onClick={() => window.open(project.link, '_blank')}>
                          View Details
                        </Button>
                      </div>
                    </div>
                    <CardHeader className="pb-2 pt-4 px-4">
                      <div className="flex justify-between items-start mb-2">
                        <CardTitle className="text-base font-bold leading-snug">{project.title}</CardTitle>
                        <Badge variant="outline" className="rounded-sm border border-foreground/15 text-[10px] px-2 py-0.5">{project.category}</Badge>
                      </div>
                      <CardDescription className="text-xs line-clamp-2">
                        {project.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0 px-4 pb-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map(t => (
                          <Badge key={t} variant="secondary" className="rounded-sm text-[10px] font-medium bg-foreground/5 text-foreground border-none px-2 py-0.5">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="border-t border-foreground/10 pt-3 pb-3 px-4 mt-auto">
                      <Button variant="ghost" className="w-full h-8 rounded-md text-xs hover:bg-primary hover:text-primary-foreground group/btn" onClick={() => window.open(project.link, '_blank')}>
                        View Project <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 bg-foreground/5 rounded-3xl border-2 border-dashed border-foreground/10">
              <p className="text-muted-foreground text-lg">No projects found matching your criteria.</p>
              <Button variant="link" onClick={() => { setSearchQuery(""); setActiveTab("All"); }}>
                Clear all filters
              </Button>
            </div>
          )}
        </section>

        {/* Experience Section */}
        <section className="max-w-4xl mx-auto">
          <SectionHeading subtitle="My professional journey and leadership roles.">
            Experience
          </SectionHeading>
          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-foreground/10 before:to-transparent">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-foreground/10 bg-background group-hover:border-primary transition-colors z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-3xl border-2 border-foreground/10 bg-card hover:border-primary/30 transition-all shadow-sm hover:shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <Badge variant="secondary" className="w-fit rounded-lg">{exp.period}</Badge>
                  </div>
                  <p className="text-primary font-medium mb-4">{exp.company}</p>
                  <p className="text-muted-foreground">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section id="services">
          <SectionHeading subtitle="What I offer to help you bring your ideas to life.">
            Services
          </SectionHeading>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Web Design", icon: Palette, desc: "Creating visually stunning and highly functional websites that capture your brand's essence." },
              { title: "UI/UX Design", icon: Layout, desc: "Designing intuitive user interfaces and seamless experiences that keep users engaged." },
              { title: "Development", icon: Code2, desc: "Building robust, scalable, and high-performance web applications using modern stacks." }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-3xl border-2 border-foreground/10 bg-card hover:border-primary transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <service.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="grid md:grid-cols-2 gap-16">
          <div>
            <SectionHeading subtitle="Let's build something amazing together.">
              Get in Touch
            </SectionHeading>
            <div className="space-y-8">
              <p className="text-lg text-muted-foreground">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
              <div className="space-y-4">
                <a href="mailto:harshikabighane868@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl border-2 border-foreground/5 hover:border-primary/30 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-all">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email me at</p>
                    <p className="font-bold">harshikabighane868@gmail.com</p>
                  </div>
                </a>
                <div className="flex gap-4">
                  <a href="https://linkedin.com/in/harshika-bighane-1a9b4629a" target="_blank" rel="noreferrer" className="flex-1 flex items-center gap-4 p-4 rounded-2xl border-2 border-foreground/5 hover:border-primary/30 transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-all">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <p className="font-bold">LinkedIn</p>
                  </a>
                  <a href="https://github.com/harshika-14" target="_blank" rel="noreferrer" className="flex-1 flex items-center gap-4 p-4 rounded-2xl border-2 border-foreground/5 hover:border-primary/30 transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-all">
                      <Github className="h-5 w-5" />
                    </div>
                    <p className="font-bold">GitHub</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-foreground/5 p-8 rounded-3xl border-2 border-foreground/10">
            <form className="space-y-6" onSubmit={handleContactSubmit}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your Name"
                    className="rounded-xl border-2 border-foreground/10 bg-background h-12"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="rounded-xl border-2 border-foreground/10 bg-background h-12"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="How can I help?"
                  className="rounded-xl border-2 border-foreground/10 bg-background h-12"
                  value={formData.subject}
                  onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  className="rounded-xl border-2 border-foreground/10 bg-background min-h-[150px]"
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                />
              </div>
              <Button disabled={isSubmitting} className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-70">
                {isSubmitting ? 'Sending...' : 'Send Message'} <Send className="ml-2 h-5 w-5" />
              </Button>
              {formStatus.type !== 'idle' && (
                <p className={`text-sm ${formStatus.type === 'error' ? 'text-red-500' : 'text-green-600'}`}>
                  {formStatus.message}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-foreground/10 py-12 mt-32">
        <div className="container mx-auto px-5 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-xl font-bold tracking-tighter mb-2">HARSHIKA BIGHANE.</p>
            <p className="text-muted-foreground text-sm">© 2026 Harshika Bighane. All rights reserved.</p>
          </div>
          <div className="flex gap-8 text-sm font-medium text-muted-foreground">
            <button type="button" className="hover:text-primary transition-colors" onClick={() => scrollToSection('about')}>About</button>
            <button type="button" className="hover:text-primary transition-colors" onClick={() => scrollToSection('services')}>Services</button>
            <a href="mailto:harshikabighane868@gmail.com" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <div className="flex gap-4">
            <Button variant="ghost" size="icon" className="rounded-xl hover:bg-primary hover:text-primary-foreground" onClick={() => window.open('https://linkedin.com/in/harshika-bighane-1a9b4629a', '_blank')}>
              <Linkedin className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-xl hover:bg-primary hover:text-primary-foreground" onClick={() => window.open('https://github.com/harshika-14', '_blank')}>
              <Github className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-xl hover:bg-primary hover:text-primary-foreground" onClick={() => window.location.href = 'mailto:harshikabighane868@gmail.com'}>
              <Mail className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
