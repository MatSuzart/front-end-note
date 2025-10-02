import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Instagram, Youtube, Globe, ExternalLink } from 'lucide-react';

const Links = () => {
  const socialLinks = [
    {
      icon: Github,
      title: 'GitHub',
      description: 'Veja meus projetos e contribuições open source',
      url: 'https://github.com/seunome',
      color: 'from-gray-700 to-gray-900',
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      description: 'Conecte-se comigo profissionalmente',
      url: 'https://linkedin.com/in/seunome',
      color: 'from-blue-600 to-blue-800',
    },
    {
      icon: Twitter,
      title: 'Twitter / X',
      description: 'Acompanhe minhas reflexões e atualizações',
      url: 'https://twitter.com/seunome',
      color: 'from-sky-400 to-sky-600',
    },
    {
      icon: Instagram,
      title: 'Instagram',
      description: 'Fotos das minhas viagens e dia a dia',
      url: 'https://instagram.com/seunome',
      color: 'from-pink-500 to-purple-600',
    },
    {
      icon: Youtube,
      title: 'YouTube',
      description: 'Tutoriais e vlogs sobre tecnologia',
      url: 'https://youtube.com/@seunome',
      color: 'from-red-600 to-red-700',
    },
    {
      icon: Globe,
      title: 'Portfólio',
      description: 'Confira meu portfólio completo de projetos',
      url: 'https://portfolio.exemplo.com',
      color: 'from-emerald-500 to-emerald-700',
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
          <h1 className="mb-4">Meus Links</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Conecte-se comigo nas redes sociais e explore meu trabalho em diferentes plataformas.
          </p>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md mx-auto mb-12"
        >
          <div className="bg-card border border-border rounded-2xl p-8 text-center">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="mb-2">Seu Nome</h2>
            <p className="text-muted-foreground">
              Desenvolvedor • Viajante • Criador de Conteúdo
            </p>
          </div>
        </motion.div>

        {/* Links Grid */}
        <div className="max-w-2xl mx-auto space-y-4">
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.title}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="block group"
            >
              <div className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${link.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <link.icon className="text-white" size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1 group-hover:text-primary transition-colors">
                      {link.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {link.description}
                    </p>
                  </div>
                  <ExternalLink 
                    className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" 
                    size={20} 
                  />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="max-w-2xl mx-auto mt-12 text-center"
        >
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 border border-primary/20">
            <h3 className="mb-3">Gostou do conteúdo?</h3>
            <p className="text-muted-foreground mb-6">
              Compartilhe este link com seus amigos e ajude a espalhar conhecimento!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                Compartilhar Links
              </button>
              <button className="px-6 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors">
                Copiar URL
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Links;
