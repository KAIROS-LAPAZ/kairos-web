import React, { useState, useEffect, useRef } from "react";

import {
  Menu,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  MapPin,
  Flame,
  Mountain,
  Heart,
  Camera,
  UserRound,
  Check,
  Sun,
} from "lucide-react";
import "./style.css";
import { faqs } from "./content.js";
import photos from "./gallery.json";

export default function App() {
  const [menu, setMenu] = useState(false),
    [lightbox, setLightbox] = useState(null),
    [modal, setModal] = useState(null),
    [faq, setFaq] = useState(0),
    [tab, setTab] = useState("Ingresar"),
    [notice, setNotice] = useState(false);
  const closeRef = useRef(null),
    previousFocus = useRef(null);
  const [photoLimit, setPhotoLimit] = useState(20);
  const visible = photos;
  const isGallery = window.location.pathname.replace(/\/$/, "") === "/galeria";
  useEffect(() => {
    const observer = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    let frame;
    const scroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        document.documentElement.style.setProperty(
          "--scroll",
          Math.min(window.scrollY, 900) + "px",
        ),
      );
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (modal === null && lightbox === null) return;
    previousFocus.current = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const key = (e) => {
      if (e.key === "Escape") {
        setModal(null);
        setLightbox(null);
      }
      if (lightbox !== null && e.key === "ArrowRight")
        setLightbox((i) => (i + 1) % visible.length);
      if (lightbox !== null && e.key === "ArrowLeft")
        setLightbox((i) => (i - 1 + visible.length) % visible.length);
      if (e.key === "Tab") {
        const els = [
          ...document.querySelectorAll(
            '[role="dialog"] button,[role="dialog"] input,[role="dialog"] a',
          ),
        ].filter((el) => !el.disabled);
        const first = els[0],
          last = els.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
      previousFocus.current?.focus();
    };
  }, [modal, lightbox, visible.length]);
  const openAccount = () => {
    setNotice(false);
    setModal("account");
    setMenu(false);
  };
  return (
    <>
      <a href="#contenido" className="skip">
        Saltar al contenido
      </a>
      <header>
        <a className="brand" href="/#inicio" aria-label="Kairós La Paz, inicio">
          <img src="/images/logo.png" alt="Kairós" />
          <span>
            LA PAZ<span>DIOS · AMIGO · SIEMPRE JOVEN</span>
          </span>
        </a>
        <nav className={menu ? "open" : ""} aria-label="Navegación principal">
          {[
            ["Conócenos", "nosotros"],
            ["La experiencia", "experiencia"],
            ["Galería", "galeria"],
            ["Kampamentos", "campamentos"],
          ].map(([label, id]) => (
            <a
              key={id}
              href={id === "galeria" ? "/galeria" : "/#" + id}
              aria-current={isGallery && id === "galeria" ? "page" : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <button className="account" onClick={openAccount}>
          <UserRound size={17} />
          <span>Mi Kairós</span>
        </button>
        <button
          className="menu-toggle icon"
          onClick={() => setMenu(!menu)}
          aria-label={menu ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menu}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main id="contenido">
        {isGallery ? (
          <section id="galeria" className="gallery gallery-page section">
            <a className="inline-link gallery-back" href="/">
              Volver al inicio
            </a>
            <div className="section-heading">
              <div>
                <span className="eyebrow green">
                  NUESTRO ÁLBUM, NUESTRA HISTORIA
                </span>
                <h1>
                  Esto también
                  <br />
                  es <span className="underline">Kairós.</span>
                </h1>
              </div>
              <p>
                La alegría no siempre se explica.
                <br />A veces, se ve.
              </p>
            </div>
            <div className="gallery-grid">
              {visible.slice(0, photoLimit).map((p, i) => (
                <button
                  className="gallery-item"
                  key={p.src}
                  onClick={() => setLightbox(i)}
                  aria-label={"Ampliar: " + p.title}
                >
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="800"
                    draggable={false}
                    onContextMenu={(event) => event.preventDefault()}
                    onDragStart={(event) => event.preventDefault()}
                  />
                  <span className="gallery-caption">
                    {p.title}
                    <Camera size={18} />
                  </span>
                </button>
              ))}
            </div>
            {photoLimit < visible.length && (
              <button
                className="button navy gallery-more"
                onClick={() => setPhotoLimit((count) => count + 20)}
              >
                Ver más fotos ({Math.min(photoLimit, visible.length)} de{" "}
                {visible.length})
              </button>
            )}
            <p className="gallery-note">
              Momentos reales de nuestra komunidad. <Heart size={14} />
            </p>
          </section>
        ) : (
          <>
            <section id="inicio" className="hero">
              <img
                className="hero-photo"
                src="/images/hero-original.jpg"
                alt="Fogata junto al Santísimo en un encuentro de Kairós"
                fetchPriority="high"
              />
              <div className="hero-shade" />
              <div className="hero-content">
                <span className="eyebrow">
                  <span /> KAIRÓS LA PAZ · BAJA CALIFORNIA SUR
                </span>
                <h1>
                  El Señor está contigo,
                  <br />
                  <em>
                    valiente
                    <br className="mobile-break" /> guerrero.
                  </em>
                </h1>
                <p>
                  Hay encuentros que te cambian la vida.
                  <br />
                  El tuyo puede empezar aquí.
                </p>
                <div className="hero-actions">
                  <a className="button orange" href="/#nosotros">
                    Descubre Kairós
                  </a>
                  <a className="text-link" href="/#campamentos">
                    Vive un kampamento <ChevronDown size={16} />
                  </a>
                </div>
              </div>
              <div className="hero-bottom">
                <a href="/#nosotros" className="scroll-cue">
                  <span>
                    <ChevronDown size={18} />
                  </span>{" "}
                  SIGUE EL CAMINO
                </a>
                <span className="verse">INSPIRADO EN JUECES 6, 12</span>
                <span className="hero-side">
                  UN ENCUENTRO. UN NUEVO COMIENZO.
                </span>
              </div>
            </section>
            <div className="ribbon" aria-hidden="true">
              <span>DIOS, AMIGOS Y FOGATAS</span>
              <Sun />
              <span>EL MOMENTO ES HOY</span>
              <Flame />
              <span>UN KAMPAMENTO PARA TODOS</span>
              <Sun />
            </div>
            <section id="nosotros" className="about section">
              <div className="about-copy reveal">
                <span className="eyebrow green">
                  UN LUGAR AL QUE PERTENECER
                </span>
                <h2>
                  Hay momentos.
                  <br />Y hay <span className="underline">Kairós.</span>
                </h2>
                <p className="lead">
                  El tiempo de Dios. Ese momento en el que algo dentro de ti
                  empieza a cambiar.
                </p>
                <p>
                  Somos una komunidad que encuentra a Jesús en la alegría, en la
                  amistad y en lo cotidiano. Caminamos juntos para aprender a
                  amar, servir y vivir con propósito.
                </p>
                <a className="inline-link" href="#experiencia">
                  Conoce lo que nos mueve <Plus size={18} />
                </a>
              </div>
              <div className="photo-stack reveal">
                <div className="photo-frame">
                  <img
                    src="/images/galeria/comunidadog.jpg"
                    alt="Komunidad de Kairós La Paz"
                    loading="lazy"
                  />
                  <span>De esos momentos que se quedan contigo.</span>
                </div>
                <div className="little-sticker">
                  <Heart size={25} />
                  <span>
                    Aquí también
                    <br />
                    hay lugar para ti.
                  </span>
                </div>
                <span className="handwritten">La fe se vive juntos.</span>
              </div>
            </section>
            <section id="experiencia" className="experience section">
              <div className="section-heading reveal">
                <div>
                  <span className="eyebrow green">ASÍ SE VIVE KAIRÓS</span>
                  <h2>
                    Dios. Amigos.
                    <br />
                    <span className="soft">Y mucho por descubrir.</span>
                  </h2>
                </div>
                <p>
                  Sal de la rutina. Conecta con lo que importa.
                  <br />
                  Cada encuentro es una oportunidad de comenzar.
                </p>
              </div>
              <div className="experience-grid">
                {[
                  {
                    img: "nature",
                    icon: Mountain,
                    label: "Respira",
                    title: "La creación te espera.",
                    text: "Bajar el ritmo, mirar alrededor y encontrar a Dios en lo sencillo.",
                  },
                  {
                    img: "friends",
                    icon: Heart,
                    label: "Comparte",
                    title: "Llegas tú. Nos encontramos.",
                    text: "Historias, risas y una komunidad con la que seguir caminando.",
                  },
                  {
                    img: "fire",
                    icon: Flame,
                    label: "Encuentra",
                    title: "Enciende algo dentro de ti.",
                    text: "Espacios de oración y encuentro para darle un nuevo sentido a tu vida.",
                  },
                ].map(({ img, icon: Icon, label, title, text }) => (
                  <article className="experience-card reveal" key={img}>
                    <img
                      src={"/images/" + img + ".webp"}
                      alt={title}
                      loading="lazy"
                    />
                    <div className="card-shade" />
                    <div className="card-top">
                      <Icon size={24} />
                      <span>{label}</span>
                    </div>
                    <div className="card-bottom">
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
            <section id="campamentos" className="camp-section">
              <div className="camp-photo">
                <img
                  src="/images/galeria/kampa3lapaz.jpg"
                  alt="Komunidad reunida en una experiencia al aire libre"
                  loading="lazy"
                />
              </div>
              <div className="camp-copy reveal">
                <span className="eyebrow">TU PRÓXIMA GRAN EXPERIENCIA</span>
                <h2>
                  Desconecta.
                  <br />
                  Encuentra.
                  <br />
                  <em>Vuelve diferente.</em>
                </h2>
                <p>
                  Un kampamento es un espacio para jugar, compartir y
                  encontrarte con Jesús en medio de la naturaleza.
                </p>
                <div className="camp-status">
                  <span className="status-label">PRÓXIMO KAMPAMENTO</span>
                  <h3>Una nueva historia está por comenzar.</h3>
                  <p>
                    Aquí publicaremos la próxima convocatoria con todos los
                    detalles para vivirla.
                  </p>
                  <span className="location">
                    <MapPin size={17} /> Komunidad Kairós La Paz
                  </span>
                </div>
                <button
                  className="button cream"
                  onClick={() => setModal("camp")}
                >
                  ¿Cómo será la inscripción?
                </button>
              </div>
            </section>
            <section className="quote-section">
              <span className="eyebrow">DIOS · AMIGO · SIEMPRE JOVEN</span>
              <p className="reveal">
                La aventura más grande
                <br />
                empieza con un <em>sí.</em>
              </p>
              <a className="button orange" href="/#campamentos">
                Encuentra tu próximo kampa
              </a>
              <Sun className="quote-sun" />
            </section>
            <section className="faq section">
              <div className="reveal">
                <span className="eyebrow green">
                  ANTES DE DAR EL PRIMER PASO
                </span>
                <h2>
                  Tal vez te
                  <br />
                  preguntes…
                </h2>
                <p>
                  Está bien llegar con preguntas.
                  <br />
                  Aquí empezamos a conocernos.
                </p>
              </div>
              <div>
                {faqs.map(([q, a], i) => (
                  <article
                    className={"faq-item " + (faq === i ? "expanded" : "")}
                    key={q}
                  >
                    <button
                      aria-expanded={faq === i}
                      aria-controls={"faq-" + i}
                      onClick={() => setFaq(faq === i ? null : i)}
                    >
                      {q}
                      {faq === i ? <Minus size={20} /> : <Plus size={20} />}
                    </button>
                    <div id={"faq-" + i} hidden={faq !== i}>
                      <p>{a}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
      <footer>
        <div className="footer-main">
          <a className="brand" href="/#inicio">
            <img src="/images/logo.png" alt="Kairós" />
            <span>
              LA PAZ<span>El momento es hoy.</span>
            </span>
          </a>
          <p>
            Un encuentro con Dios.
            <br />
            Una komunidad para caminar.
          </p>
          <div>
            <a href="/#nosotros">Conócenos</a>
            <a href="/galeria">Galería</a>
            <a href="/#campamentos">Kampamentos</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Kairós La Paz · Baja California Sur, México</span>
          <span>Hecho con fe, komunidad y mucho corazón.</span>
        </div>
      </footer>
      {lightbox !== null && (
        <div className="overlay" onClick={() => setLightbox(null)}>
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Galería de fotografías"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              className="close icon"
              onClick={() => setLightbox(null)}
              aria-label="Cerrar fotografía"
            >
              <X />
            </button>
            <img
              src={visible[lightbox].src}
              alt={visible[lightbox].title}
              decoding="async"
              draggable={false}
              onContextMenu={(event) => event.preventDefault()}
              onDragStart={(event) => event.preventDefault()}
            />
            <div className="lightbox-controls">
              <button
                className="icon"
                onClick={() =>
                  setLightbox((lightbox - 1 + visible.length) % visible.length)
                }
                aria-label="Fotografía anterior"
              >
                <ChevronLeft />
              </button>
              <span>
                {visible[lightbox].title}
                <small>
                  {lightbox + 1} / {visible.length}
                </small>
              </span>
              <button
                className="icon"
                onClick={() => setLightbox((lightbox + 1) % visible.length)}
                aria-label="Siguiente fotografía"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      )}
      {modal && (
        <div className="overlay" onClick={() => setModal(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close icon"
              ref={closeRef}
              onClick={() => setModal(null)}
              aria-label="Cerrar"
            >
              <X />
            </button>
            <img className="modal-logo" src="/images/logo.png" alt="Kairós" />
            {modal === "account" ? (
              <>
                <span className="eyebrow green">
                  TU ESPACIO EN LA KOMUNIDAD
                </span>
                <h2 id="modal-title">Mi Kairós</h2>
                <div className="account-tabs">
                  {["Ingresar", "Crear cuenta"].map((t) => (
                    <button
                      key={t}
                      className={tab === t ? "selected" : ""}
                      onClick={() => {
                        setTab(t);
                        setNotice(false);
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <p>
                  Muy pronto podrás consultar tus inscripciones y personalizar
                  tu perfil desde aquí.
                </p>
                <div className="demo-note">
                  <Check size={18} />
                  <span>
                    Vista previa del diseño. Todavía no se crean cuentas ni se
                    envían códigos.
                  </span>
                </div>
                <button className="button navy" onClick={() => setNotice(true)}>
                  {tab === "Ingresar"
                    ? "Ver cómo funcionará"
                    : "Conocer el registro"}
                </button>
                {notice && (
                  <p className="notice" role="status">
                    Verificarás tu número con un código enviado por WhatsApp.
                    Después tendrás acceso a tu perfil e inscripciones.
                  </p>
                )}
              </>
            ) : (
              <>
                <span className="eyebrow green">EL PRIMER PASO</span>
                <h2 id="modal-title">
                  Tu lugar en
                  <br />
                  la próxima aventura.
                </h2>
                <p>Cuando abramos una convocatoria, podrás:</p>
                <ol className="steps">
                  <li>Conocer fechas, ubicación, requisitos y costo.</li>
                  <li>Crear tu cuenta y verificar tu WhatsApp.</li>
                  <li>Completar tu inscripción y realizar el pago.</li>
                  <li>Consultar tu estado y recibir las novedades.</li>
                </ol>
                <div className="demo-note">
                  Vista previa: aún no hay una convocatoria publicada ni se
                  reciben pagos.
                </div>
                <button className="button navy" onClick={() => setModal(null)}>
                  Entendido
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
