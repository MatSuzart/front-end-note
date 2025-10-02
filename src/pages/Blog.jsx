import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, TrendingUp, Plane, Code, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Blog = () => {
  // Mock data - substituir por dados reais do backend
  const blogPosts = [
    {
      id: 1,
      title: 'Como Organizar Suas Finanças em 5 Passos Simples',
      excerpt: 'Descubra métodos práticos e eficazes para tomar controle da sua vida financeira e começar a economizar hoje mesmo.',
      category: 'Finanças',
      icon: TrendingUp,
      date: '15 de Setembro, 2025',
      readTime: '8 min',
      author: 'Seu Nome',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    },
    {
      id: 2,
      title: 'Minha Experiência em Tóquio: Guia Completo',
      excerpt: 'Um relato detalhado da minha viagem ao Japão, com dicas de hospedagem, alimentação e pontos turísticos imperdíveis.',
      category: 'Viagens',
      icon: Plane,
      date: '10 de Setembro, 2025',
      readTime: '12 min',
      author: 'Seu Nome',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    },
    {
      id: 3,
      title: 'React vs Next.js: Qual Escolher para Seu Projeto?',
      excerpt: 'Uma análise comparativa entre React e Next.js, com casos de uso e recomendações baseadas em experiência real.',
      category: 'Desenvolvimento',
      icon: Code,
      date: '5 de Setembro, 2025',
      readTime: '10 min',
      author: 'Seu Nome',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    },
    {
      id: 4,
      title: 'Investimentos para Iniciantes: Por Onde Começar',
      excerpt: 'Entenda os conceitos básicos de investimentos e descubra as melhores opções para quem está começando agora.',
      category: 'Finanças',
      icon: TrendingUp,
      date: '1 de Setembro, 2025',
      readTime: '7 min',
      author: 'Seu Nome',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    },
    {
      id: 5,
      title: 'Explorando a Costa Amalfitana: Roteiro de 7 Dias',
      excerpt: 'Descubra as belezas da Itália com este roteiro completo pela Costa Amalfitana, incluindo custos e dicas práticas.',
      category: 'Viagens',
      icon: Plane,
      date: '28 de Agosto, 2025',
      readTime: '15 min',
      author: 'Seu Nome',
      image: 'https://images.unsplash.com/photo-1534113414509-0bd4d95a0d3c?w=800&q=80',
    },
    {
      id: 6,
      title: 'Clean Code: Princípios que Todo Dev Deveria Conhecer',
      excerpt: 'Aprenda os princípios fundamentais de código limpo e como aplicá-los no seu dia a dia como desenvolvedor.',
      category: 'Desenvolvimento',
      icon: Code,
      date: '25 de Agosto, 2025',
      readTime: '9 min',
      author: 'Seu Nome',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
    },
  ];

  const categories = ['Todos', 'Finanças', 'Viagens', 'Desenvolvimento'];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="mb-4">Blog</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Artigos sobre finanças, viagens, desenvolvimento e muito mais.
          </p>
        </motion.div>

        {/* Categories Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={category === 'Todos' ? 'default' : 'outline'}
              className={category === 'Todos' ? 'bg-primary text-primary-foreground' : ''}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                {/* Read More Link */}
                <Link
                  to={`/blog/${post.id}`}
                  className="inline-flex items-center text-sm font-medium text-primary hover:underline group"
                >
                  Ler mais
                  <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" size={16} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button size="lg" variant="outline">
            Carregar Mais Posts
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Blog;
