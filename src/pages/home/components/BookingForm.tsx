
import { useState } from 'react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    vehiculo: '',
    servicio: '',
    fecha: '',
    hora: '',
    mensaje: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const servicios = [
    'Alineación 3D',
    'Balanceo',
    'Cambio de Aceite',
    'Revisión Tren Delantero',
    'Mantención General',
    'Diagnóstico',
    'Otro'
  ];

  const horarios = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '12:00', '12:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simular envío del formulario
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({
        nombre: '',
        telefono: '',
        email: '',
        vehiculo: '',
        servicio: '',
        fecha: '',
        hora: '',
        mensaje: ''
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      id="reservas" 
      className="py-20 relative"
      style={{
        background: `linear-gradient(to bottom, 
          rgba(255, 255, 255, 0.95) 0%, 
          rgba(255, 255, 255, 0.98) 50%, 
          #FFFFFF 100%
        )`
      }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-800">
            Reserva tu <span className="text-[#06B6D4]">Cita</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Agenda tu cita de manera rápida y sencilla. Nos pondremos en contacto contigo para confirmar tu reserva.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl p-8 md:p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-semibold text-slate-700 mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent transition-all duration-300 text-slate-800 bg-white/90"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label htmlFor="telefono" className="block text-sm font-semibold text-slate-700 mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent transition-all duration-300 text-slate-800 bg-white/90"
                    placeholder="+56 9 1234 5678"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent transition-all duration-300 text-slate-800 bg-white/90"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="vehiculo" className="block text-sm font-semibold text-slate-700 mb-2">
                    Vehículo *
                  </label>
                  <input
                    type="text"
                    id="vehiculo"
                    name="vehiculo"
                    value={formData.vehiculo}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent transition-all duration-300 text-slate-800 bg-white/90"
                    placeholder="Marca, modelo, año"
                  />
                </div>

                <div>
                  <label htmlFor="servicio" className="block text-sm font-semibold text-slate-700 mb-2">
                    Servicio Requerido *
                  </label>
                  <select
                    id="servicio"
                    name="servicio"
                    value={formData.servicio}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent transition-all duration-300 text-slate-800 bg-white/90 pr-8"
                  >
                    <option value="">Selecciona un servicio</option>
                    {servicios.map((servicio, index) => (
                      <option key={index} value={servicio}>
                        {servicio}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="fecha" className="block text-sm font-semibold text-slate-700 mb-2">
                    Fecha Preferida *
                  </label>
                  <input
                    type="date"
                    id="fecha"
                    name="fecha"
                    value={formData.fecha}
                    onChange={handleInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent transition-all duration-300 text-slate-800 bg-white/90"
                  />
                </div>

                <div>
                  <label htmlFor="hora" className="block text-sm font-semibold text-slate-700 mb-2">
                    Hora Preferida *
                  </label>
                  <select
                    id="hora"
                    name="hora"
                    value={formData.hora}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent transition-all duration-300 text-slate-800 bg-white/90 pr-8"
                  >
                    <option value="">Selecciona una hora</option>
                    {horarios.map((hora, index) => (
                      <option key={index} value={hora}>
                        {hora}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm font-semibold text-slate-700 mb-2">
                  Mensaje Adicional
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleInputChange}
                  rows={4}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent transition-all duration-300 text-slate-800 bg-white/90 resize-none"
                  placeholder="Describe el problema o solicitud específica..."
                />
                <p className="text-sm text-slate-500 mt-1">
                  {formData.mensaje.length}/500 caracteres
                </p>
              </div>

              <div className="text-center pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-[#06B6D4] to-[#0891B2] hover:from-[#0891B2] hover:to-[#0E7490] disabled:from-slate-400 disabled:to-slate-500 text-white px-12 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 disabled:scale-100 cursor-pointer whitespace-nowrap shadow-2xl hover:shadow-cyan-500/25"
                >
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-4-line mr-2 animate-spin"></i>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <i className="ri-send-plane-line mr-2"></i>
                      Reservar Cita
                    </>
                  )}
                </button>
              </div>

              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                  <i className="ri-check-circle-line text-green-600 text-2xl mb-2"></i>
                  <p className="text-green-800 font-semibold">
                    ¡Reserva enviada exitosamente! Nos contactaremos contigo pronto.
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
                  <i className="ri-error-warning-line text-red-600 text-2xl mb-2"></i>
                  <p className="text-red-800 font-semibold">
                    Error al enviar la reserva. Por favor, intenta nuevamente.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}