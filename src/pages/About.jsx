import { motion } from 'framer-motion';
import { Code, Briefcase, GraduationCap, Heart } from 'lucide-react';

const About = () => {
  const skills = [
    'React', 'Next.js', 'Node.js', 'TypeScript', 'PHP', 'Laravel',
    'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Git', 'Tailwind CSS'
  ];

  const timeline = [
    {
      year: '2025',
      title: 'Desenvolvedor Full Stack Sênior',
      company: 'Empresa Atual',
      description: 'Liderando projetos de desenvolvimento web com foco em arquitetura escalável e performance.',
    },
    {
      year: '2022',
      title: 'Desenvolvedor Full Stack',
      company: 'Empresa Anterior',
      description: 'Desenvolvimento de aplicações web usando React, Node.js e bancos de dados relacionais.',
    },
    {
      year: '2020',
      title: 'Desenvolvedor Frontend',
      company: 'Primeira Empresa',
      description: 'Criação de interfaces modernas e responsivas com foco em experiência do usuário.',
    },
    {
      year: '2018',
      title: 'Graduação em Ciência da Computação',
      company: 'Universidade',
      description: 'Formação em Ciência da Computação com foco em desenvolvimento de software.',
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="mb-4">Sobre Mim</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Desenvolvedor apaixonado por tecnologia, viagens e educação financeira.
          </p>
        </motion.div>

        {/* Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col justify-center"
          >
            <h2 className="mb-6">Olá, eu sou Seu Nome</h2>
            <p className="text-muted-foreground mb-4">
              Sou desenvolvedor full stack com mais de 7 anos de experiência criando soluções web 
              modernas e escaláveis. Minha jornada na tecnologia começou com curiosidade e se 
              transformou em paixão.
            </p>
            <p className="text-muted-foreground mb-4">
              Além da programação, sou apaixonado por viagens e educação financeira. Acredito que 
              compartilhar conhecimento é uma das melhores formas de crescer, e é por isso que criei 
              este espaço.
            </p>
            <p className="text-muted-foreground">
              Quando não estou codando, você pode me encontrar planejando a próxima viagem, lendo 
              sobre investimentos ou explorando novas tecnologias.
            </p>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-center mb-8">Habilidades Técnicas</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-4 py-2 bg-secondary border border-border rounded-full text-sm font-medium hover:border-primary hover:text-primary transition-all duration-300"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Timeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-center mb-12">Trajetória Profissional</h2>
          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative pl-8 pb-12 border-l-2 border-border last:pb-0"
              >
                <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-primary border-4 border-background" />
                <div className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-all duration-300">
                  <span className="text-sm font-bold text-primary">{item.year}</span>
                  <h3 className="mt-2 mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{item.company}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-center mb-12">Meus Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: 'Excelência Técnica',
                description: 'Busco constantemente melhorar minhas habilidades e entregar código de qualidade.',
              },
              {
                icon: Heart,
                title: 'Compartilhar Conhecimento',
                description: 'Acredito no poder da comunidade e no aprendizado colaborativo.',
              },
              {
                icon: Briefcase,
                title: 'Equilíbrio',
                description: 'Valorizo o equilíbrio entre trabalho, desenvolvimento pessoal e lazer.',
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card border border-border rounded-lg p-6 text-center hover:border-primary transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-primary" size={28} />
                </div>
                <h3 className="mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
