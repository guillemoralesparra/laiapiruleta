import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-cream">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          {/* Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <div className="aspect-[4/5] bg-sage-light/20 rounded-[2rem] overflow-hidden relative shadow-xl">
              <img src="/fotolaia2.jpg" alt="Laia Ginebra" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          {/* Bio Text */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 flex flex-col gap-6"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-sage-dark mb-2 font-serif">Conóceme</h2>
              <h3 className="text-xl text-sage-light font-medium tracking-wide">Laia Ginebra</h3>
            </div>

            <div className="text-sage-dark/80 space-y-4 leading-relaxed text-lg pb-4 border-b border-sage-light/20">
              <p>
                Soy Licenciada en Psicología por la Universidad Abat Oliba CEU y cuento con un Máster Clínico en la misma institución. A lo largo de mi trayectoria he tenido el privilegio de trabajar con grandes profesionales del sector y acompañar a muchas personas en su proceso de cambio.
              </p>
              <p>
                Mi enfoque principal es el <strong>Cognitivo-Conductual</strong>, una perspectiva práctica y enfocada en el presente, orientada a entender cómo pensamos, cómo sentimos y cómo actuamos para poder romper dinámicas dolorosas.
              </p>
            </div>

            <div className="text-sage-dark/90 italic font-serif text-xl leading-relaxed pt-2">
              &quot;Sé lo que es sentir dolor en silencio y pensar que no hay salida. Pero también conozco la inmensa capacidad que tenemos para sanar cuando nos damos el espacio, las herramientas adecuadas y empezamos a mirar hacia adentro sin miedo.&quot;
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
