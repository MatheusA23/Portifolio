"use client";

import React, { useState, useEffect } from 'react';
// 1. Adicionei 'Variants' na importação abaixo
import { motion, useScroll, useSpring, Variants } from 'framer-motion';
import { 
  Code2, 
  Database, 
  BarChart3, 
  Cpu, 
  Globe, 
  Linkedin, 
  Mail, 
  Terminal, 
  Layers, 
  ArrowRight,
  Menu,
  X,
  Github,
  Palette,
  MessageCircle
} from 'lucide-react';

// --- CONFIGURAÇÃO DE VARIANTES DE ANIMAÇÃO ---

// 2. Adicionei ': Variants' para tipar a variável corretamente
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

// 3. Mesma coisa aqui
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

// --- COMPONENTES UI ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Sobre', href: '#about' },
    { name: 'Habilidades', href: '#skills' },
    { name: 'Projetos', href: '#experience' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text hover:opacity-80 transition-opacity">
          Matheus Isidio<span className="text-blue-500">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a 
            href="mailto:matheusisidioalvesdasilva@gmail.com"
            className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all border border-white/5 backdrop-blur-sm"
          >
            Contato
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-300" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-slate-950 border-b border-white/10 px-6 py-4"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 hover:text-white py-2"
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[20%] right-[10%] w-96 h-96 bg-blue-600/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-[20%] left-[10%] w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="space-y-6"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Disponível para novos desafios
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Desenvolvedor <br />
            <span className="text-slate-500">&</span> Analista de Dados
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-lg text-slate-400 max-w-xl leading-relaxed">
            Transformando dados brutos em soluções estratégicas e código em inovação. 
            Especialista em unir a robustez da <span className="text-white font-medium">Engenharia de Software</span> com a inteligência da <span className="text-white font-medium">Ciência de Dados</span>.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
            <a href="#experience" className="px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2">
              Ver Projetos <ArrowRight size={18} />
            </a>
            
            {/* --- BOTÃO DO WHATSAPP --- */}
            <a 
              href="https://wa.me/5519994686918?text=Olá Matheus! Vi seu portfólio e gostaria de conversar." 
              target="_blank"
              className="px-8 py-3.5 rounded-full bg-green-600 hover:bg-green-500 text-white font-semibold transition-all shadow-lg shadow-green-500/25 flex items-center gap-2"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>

            <a href="https://linkedin.com/in/" target="_blank" className="px-3 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-all flex items-center gap-2">
              <Linkedin size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* Visual Representation (COM FOTO) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:block"
        >
          {/* Círculo decorativo de fundo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-full blur-[60px] -z-10" />

          {/* Container da Foto */}
          <div className="relative z-10 w-80 h-80 mx-auto rounded-full p-2 bg-gradient-to-b from-blue-500/20 to-purple-500/20 border border-white/10 backdrop-blur-sm shadow-2xl">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-900 relative">
              {/* SE SUA FOTO FOR PNG SEM FUNDO, USE UM BACKGROUND NO DIV ACIMA */}
              <img 
                src="/Foto.png" 
                alt="Matheus Isidio" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
          
          {/* Ícones Flutuantes (Mantive eles orbitando você!) */}
          <motion.div 
            animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 right-10 p-3 bg-slate-800/90 backdrop-blur-md rounded-xl border border-white/10 shadow-xl"
          >
            <BarChart3 className="text-blue-400" size={28} />
          </motion.div>

          <motion.div 
            animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-10 left-0 p-3 bg-slate-800/90 backdrop-blur-md rounded-xl border border-white/10 shadow-xl"
          >
            <Database className="text-purple-400" size={28} />
          </motion.div>

          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-20 left-5 p-3 bg-slate-800/90 backdrop-blur-md rounded-xl border border-white/10 shadow-xl"
          >
            <Code2 className="text-green-400" size={28} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Sobre Mim</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/5 shadow-xl"
        >
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-6">
              <p className="text-slate-300 text-lg leading-relaxed">
                Minha trajetória é definida pela convergência entre <strong className="text-white">exatas e tecnologia</strong>. Comecei decifrando números no mercado financeiro e, organicamente, passei a traduzir essa lógica analítica para linhas de código e arquiteturas de dados.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                Hoje, atuo como um <strong className="text-blue-400">profissional híbrido</strong>: transito com naturalidade entre a estratégia de negócios e a engenharia de software.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                Meu foco é criar automações que devolvem tempo às pessoas e estruturar dados que transformam incertezas em decisões claras.
              </p>
            </div>  
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: 'Python', exp: '4 anos', icon: Terminal, color: 'text-yellow-400' },
    { name: 'React.js', exp: '3 anos', icon: Code2, color: 'text-blue-400' },
    { name: 'Tailwind CSS', exp: 'Styling', icon: Palette, color: 'text-cyan-400' }, // --- ADICIONADO ---
    { name: 'Node.js', exp: 'Advanced', icon: Globe, color: 'text-green-500' },
    { name: 'SQL & MongoDB', exp: 'Advanced', icon: Database, color: 'text-purple-400' },
    { name: 'Databricks', exp: 'Data Eng', icon: Layers, color: 'text-orange-500' },
    { name: 'Power BI', exp: 'Analytics', icon: BarChart3, color: 'text-yellow-500' },
    { name: 'Git & GitHub', exp: 'DevOps', icon: Github, color: 'text-white' },
  ];

  return (
    <section id="skills" className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Tech Stack</h2>
          <p className="text-slate-400">Ferramentas que utilizo para construir o futuro.</p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-slate-800/40 backdrop-blur-sm border border-white/5 p-6 rounded-2xl hover:bg-slate-800/60 hover:border-blue-500/30 transition-all group"
            >
              <div className={`mb-4 ${skill.color}`}>
                <skill.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-white font-semibold text-lg">{skill.name}</h3>
              <span className="text-slate-500 text-sm">{skill.exp}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Experience = () => {
  const experiences = [
    {
      company: "John Deere",
      role: "Estágio em Análise de Dados e Automação",
      period: "Atual",
      desc: "Foco em otimização de processos industriais. Desenvolvimento de pipelines de dados robustos usando SQL, Pyspark e Databricks. Implementação de automações de RPA via Power Automate.",
      tags: ["Databricks", "Pyspark", "SQL", "Automation"],
      icon: Layers
    },
    {
      company: "Oten Tecnologia",
      role: "Estágio em Engenharia de Software",
      period: "2023 - 2024",
      desc: "Desenvolvimento Full Stack de aplicações web escaláveis. Criação de extensões de navegador e interfaces reativas focadas em usabilidade.",
      tags: ["React", "Node.js", "Chrome Extensions", "UX/UI"],
      icon: Code2
    },
    {
      company: "Projeto Terratech",
      role: "Desenvolvedor IoT & Mobile",
      period: "Projeto Acadêmico/Pessoal",
      desc: "Sistema completo de monitoramento agrícola. Sensores Arduino captando dados de solo enviados para app mobile para tomada de decisão em tempo real.",
      tags: ["React Native", "IoT", "C++", "Arduino"],
      icon: Cpu
    }
  ];

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="text-3xl md:text-4xl font-bold text-white mb-16 text-center"
        >
          Experiência & Projetos
        </motion.h2>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Icon Marker */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-900 group-hover:bg-blue-600/20 group-hover:border-blue-500 transition-colors shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shadow-xl">
                <exp.icon size={18} className="text-slate-400 group-hover:text-blue-400" />
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 md:p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all shadow-lg">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="font-bold text-xl text-white">{exp.company}</h3>
                  <span className="text-sm text-blue-400 font-mono bg-blue-500/10 px-2 py-1 rounded">{exp.period}</span>
                </div>
                <div className="text-slate-300 font-medium mb-3">{exp.role}</div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium text-slate-400 bg-slate-800/50 px-2.5 py-1 rounded-md border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold text-white mb-6">Vamos construir algo incrível juntos?</h2>
        <p className="text-slate-400 mb-8 max-w-xl mx-auto">
          Estou sempre aberto a discutir novos projetos, ideias inovadoras ou oportunidades de transformar dados em valor.
        </p>
        
        <a 
          href="mailto:matheusisidioalvesdasilva@gmail.com"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-900 font-bold hover:bg-slate-200 transition-colors mb-12"
        >
          <Mail size={20} /> Entrar em Contato
        </a>

        <div className="flex justify-center gap-6 mb-8">
          <a href="https://www.linkedin.com/in/matheus-alves-7a9140230/" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={24} /></a>
          <a href="https://github.com/MatheusA23" className="text-slate-400 hover:text-white transition-colors"><Github size={24} /></a>
        </div>

        <p className="text-slate-600 text-sm">
          © {new Date().getFullYear()} Matheus Isidio. Developed with Next.js & Tailwind.
        </p>
      </div>
    </footer>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 origin-left z-[100]"
      style={{ scaleX }}
    />
  );
};

export default function Home() {
  return (
    <main className="bg-slate-950 min-h-screen text-slate-200 selection:bg-blue-500/30">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Footer />
    </main>
  );
}