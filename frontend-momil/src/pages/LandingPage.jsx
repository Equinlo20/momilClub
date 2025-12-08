import { Link } from 'react-router-dom';
import { FaCheckCircle, FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';

const LandingPage = () => {

    // Función para scroll suave
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="bg-white text-dark">
            {/* 1. NAVBAR MINIMALISTA */}
            <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm py-3">
                <div className="container">
                    <a className="navbar-brand fw-bold text-primary fs-3" href="#">
                        CLUB MOMIL
                    </a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                        <ul className="navbar-nav align-items-center gap-3">
                            <li className="nav-item"><button onClick={() => scrollToSection('inicio')} className="btn btn-link nav-link text-dark fw-semibold">Inicio</button></li>
                            <li className="nav-item"><button onClick={() => scrollToSection('nosotros')} className="btn btn-link nav-link text-dark fw-semibold">Nosotros</button></li>
                            <li className="nav-item"><button onClick={() => scrollToSection('vision')} className="btn btn-link nav-link text-dark fw-semibold">Visión</button></li>
                            <li className="nav-item">
                                <Link to="/login" className="nav-link text-dark fw-semibold">
                                    Iniciar Sesión
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/registro" className="btn btn-primary text-white px-4 rounded-pill shadow-sm">
                                    ¡Inscríbete!
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* 2. HERO SECTION (Usando la clase CSS) */}
            <section id="inicio" className="hero-bg">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-8">
                            <h1 className="display-2 fw-bold mb-4 lh-1">
                                El futuro del fútbol <span className="text-warning">empieza aquí.</span>
                            </h1>
                            <p className="lead mb-5 fs-4" style={{textShadow: '1px 1px 2px rgba(0,0,0,0.5)'}}>
                                Formación integral, disciplina y pasión. Únete a la familia del Club Deportivo Momil y lleva tu talento al siguiente nivel.
                            </p>
                            <div className="d-flex gap-3">
                                <Link to="/registro" className="btn btn-primary btn-lg px-5 rounded-pill shadow-lg border-0">
                                    Quiero Inscribirme
                                </Link>
                                <button onClick={() => scrollToSection('nosotros')} className="btn btn-outline-light btn-lg px-4 rounded-pill">
                                    Conocer más
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. MISION Y VISION (Diseño de Tarjetas Limpias) */}
            <section id="nosotros" className="py-5 bg-light">
                <div className="container py-5">
                    <div className="row g-5 align-items-center">
                        <div className="col-md-6">
                            <h5 className="text-primary fw-bold text-uppercase ls-2">Nuestra Misión</h5>
                            <h2 className="fw-bold mb-4 display-6">Formar personas antes que futbolistas.</h2>
                            <p className="text-muted fs-5">
                                Fomentamos el desarrollo deportivo y humano de niños y jóvenes mediante la práctica del fútbol, inculcando valores como el respeto, la disciplina y el trabajo en equipo.
                            </p>
                            <ul className="list-unstyled mt-4">
                                <li className="mb-2"><FaCheckCircle className="text-success me-2" /> Entrenadores Certificados</li>
                                <li className="mb-2"><FaCheckCircle className="text-success me-2" /> Metodología Europea</li>
                                <li className="mb-2"><FaCheckCircle className="text-success me-2" /> Acompañamiento Psicológico</li>
                            </ul>
                        </div>
                        <div className="col-md-6" id="vision">
                            <div className="p-5 bg-white rounded-4 shadow-sm border border-light">
                                <h5 className="text-warning fw-bold text-uppercase ls-2">Nuestra Visión</h5>
                                <h3 className="fw-bold mb-3">Líderes regionales en 2028</h3>
                                <p className="text-muted">
                                    Ser reconocidos como la escuela de fútbol líder en el departamento de Córdoba, destacándonos por nuestra excelencia deportiva y por ser semillero de talentos para el fútbol profesional colombiano.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. FOOTER SIMPLE */}
            <footer className="bg-dark text-white py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 mb-4">
                            <h4 className="fw-bold mb-3">Club Momil</h4>
                            <p className="text-white-50">Pasión, Disciplina y Gloria.</p>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <h5 className="mb-3">Síguenos</h5>
                            <div className="d-flex gap-3 justify-content-md-end">
                                <a href="#" className="text-white fs-4"><FaInstagram /></a>
                                <a href="#" className="text-white fs-4"><FaFacebook /></a>
                                <a href="#" className="text-white fs-4"><FaWhatsapp /></a>
                            </div>
                        </div>
                    </div>
                    <hr className="border-secondary my-4" />
                    <div className="text-center text-white-50 small">
                        &copy; 2025 Club Deportivo Momil. Desarrollado para Tesis de Grado.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;