import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

// Usamos la foto que ya tienes en tu carpeta public


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [misFotos, setMisFotos] = useState([]);
  const [archivo, setArchivo] = useState(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);


  // Pedir fotos al backend
  useEffect(() => {
    if (isLoggedIn) {
      axios.get('http://localhost:3001/api/trabajos')
        .then(res => setMisFotos(res.data))
        .catch(err => console.log("Error al conectar", err));
    }
  }, [isLoggedIn]);

  // Función para subir fotos nuevas
  const subirFoto = async () => {
    if (!archivo) return alert("Selecciona una foto primero");
    const formData = new FormData();
    formData.append('foto', archivo[0]);

    try {
  await axios.post('http://localhost:3001/api/subir',   formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert("¡Foto subida con éxito!");
      window.location.reload(); 
    } catch (err) {
      console.error("Error al subir la foto", err);
    }
 };











  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-white">
      {!isLoggedIn ? (
        /* --- LOGIN PROFESIONAL: SOLDADOR AL COSTADO --- */
        <div className="relative h-screen w-full flex flex-col md:flex-row overflow-hidden">
          {/* Lado de la Imagen */}
          <div className="relative w-full md:w-1/2 h-1/2 md:h-full overflow-hidden">
            <img 
              src="/soldador.jpg"
              className="w-full h-full object-cover opacity-80" 
              alt="Soldador"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-zinc-950 via-transparent to-transparent"></div>
          </div>

          {/* Lado del Formulario */}
          <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-zinc-950">
            <div className="w-full max-w-md">
              <div className="mb-10">
                <h1 className="text-5xl font-black tracking-tighter leading-none uppercase">
                  Yeison <br />
                  <span className="text-orange-500 italic">Estructuras</span>
                </h1>
                <div className="h-1 w-20 bg-orange-600 mt-4"></div>
              </div>
              <form className="space-y-6">
                <div>
                  <label className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Usuario</label>
                  <input type="text" placeholder="Nombre de usuario" className="w-full mt-2 p-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-orange-500" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Clave</label>
                  <input type="password" placeholder="••••••••" className="w-full mt-2 p-4 rounded-2xl bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-orange-500" />
                </div>
                <button 
                  type="button"
                  onClick={() => setIsLoggedIn(true)} 
                  className="w-full bg-orange-600 hover:bg-orange-500 font-black py-5 rounded-2xl shadow-lg transition-all active:scale-95"
                >
                  ENCENDER SISTEMA
                </button>
              </form>
            </div>
          </div>
        </div>
      ) : (
        /* --- GALERÍA PROFESIONAL --- */
        <section className="p-6 md:p-12">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-black italic uppercase">Mis Trabajos Reales</h2>
            <button onClick={() => setIsLoggedIn(false)} className="bg-zinc-800 px-6 py-2 rounded-full text-xs font-bold uppercase">Salir</button>
          </div>

          {/* Panel de Subida */}
          <div className="bg-zinc-900/50 p-6 rounded-3xl mb-12 border border-white/10 flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-bold">Publicar Nuevo Proyecto</h3>
              <p className="text-gray-500 text-xs mt-1">Sube tus fotos de soldadura actualizadas</p>
            </div>
            <input type="file" onChange={(e) => setArchivo(e.target.files)} className="text-sm" />
            <button onClick={subirFoto} className="bg-white text-black font-black px-8 py-3 rounded-2xl hover:bg-orange-500 hover:text-white transition-all">
              SUBIR TRABAJO
            </button>
          </div>

          {/* Fotos de la Galería */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {misFotos.map((trabajo) => (
              <div key={trabajo.id} className="bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 shadow-2xl group cursor-pointer">
                <img 
                  src={trabajo.img} 
                  onClick={() => { setIndex(misFotos.indexOf(trabajo)); setOpen(true); }}
                  className="w-full h-72 object-contain bg-black group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold">{trabajo.titulo}</h3>
                  <p className="text-orange-500 text-xs font-bold uppercase mt-1">YEISON METAL</p>
                </div>
              </div>
            ))}
          </div>

          <Lightbox
            open={open}
            close={() => setOpen(false)}
            index={index}
            slides={misFotos.map((t) => ({ src: t.img }))}
          />
         <a
        href="https://wa.me/51955201731"
        className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg z-50 hover:scale-110 transition-transform flex items-center justify-center"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img 
          src="https://wikimedia.org" 
          alt="WhatsApp" 
          className="w-8 h-8" 
        />
      </a>


        </section>

      
      

      )}
    </div>
  );
}

export default App;