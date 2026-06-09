import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import Navegacion from './components/Navegacion';
import CrearUsuarios from './components/CrearUsuarios';
import ListaUsuario from './components/ListaUsuario';
import FormularioReporte from './components/FormularioReporte';
import FeedPublicaciones from './components/FeedPublicaciones';
import MapaGlobal from './components/MapaGlobal';

const API_URL = 'http://localhost:4000';

function App() {
  const [vistaActiva, setVistaActiva] = useState('feed');
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioActivo, setUsuarioActivo] = useState(null);
  const [publicaciones, setPublicaciones] = useState([]);
  
  // Controls profile selection modal overlay
  const [mostrarSelectorPerfil, setMostrarSelectorPerfil] = useState(false);

  // Fetch all users
  const fetchUsuarios = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/usuarios`);
      const data = await res.json();
      if (res.ok) {
        setUsuarios(data);
        // Auto-select the first user if there is none selected and users exist
        if (data.length > 0 && !usuarioActivo) {
          setUsuarioActivo(data[0]);
        }
      }
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  }, [usuarioActivo]);

  // Fetch all publications
  const fetchPublicaciones = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/publicaciones`);
      const data = await res.json();
      if (res.ok) {
        setPublicaciones(data);
      }
    } catch (err) {
      console.error('Error fetching publications:', err);
    }
  }, []);

  useEffect(() => {
    fetchUsuarios();
    fetchPublicaciones();
  }, [fetchUsuarios, fetchPublicaciones]);

  const handleSelectUsuario = (usuario) => {
    setUsuarioActivo(usuario);
    setMostrarSelectorPerfil(false);
  };

  const handleDeleteUsuario = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este perfil?')) {
      try {
        const res = await fetch(`${API_URL}/api/usuarios/${id}`, {
          method: 'DELETE'
        });
        if (res.ok) {
          if (usuarioActivo && usuarioActivo._id === id) {
            setUsuarioActivo(null);
          }
          fetchUsuarios();
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleUserSelectorOpen = () => {
    setMostrarSelectorPerfil(true);
  };

  // Renders the main content based on the active view state
  const renderContenido = () => {
    switch (vistaActiva) {
      case 'feed':
        return (
          <div className="container-fluid py-4">
            <div className="row">
              {/* Feed Column */}
              <div className="col-lg-8">
                <FeedPublicaciones 
                  publicaciones={publicaciones}
                  usuarioActivo={usuarioActivo}
                  onActionCompleted={fetchPublicaciones}
                  API_URL={API_URL}
                  onOpenUserSelector={handleUserSelectorOpen}
                />
              </div>

              {/* Sidebar Info Column */}
              <div className="col-lg-4 d-none d-lg-block mt-4">
                <div className="glass-card p-4 mb-4">
                  <h5 className="text-white fw-bold"><i className="bi bi-info-circle-fill text-emerald me-2" style={{ color: 'var(--accent-primary)' }}></i>¿Qué es EcoSpotter?</h5>
                  <p className="text-secondary small mt-2">
                    Es una plataforma colaborativa para reportar focos de basura y contaminación en la vía pública. 
                  </p>
                  <p className="text-secondary small">
                    Cualquier miembro de la comunidad puede subir un reporte, agregar la ubicación en el mapa, y cuando el lugar sea aseado, subir la foto de <strong>Antes y Después</strong>.
                  </p>
                </div>
                
                {usuarioActivo ? (
                  <div className="glass-card p-4">
                    <h5 className="text-white fw-bold"><i className="bi bi-person-check-fill text-success me-2"></i>Perfil Activo</h5>
                    <div className="d-flex align-items-center mt-3">
                      <div className="avatar-placeholder me-3" style={{ width: '45px', height: '45px', fontSize: '1.1rem' }}>
                        {usuarioActivo.nombre.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h6 className="mb-0 fw-bold text-white">{usuarioActivo.nombre} {usuarioActivo.apellido}</h6>
                        <small className="text-secondary d-block">{usuarioActivo.correo}</small>
                        <small className="text-muted text-xs">
                          {usuarioActivo.edad ? `${usuarioActivo.edad} años` : ''} 
                          {usuarioActivo.edad && (usuarioActivo.telefono || usuarioActivo.telegono) ? ' | ' : ''} 
                          {usuarioActivo.telefono || usuarioActivo.telegono || ''}
                        </small>
                      </div>
                    </div>
                    <button 
                      className="btn btn-secondary-custom btn-sm w-100 mt-4 text-center"
                      onClick={() => setVistaActiva('usuarios')}
                    >
                      <i className="bi bi-arrow-left-right me-2"></i>Cambiar o Registrar Perfil
                    </button>
                  </div>
                ) : (
                  <div className="glass-card p-4 border border-warning">
                    <h5 className="text-warning fw-bold"><i className="bi bi-exclamation-triangle-fill me-2"></i>Sin Perfil Activo</h5>
                    <p className="text-secondary small mt-2">
                      Registra tu perfil en la comunidad para poder participar comentando, reaccionando o creando reportes.
                    </p>
                    <button 
                      className="btn btn-warning w-100 btn-sm text-dark fw-bold mt-2" 
                      onClick={() => setVistaActiva('usuarios')}
                      style={{ borderRadius: '8px' }}
                    >
                      Crear Perfil Ahora
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case 'mapa':
        return (
          <MapaGlobal 
            publicaciones={publicaciones}
          />
        );
      case 'nuevo':
        return (
          <FormularioReporte 
            usuarioActivo={usuarioActivo}
            onReportCreated={fetchPublicaciones}
            API_URL={API_URL}
            setVistaActiva={setVistaActiva}
          />
        );
      case 'usuarios':
        return (
          <div className="container py-4">
            <div className="row g-4">
              <div className="col-md-5">
                <CrearUsuarios 
                  onUserCreated={fetchUsuarios}
                  API_URL={API_URL}
                />
              </div>
              <div className="col-md-7">
                <ListaUsuario 
                  usuarios={usuarios}
                  usuarioActivo={usuarioActivo}
                  onSelectUsuario={handleSelectUsuario}
                  onDeleteUsuario={handleDeleteUsuario}
                />
              </div>
            </div>
          </div>
        );
      default:
        return <div>Vista no encontrada</div>;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navegacion 
        vistaActiva={vistaActiva}
        setVistaActiva={setVistaActiva}
        usuarioActivo={usuarioActivo}
        openUserSelector={handleUserSelectorOpen}
      />

      <div style={{ flexGrow: 1 }}>
        {renderContenido()}
      </div>

      {/* Footer */}
      <footer className="text-center py-4 text-muted border-top border-secondary" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
        <small>© 2026 EcoSpotter. Desarrollado para limpiar y cuidar nuestro entorno.</small>
      </footer>

      {/* Overlay modal to select active profile */}
      {mostrarSelectorPerfil && (
        <div 
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center px-3"
          style={{ 
              backgroundColor: 'rgba(15, 23, 42, 0.85)', 
              zIndex: 2000,
              backdropFilter: 'blur(5px)'
          }}
        >
          <div className="glass-card p-4 w-100" style={{ maxWidth: '550px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="fw-bold mb-0 text-white">
                <i className="bi bi-people-fill text-emerald me-2" style={{ color: 'var(--accent-primary)' }}></i>Selecciona un Perfil
              </h4>
              <button 
                type="button" 
                className="btn-close btn-close-white" 
                onClick={() => setMostrarSelectorPerfil(false)}
              ></button>
            </div>
            
            <div className="mb-4">
              <ListaUsuario 
                usuarios={usuarios}
                usuarioActivo={usuarioActivo}
                onSelectUsuario={handleSelectUsuario}
                onDeleteUsuario={handleDeleteUsuario}
              />
            </div>

            <div className="text-end">
              <button 
                type="button" 
                className="btn btn-secondary-custom btn-sm"
                onClick={() => {
                  setMostrarSelectorPerfil(false);
                  setVistaActiva('usuarios');
                }}
              >
                <i className="bi bi-person-plus-fill me-2"></i>Registrar Nuevo Perfil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
