const Footer = () => {
  return (
    <footer className="bg-sage-dark text-cream py-12">
      <div className="container mx-auto px-6 max-w-6xl text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-xl font-semibold mb-2">Laia Ginebra</h3>
          <p className="text-cream/80 text-sm">Psicóloga Clínica</p>
        </div>
        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-sage-light transition-colors">Aviso Legal</a>
          <a href="#" className="hover:text-sage-light transition-colors">Política de Privacidad</a>
          <a href="#" className="hover:text-sage-light transition-colors">Cookies</a>
        </div>
        <div className="text-sm text-cream/70">
          &copy; {new Date().getFullYear()} Laia Ginebra. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
