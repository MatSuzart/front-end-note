import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Plane, Code, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import castlePixel from '@/assets/castle_pixel.jpg';
import dragonPixel from '@/assets/dragon_pixel.jpg';

const Home = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const features = [
    {
      icon: TrendingUp,
      title: 'Dicas Financeiras',
      description: 'Estratégias práticas para organizar suas finanças e alcançar seus objetivos.',
    },
    {
      icon: Plane,
      title: 'Experiências de Viagem',
      description: 'Relatos autênticos e dicas valiosas dos lugares que visitei pelo mundo.',
    },
    {
      icon: Code,
      title: 'Desenvolvimento',
      description: 'Insights sobre tecnologia, programação e meu trabalho como desenvolvedor.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b-4 border-accent">
        {/* Castle Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${castlePixel})` }}
        />
        
        {/* Dragon Overlay */}
      {/*  
        <div 
          className="absolute bottom-0 right-0 w-96 h-96 bg-contain bg-no-repeat opacity-40"
          style={{ backgroundImage: `url(${dragonPixel})` }}
        />
      */}  
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-primary/20 to-background/60" />
        
        {/* Pixel Art Grid Background */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 4px, var(--accent) 4px, var(--accent) 5px),
                           repeating-linear-gradient(90deg, transparent, transparent 4px, var(--accent) 4px, var(--accent) 5px)`
        }} />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div {...fadeInUp}>
              <h1 className="mb-6 relative inline-block">
                Olá, sou <span className="text-yellow-400 relative">
                  Matheus Suzart
                  <span className="absolute -top-2 -right-8">
                    <Sparkles className="text-accent animate-pulse" size={24} />
                  </span>
                </span>
              </h1>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.2, duration: 0.6 }}>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Desenvolvedor, viajante e entusiasta de finanças pessoais. 
                Compartilho minhas experiências e conhecimentos para ajudar você a crescer.
              </p>
            </motion.div>

            <motion.div 
              {...fadeInUp} 
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/blog">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group border-2 border-accent shadow-lg shadow-primary/50">
                  Explorar Blog
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/sobre">
                <Button size="lg" variant="outline" className="border-2 border-accent hover:bg-accent hover:text-accent-foreground">
                  Sobre Mim
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card border-b-4 border-accent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="mb-4">O que você vai encontrar aqui</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Conteúdo diversificado para te inspirar e ajudar em diferentes áreas da vida.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-background p-8 rounded-sm border-2 border-border hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group relative overflow-hidden"
              >
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent opacity-50 group-hover:opacity-100 transition-opacity" />
                
                <div className="w-14 h-14 bg-primary/20 rounded-sm flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors border-2 border-accent">
                  <feature.icon className="text-accent" size={28} />
                </div>
                <h3 className="mb-3 text-accent">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-primary via-primary/90 to-primary/80 rounded-sm p-12 text-center text-primary-foreground border-4 border-accent shadow-2xl shadow-accent/30 relative overflow-hidden"
          >
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-accent" />
            <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-accent" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-accent" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-accent" />
            
            <h2 className="mb-4 text-primary-foreground">Junte-se à comunidade</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
              Crie sua conta, compartilhe suas experiências e participe das discussões. 
              Todos os posts são moderados para garantir qualidade.
            </p>
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 border-2 border-background font-bold uppercase tracking-wider shadow-lg">
              Criar Conta Gratuita
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
