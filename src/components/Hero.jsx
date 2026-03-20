import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative overflow-hidden">
      {/* Background Decorative Blob */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sage-light/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sage-dark/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Text Content */}
        <div className="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-sage-light font-medium tracking-widest uppercase mb-4 text-sm md:text-base inline-block bg-sage-light/10 px-4 py-1.5 rounded-full"
          >
            &quot;En el fondo alguna adicción debes de tener, porque sino para eso nos morimos&quot;
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-sage-dark mb-6 leading-tight font-serif"
          >
            El primer paso <br className="hidden md:block" /> para entenderte de verdad
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg text-sage-dark/80 max-w-lg mb-10 leading-relaxed mx-auto md:mx-0"
          >
            Yo en el fondo tampoco me entiendo a mi misma. Aun así, he estudiado mucho para poderte dar truquillos y herramientas para que puedas entenderte mejor y romper patrones que te bloquean y construir una vida que sí se sienta tuya. Porque seguir como estás también tiene un coste… y tú mereces algo mejor.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Link
              to="booking"
              smooth={true}
              duration={500}
              offset={-80}
              className="inline-flex items-center gap-2 bg-sage-dark text-cream px-8 py-4 rounded-full text-lg font-medium hover:bg-sage-light transition-all cursor-pointer group shadow-lg shadow-sage-dark/20 hover:shadow-xl"
            >
              Reservar primera sesión
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="md:w-1/2 w-full max-w-md mt-10 md:mt-0 z-10"
        >
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative">
            <img src="/fotolaia1.jpg" alt="Laia Ginebra" className="w-full h-full object-cover object-center" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
