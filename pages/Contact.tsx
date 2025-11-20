import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, AlertCircle, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Consulta General',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es obligatorio.';
    } else if (formData.name.length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Por favor, introduce un email válido.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'El mensaje es obligatorio.';
    } else if (formData.message.length < 10) {
      newErrors.message = 'El mensaje debe tener al menos 10 caracteres.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field as user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(false);
    
    if (validate()) {
      // Simulate API call success
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Consulta General',
        message: ''
      });
      
      // Hide success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }
  };

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-secondary mb-4">Contáctanos</h1>
          <p className="text-gray-600">Estamos aquí para ayudarte a encontrar tu bici ideal.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-8">
            <div className="bg-gray-50 p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-secondary mb-6">Información de la Tienda</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-full text-primary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary">Ubicación</h3>
                    <p className="text-gray-600">Av. del Libertador 1234<br />Ciudad Autónoma, CP 1425</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-full text-primary">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary">Teléfono</h3>
                    <p className="text-gray-600">+54 11 4567-8901</p>
                    <p className="text-sm text-gray-500">Whatsapp disponible</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-full text-primary">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary">Email</h3>
                    <p className="text-gray-600">ventas@ciclomundo.com.ar</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-full text-primary">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary">Horarios</h3>
                    <p className="text-gray-600">Lun - Vie: 09:00 - 19:00</p>
                    <p className="text-gray-600">Sáb: 10:00 - 14:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-secondary mb-6">Envíanos un mensaje</h2>
            
            <form className="space-y-5" onSubmit={handleSubmit}>
              {isSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-lg flex items-center gap-2 animate-fade-in">
                  <CheckCircle size={20} />
                  <span>¡Mensaje enviado con éxito! Te contactaremos pronto.</span>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                <div className="relative">
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full border ${errors.name ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'} px-4 py-2 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all`} 
                    placeholder="Juan Pérez" 
                  />
                  {errors.name && <AlertCircle className="absolute right-3 top-2.5 text-red-500" size={20} />}
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <div className="relative">
                  <input 
                    type="text" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full border ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'} px-4 py-2 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all`} 
                    placeholder="juan@ejemplo.com" 
                  />
                  {errors.email && <AlertCircle className="absolute right-3 top-2.5 text-red-500" size={20} />}
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Asunto</label>
                <select 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white"
                >
                  <option>Consulta General</option>
                  <option>Servicio Técnico</option>
                  <option>Ventas</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                <div className="relative">
                  <textarea 
                    name="message"
                    rows={4} 
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full border ${errors.message ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-primary'} px-4 py-2 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all`} 
                    placeholder="¿En qué podemos ayudarte?"
                  ></textarea>
                  {errors.message && <AlertCircle className="absolute right-3 top-3 text-red-500" size={20} />}
                </div>
                {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message}</p>}
              </div>

              <button 
                type="submit" 
                className="w-full bg-primary hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors shadow-md"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;