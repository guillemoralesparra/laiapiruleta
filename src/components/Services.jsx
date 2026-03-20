import { motion } from 'framer-motion';

import { Brain, CloudRain, MessageCircleHeart, Heart, Moon, RotateCcw, User, Puzzle } from 'lucide-react';

const specialties = [
  { name: 'Ansiedad / Estrés', icon: Brain },
  { name: 'Depresión', icon: CloudRain },
  { name: 'Autoestima', icon: MessageCircleHeart },
  { name: 'Relaciones', icon: Heart },
  { name: 'Sueño', icon: Moon },
  { name: 'Gestión emocional', icon: RotateCcw },
  { name: 'Crecimiento personal', icon: User },
  { name: 'Terapia individual', icon: Puzzle },
];

const detailedServices = [
  {
    title: "Terapia Individual (Adultos y Adolescentes)",
    description: "Un espacio seguro y confidencial donde podemos explorar tus preocupaciones, miedos y objetivos a tu propio ritmo."
  },
  {
    title: "Ansiedad y Estrés",
    description: "Aprende herramientas prácticas para manejar la sobrecarga emocional y recuperar la calma en tu día a día."
  },
  {
    title: "Depresión y Estado de Ánimo",
    description: "Te acompaño a encontrar sentido y motivación cuando todo parece gris, trabajando desde la compasión y la acción consciente."
  },
  {
    title: "Autoestima y Relaciones",
    description: "Construye una relación más sana contigo mismo y con los demás, estableciendo límites claros y amorosos."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-sage-light/5">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-sage-dark mb-4 font-serif"
          >
            Áreas de Especialidad
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sage-dark/70 max-w-2xl mx-auto text-lg"
          >
            Acompañamiento psicológico adaptado a tus necesidades.
          </motion.p>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {specialties.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center gap-3 border border-sage-light/10 text-sage-dark group"
              >
                <div className="p-3 bg-sage-light/10 rounded-full group-hover:bg-sage-light group-hover:text-cream transition-colors">
                  <Icon size={24} />
                </div>
                <span className="font-medium text-sm md:text-base">{item.name}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Services */}
        <div className="grid md:grid-cols-2 gap-8">
          {detailedServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-sage-light/10"
            >
              <h3 className="text-xl font-bold text-sage-dark mb-3">{service.title}</h3>
              <p className="text-sage-dark/80 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
