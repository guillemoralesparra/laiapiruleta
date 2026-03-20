import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Booking from './components/Booking';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-sage-light/30 selection:text-sage-dark">
      <Header />
      
      <main>
        <Hero />
        <Services />
        <About />
        <Booking />
      </main>

      <Footer />
    </div>
  );
}

export default App;
