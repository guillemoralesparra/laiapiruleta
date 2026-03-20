import { motion } from 'framer-motion';
import { Laptop, Home, CheckCircle2 } from 'lucide-react';

const Booking = () => {
  return (
    <section id="booking" className="py-24 bg-sage-light/10">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-sage-dark mb-4 font-serif"
          >
            Da el primer paso
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sage-dark/70 max-w-2xl mx-auto text-lg"
          >
            Elige la modalidad que mejor se adapte a ti y reserva tu sesión inicial.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto mb-20">
          
          {/* Modalidades */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-sage-dark mb-6">Modalidades</h3>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-sage-light/10 flex items-start gap-4">
              <div className="bg-sage-light/10 p-3 rounded-full text-sage-dark mt-1">
                <Laptop size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-lg text-sage-dark mb-1">Terapia Online</h4>
                <p className="text-sage-dark/70 text-sm leading-relaxed">Desde la comodidad de tu casa, estés donde estés, a través de videollamada segura.</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-sage-light/10 flex items-start gap-4">
              <div className="bg-sage-light/10 p-3 rounded-full text-sage-dark mt-1">
                <Home size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-lg text-sage-dark mb-1">Terapia Presencial</h4>
                <p className="text-sage-dark/70 text-sm leading-relaxed">Concierta una cita en consulta presencial para un trato cercano y un espacio calmado.</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-sage-dark mt-12 mb-6">¿Qué esperar de la primera sesión?</h3>
            <ul className="space-y-4">
              {[
                "Hablar sobre qué te trae a consulta con total libertad.",
                "Expresarte a tu ritmo, sin presiones ni juicios.",
                "Conocer cómo trabajo y qué método utilizaremos.",
                "Definir juntos el camino a seguir para lograr tus objetivos."
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-sage-light shrink-0 mt-0.5" size={20} />
                  <span className="text-sage-dark/80">{text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Form / Widget Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[2rem] p-8 shadow-sm border border-sage-light/10 h-full flex flex-col"
          >
            <h3 className="text-2xl font-bold text-sage-dark mb-6">Reserva tu cita</h3>
            
            {/* Widget Placeholder */}
            {/* Si tienes enlace de Doctoralia o Calendly, se puede insertar aquí. 
                De momento ponemos un Formulario de contacto directo */}
            <form className="flex-1 flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-sage-dark/80 mb-1">Nombre completo</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-sage-light/30 focus:border-sage-dark focus:ring-1 focus:ring-sage-dark outline-none transition-colors bg-cream/50" placeholder="Ej: Laura Gómez" />
              </div>
              <div>
                <label className="block text-sm font-medium text-sage-dark/80 mb-1">Correo electrónico</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-sage-light/30 focus:border-sage-dark focus:ring-1 focus:ring-sage-dark outline-none transition-colors bg-cream/50" placeholder="tu@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-sage-dark/80 mb-1">Motivo de consulta (opcional)</label>
                <textarea rows="4" className="w-full px-4 py-3 rounded-xl border border-sage-light/30 focus:border-sage-dark focus:ring-1 focus:ring-sage-dark outline-none transition-colors bg-cream/50 resize-none" placeholder="¿En qué te puedo ayudar?"></textarea>
              </div>
              <button 
                type="button" 
                className="w-full bg-sage-dark text-cream py-4 rounded-xl font-medium text-lg hover:bg-sage-light transition-colors mt-2"
                onClick={(e) => { e.preventDefault(); alert("Formulario enviado (simulación)"); }}
              >
                Solicitar Contacto
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-sage-light/20 text-xs text-sage-dark/60 text-center">
              * Política de cancelación: Si necesitas reprogramar o cancelar tu cita, por favor avísanos con al menos 24 oras de antelación para no incurrir en gastos y poder ofrecer la hora a otro paciente.
            </div>
            {/* Calendly button placeholder */}
            <div className="mt-4 text-center">
               <a href="#" className="text-sage-light font-medium hover:text-sage-dark underline text-sm">O reserva directamente en el calendario online</a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Booking;
