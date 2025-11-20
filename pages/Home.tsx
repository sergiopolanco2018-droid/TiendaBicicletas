import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Wrench, Truck } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[600px] flex items-center">
        <img 
          src="https://images.unsplash.com/photo-1507035895480-08acdf9b909d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Cyclist in nature" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Tu Aventura <br />
            <span className="text-emerald-400">Empieza Aquí</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl text-gray-200">
            En CicloMundo tenemos la bicicleta perfecta para tu estilo de vida. 
            Desde la ciudad hasta la montaña.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              to="/catalog" 
              className="bg-primary hover:bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center gap-2"
            >
              Ver Catálogo <ArrowRight size={20} />
            </Link>
            <button 
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold text-lg transition-all border border-white/30"
            >
              Saber más
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-secondary mb-4">¿Por qué elegir CicloMundo?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Somos una microempresa apasionada por el ciclismo. Nos dedicamos a ofrecer calidad y servicio personalizado.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-primary mb-6">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-secondary">Garantía Asegurada</h3>
              <p className="text-gray-600">Todas nuestras bicicletas cuentan con garantía de cuadro de por vida y 1 año en componentes.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-primary mb-6">
                <Wrench size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-secondary">Servicio Técnico</h3>
              <p className="text-gray-600">Primer ajuste gratuito. Contamos con taller especializado para mantener tu bici a punto.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-primary mb-6">
                <Truck size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-secondary">Envío a Domicilio</h3>
              <p className="text-gray-600">Llevamos tu bicicleta lista para rodar a la puerta de tu casa en 24-48 horas.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;