import React from 'react';

const Navegacion = ({ vistaActiva, setVistaActiva, usuarioActivo, openUserSelector }) => {
    return (
        <nav className="navbar navbar-expand-lg custom-nav navbar-dark sticky-top py-2 px-3">
            <div className="container-fluid">
                <a className="navbar-brand d-flex align-items-center" href="#feed" onClick={() => setVistaActiva('feed')}>
                    <div 
                        className="d-flex align-items-center justify-content-center me-2" 
                        style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #10b981, #059669)',
                            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                        }}
                    >
                        <i className="bi bi-trash-fill text-dark fs-5"></i>
                    </div>
                    <span className="fw-bold tracking-tight text-white fs-4">EcoSpotter</span>
                </a>

                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav" 
                    aria-controls="navbarNav" 
                    aria-expanded="false" 
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-1 mt-2 mt-lg-0">
                        <li className="nav-item">
                            <a 
                                href="#feed" 
                                className={`nav-link-custom d-flex align-items-center ${vistaActiva === 'feed' ? 'active' : ''}`}
                                onClick={() => setVistaActiva('feed')}
                            >
                                <i className="bi bi-house-door-fill me-2"></i>Inicio / Muro
                            </a>
                        </li>
                        <li className="nav-item">
                            <a 
                                href="#mapa" 
                                className={`nav-link-custom d-flex align-items-center ${vistaActiva === 'mapa' ? 'active' : ''}`}
                                onClick={() => setVistaActiva('mapa')}
                            >
                                <i className="bi bi-map-fill me-2"></i>Mapa Crítico
                            </a>
                        </li>
                        <li className="nav-item">
                            <a 
                                href="#nuevo" 
                                className={`nav-link-custom d-flex align-items-center ${vistaActiva === 'nuevo' ? 'active' : ''}`}
                                onClick={() => setVistaActiva('nuevo')}
                            >
                                <i className="bi bi-plus-circle-fill me-2"></i>Reportar Lugar
                            </a>
                        </li>
                        <li className="nav-item">
                            <a 
                                href="#usuarios" 
                                className={`nav-link-custom d-flex align-items-center ${vistaActiva === 'usuarios' ? 'active' : ''}`}
                                onClick={() => setVistaActiva('usuarios')}
                            >
                                <i className="bi bi-people-fill me-2"></i>Comunidad
                            </a>
                        </li>
                    </ul>

                    {/* Perfil Activo Pill */}
                    <div className="d-flex align-items-center mt-3 mt-lg-0">
                        {usuarioActivo ? (
                            <div 
                                className="d-flex align-items-center p-1 pe-3 border rounded-pill transition-all"
                                style={{
                                    backgroundColor: 'rgba(16, 185, 129, 0.12)',
                                    borderColor: 'rgba(16, 185, 129, 0.35)',
                                    cursor: 'pointer'
                                }}
                                onClick={openUserSelector}
                                title="Cambiar usuario activo"
                            >
                                <div 
                                    className="avatar-placeholder me-2 shadow-sm"
                                    style={{ width: '32px', height: '32px', fontSize: '0.85rem' }}
                                >
                                    {usuarioActivo.nombre.charAt(0).toUpperCase()}
                                </div>
                                <span className="text-light fw-medium small">
                                    <span className="text-secondary d-none d-sm-inline">Perfil: </span>
                                    {usuarioActivo.nombre} {usuarioActivo.apellido}
                                </span>
                            </div>
                        ) : (
                            <button 
                                className="btn btn-outline-warning btn-sm d-flex align-items-center px-3 py-2 rounded-pill animation-pulse"
                                style={{
                                    borderStyle: 'dashed',
                                    animation: 'pulse 2s infinite'
                                }}
                                onClick={openUserSelector}
                            >
                                <i className="bi bi-exclamation-triangle-fill me-2 animate-bounce"></i>
                                Seleccionar Perfil
                            </button>
                        )}
                    </div>
                </div>
            </div>
            
            {/* Keyframe animation injected inline */}
            <style>{`
                @keyframes pulse {
                    0% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.4); }
                    70% { box-shadow: 0 0 0 8px rgba(245, 158, 11, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0); }
                }
            `}</style>
        </nav>
    );
};

export default Navegacion;