import React, { useState } from 'react';

export default function VistaProgramasContacto() {
  const [selectedProgram, setSelectedProgram] = useState('');
  const [formData, setFormData] = useState({ nombres: '', apellidos: '', mensaje: '' });
  const [alert, setAlert] = useState({ message: '', type: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombres || !formData.apellidos || !formData.mensaje || !selectedProgram) {
      showAlert('Por favor, completa todos los campos.', 'error');
    } else {
      showAlert('Mensaje enviado correctamente. ¡Gracias por contactarnos!', 'success');
      setFormData({ nombres: '', apellidos: '', mensaje: '' });
      setSelectedProgram('');
    }
  };

  const showAlert = (message, type) => {
    setAlert({ message, type });
    setTimeout(() => setAlert({ message: '', type: '' }), 3000);
  };

  const programas = ['ADSO', 'REDES DE DATOS', 'ANIMACIÓN 3D', 'LOGÍSTICA', 'MERCADÉO', 'SISTEMAS'];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6 relative">
      {alert.message && (
        <div
          className={`fixed top-6 px-6 py-3 rounded-xl shadow-md transition-all duration-500 text-gray-800 ${
            alert.type === 'error' ? 'bg-pastelPink' : 'bg-pastelGreen'
          }`}
        >
          {alert.message}
        </div>
      )}

      <header className="w-full max-w-3xl bg-white shadow rounded-2xl p-4 flex flex-col items-center">
        <nav className="w-full flex justify-between text-gray-700 font-semibold mb-2">
          <span>INICIO</span>
          <span>PROGRAMAS</span>
          <span>CONTACTO</span>
        </nav>
        <div className="text-center">
          <h2 className="text-sm text-gray-500">servicio nacional de aprendizaje</h2>
          <h1 className="text-lg font-bold text-gray-700">CGMLTI</h1>
          <h3 className="text-sm text-gray-500">BOGOTÁ</h3>
        </div>
      </header>

      <section className="w-full max-w-3xl bg-white shadow rounded-2xl mt-6 p-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
          {programas.map((programa) => (
            <button
              key={programa}
              onClick={() => setSelectedProgram(programa)}
              className={`py-4 rounded-xl border transition font-medium ${
                selectedProgram === programa
                  ? 'bg-pastelBlue border-blue-300 text-gray-800 shadow'
                  : 'bg-gray-50 border-gray-300 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {programa}
            </button>
          ))}
        </div>
      </section>

      <section className="w-full max-w-3xl bg-white shadow rounded-2xl mt-6 p-6">
        <h2 className="text-center font-semibold text-gray-700 mb-4">CONTACTO</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 items-center">
          <input
            type="text"
            name="nombres"
            value={formData.nombres}
            onChange={handleChange}
            placeholder="NOMBRES"
            className="border border-gray-300 rounded-lg p-2 w-3/4 focus:ring-2 focus:ring-pastelBlue outline-none"
          />
          <input
            type="text"
            name="apellidos"
            value={formData.apellidos}
            onChange={handleChange}
            placeholder="APELLIDOS"
            className="border border-gray-300 rounded-lg p-2 w-3/4 focus:ring-2 focus:ring-pastelBlue outline-none"
          />
          <textarea
            name="mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            placeholder="MENSAJE"
            className="border border-gray-300 rounded-lg p-2 w-3/4 h-24 resize-none focus:ring-2 focus:ring-pastelBlue outline-none"
          />
          <button
            type="submit"
            className="bg-pastelBlue text-gray-800 font-semibold rounded-lg py-2 mt-2 w-3/4 hover:bg-blue-200 transition"
          >
            ENVIAR
          </button>
        </form>
      </section>
    </div>
  );
}
