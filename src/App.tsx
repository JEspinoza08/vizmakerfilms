import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";

import hero from "@/assets/hero.jpg";
import film1 from "@/assets/film-1.jpg";
import film2 from "@/assets/film-2.jpg";
import film3 from "@/assets/film-3.jpg";
import film4 from "@/assets/film-4.jpg";
import film5 from "@/assets/film-5.jpg";
import film6 from "@/assets/film-6.jpg";
import about from "@/assets/about.jpg";
import breakImg from "@/assets/break.jpg";
import cta from "@/assets/cta.jpg";

const WHATSAPP = "523317883335";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useScrolled(threshold = 60) {
  const [scrolled, set] = useState(false);
  useEffect(() => {
    const onScroll = () => set(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export default function App() {
  useReveal();
  return (
    <div className="min-h-screen bg-ivory text-charcoal overflow-x-hidden">
      <Header />
      <Hero />
      <Intro />
      <Portfolio />
      <Stats />
      <Experience />
      <Services />
      <About />
      <Break />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ───────────── HEADER ───────────── */
const NAV = [
  { label: "Inicio", href: "#inicio" },
  { label: "Portafolio", href: "#portafolio" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre Mí", href: "#sobre-mi" },
  { label: "Contacto", href: "#contacto" },
];

function Header() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-warm-white/95 backdrop-blur-md border-b border-border py-4"
          : "bg-transparent py-7"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 flex items-center justify-between gap-6">
        <a href="#inicio" className="flex flex-col leading-none">
          <span
            className={`font-serif text-2xl tracking-tight ${
              scrolled ? "text-charcoal" : "text-ivory"
            }`}
          >
            VizMaker
          </span>
          <span
            className={`eyebrow mt-1 text-[0.55rem] ${
              scrolled ? "text-warm-gray" : "text-ivory/80"
            }`}
          >
            Films
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`text-[0.72rem] tracking-[0.22em] uppercase font-medium transition-colors duration-300 hover:text-gold ${
                scrolled ? "text-charcoal/85" : "text-ivory/90"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="#contacto"
          className={`hidden md:inline-flex items-center px-6 py-3 text-[0.7rem] tracking-[0.26em] uppercase font-medium border transition-all duration-500 ${
            scrolled
              ? "border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory"
              : "border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal"
          }`}
        >
          Reserva tu Fecha
        </a>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden p-2 ${scrolled ? "text-charcoal" : "text-ivory"}`}
        >
          <div className="space-y-1.5">
            <span className="block w-7 h-px bg-current" />
            <span className="block w-7 h-px bg-current" />
          </div>
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-warm-white border-t border-border animate-fade-in-slow">
          <div className="px-6 py-8 flex flex-col gap-5">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-[0.78rem] tracking-[0.24em] uppercase text-charcoal/85"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit px-6 py-3 text-[0.7rem] tracking-[0.26em] uppercase border border-charcoal text-charcoal"
            >
              Reserva tu Fecha
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ───────────── HERO ───────────── */
function Hero() {
  return (
    <section id="inicio" className="relative h-screen min-h-[720px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Pareja en su boda al atardecer"
          className="h-full w-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(40,28,18,0.55)] via-[rgba(40,28,18,0.25)] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(40,28,18,0.45)] via-transparent to-[rgba(40,28,18,0.25)]" />
      </div>

      <div className="relative z-10 h-full flex flex-col">
        <div className="flex-1 flex items-center">
          <div className="mx-auto max-w-[1400px] w-full px-6 sm:px-10">
            <div className="max-w-2xl text-ivory animate-fade-up">
              <p className="eyebrow text-ivory/80 mb-8">VizMaker Films · Wedding Stories</p>
              <h1 className="font-serif text-[2.6rem] sm:text-[3.6rem] lg:text-[4.6rem] leading-[1.05] tracking-tight">
                Cada historia de amor<br />
                merece ser recordada<br />
                <span className="italic-serif text-champagne">como una película.</span>
              </h1>
              <p className="mt-10 max-w-md text-ivory/85 text-[0.78rem] tracking-[0.24em] uppercase leading-relaxed">
                Wedding Films · Cinematic Storytelling<br />
                Disponible para Destination Weddings
              </p>
              <div className="mt-12 flex flex-wrap gap-4">
                <a href="#portafolio" className="btn-gold btn-gold-hover">Ver Portafolio</a>
                <a href="#contacto" className="btn-outline btn-outline-hover">Reserva tu Fecha</a>
              </div>
            </div>
          </div>
        </div>

        <div className="pb-10">
          <div className="mx-auto max-w-[1400px] w-full px-6 sm:px-10">
            <div className="flex flex-wrap items-center gap-x-12 gap-y-3 text-ivory/75">
              {["Wedding Filmmaker", "Basado en México", "Disponible en todo el mundo"].map((t) => (
                <span key={t} className="eyebrow text-ivory/75">— {t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── INTRO ───────────── */
function Intro() {
  return (
    <section className="py-28 sm:py-40 bg-ivory">
      <div className="mx-auto max-w-[1300px] px-6 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start reveal">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-8">Más que videos</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
              Creamos películas<br />
              <span className="italic-serif text-gold">con alma.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-6">
            <p className="text-warm-gray text-[0.95rem] leading-[1.9] font-light">
              VizMaker Films transforma momentos reales en piezas cinematográficas cargadas de
              emoción, estética y narrativa. Cada boda es única. Cada emoción importa. Cada cuadro
              tiene intención — pensado para ser revivido durante generaciones.
            </p>
          </div>
        </div>

        <div className="mt-24 grid md:grid-cols-3 gap-px bg-border reveal">
          {[
            { title: "Storytelling", desc: "Historias auténticas que conectan y se sienten desde el primer cuadro." },
            { title: "Estética Cinematográfica", desc: "Cuidamos cada plano, cada luz y cada detalle para crear belleza atemporal." },
            { title: "Edición Emocional", desc: "Editamos con intención para transmitir emociones que perduran." },
          ].map((c, i) => (
            <div key={c.title} className="bg-ivory p-10 lg:p-14 text-center">
              <span className="block font-serif italic text-gold text-2xl mb-6">0{i + 1}</span>
              <h3 className="font-serif text-2xl mb-5">{c.title}</h3>
              <div className="hairline w-12 mx-auto mb-5" />
              <p className="text-warm-gray text-sm leading-relaxed font-light">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── PORTFOLIO ───────────── */
const FILMS = [
  { img: film1, title: "María & Sebastián", cat: "Wedding Film", loc: "Guadalajara, Jalisco", desc: "Una boda íntima en una hacienda colonial." },
  { img: film2, title: "A Love Story in Tulum", cat: "Destination Wedding", loc: "Tulum, Quintana Roo", desc: "Arena blanca, mar turquesa y promesas eternas." },
  { img: film3, title: "Regina & Andrés", cat: "Engagement Session", loc: "San Miguel de Allende", desc: "Bougainvillea, calles de cantera y luz dorada." },
  { img: film4, title: "Golden Hour Memories", cat: "Luxury Wedding", loc: "Puerto Vallarta, Jalisco", desc: "Una celebración bajo cielo abierto y luces cálidas." },
  { img: film5, title: "Detalles Eternos", cat: "Love Story", loc: "Ciudad de México", desc: "Lo más bello vive en los detalles más pequeños." },
  { img: film6, title: "Brand Story Session", cat: "Brand Film", loc: "Estudio · CDMX", desc: "Narrativa visual para marcas premium." },
];

function Portfolio() {
  const cats = ["Todos", "Wedding Films", "Destination Weddings", "Engagement Sessions", "Luxury Weddings", "Love Stories", "Brand Films"];
  const [active, setActive] = useState("Todos");
  const filtered = active === "Todos" ? FILMS : FILMS.filter((f) => f.cat.toLowerCase().includes(active.toLowerCase().split(" ")[0]));
  return (
    <section id="portafolio" className="py-28 sm:py-40 bg-soft-beige">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        <div className="text-center mb-20 reveal">
          <p className="eyebrow mb-6">Filmografía Destacada</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
            Historias que se viven,<br />
            <span className="italic-serif text-gold">emociones que se recuerdan.</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 mb-16 reveal">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-3 text-[0.68rem] tracking-[0.24em] uppercase transition-colors duration-300 ${
                active === c ? "text-gold border-b border-gold" : "text-warm-gray hover:text-charcoal"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((f, i) => (
            <article
              key={f.title}
              className={`group relative reveal ${i % 5 === 0 ? "lg:row-span-2" : ""}`}
              style={{ transitionDelay: `${(i % 3) * 80}ms` }}
            >
              <div className={`img-zoom relative overflow-hidden bg-stone ${i % 5 === 0 ? "aspect-[3/4] lg:aspect-[3/5]" : "aspect-[4/5]"}`}>
                <img src={f.img} alt={f.title} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-ivory">
                  <p className="eyebrow text-ivory/70 mb-2">{f.cat}</p>
                  <h3 className="font-serif text-2xl lg:text-3xl mb-1">{f.title}</h3>
                  <p className="text-ivory/75 text-xs tracking-wide mb-4">{f.loc}</p>
                  <div className="overflow-hidden max-h-0 group-hover:max-h-32 transition-all duration-700">
                    <p className="text-ivory/85 text-sm font-light leading-relaxed mb-4">{f.desc}</p>
                    <span className="text-[0.68rem] tracking-[0.28em] uppercase border-b border-champagne pb-1 text-champagne">
                      Ver Historia
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 text-center reveal">
          <a href="#contacto" className="btn-dark-outline btn-dark-outline-hover">Ver más historias</a>
        </div>
      </div>
    </section>
  );
}

/* ───────────── STATS ───────────── */
function Stats() {
  const items = [
    { n: "120+", l: "Historias de Amor" },
    { n: "8+", l: "Años Capturando Memorias" },
    { n: "15+", l: "Destinos" },
    { n: "100%", l: "Películas a Medida" },
  ];
  return (
    <section className="py-24 sm:py-32 bg-ivory">
      <div className="mx-auto max-w-[1300px] px-6 sm:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6 reveal">
          {items.map((it, i) => (
            <div key={it.n} className={`text-center ${i !== 0 ? "lg:border-l lg:border-border" : ""}`}>
              <p className="font-serif text-6xl lg:text-7xl text-charcoal mb-4">{it.n}</p>
              <div className="hairline w-10 mx-auto mb-4" />
              <p className="eyebrow">{it.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── EXPERIENCE ───────────── */
function Experience() {
  const steps = [
    { n: "01", t: "Descubrimiento", d: "Conocemos tu historia, estilo, evento y expectativas." },
    { n: "02", t: "Planeación", d: "Definimos momentos clave, locaciones, narrativa y ritmo visual." },
    { n: "03", t: "Filmación", d: "Capturamos cada detalle con enfoque cinematográfico y sensibilidad." },
    { n: "04", t: "Edición", d: "Construimos una película emocional cuidando música, color y narrativa." },
  ];
  return (
    <section id="experiencia" className="py-28 sm:py-40 bg-warm-white">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="max-w-2xl mb-24 reveal">
          <p className="eyebrow mb-6">Una experiencia pensada para</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
            Contar <span className="italic-serif text-gold">tu historia.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[42px] left-[6%] right-[6%] h-px bg-gradient-to-r from-transparent via-gold-soft to-transparent" />
          <div className="grid lg:grid-cols-4 gap-14 lg:gap-8">
            {steps.map((s, i) => (
              <div key={s.n} className="reveal text-center lg:text-left" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="relative inline-flex lg:flex items-center justify-center mb-8">
                  <span className="relative z-10 w-[84px] h-[84px] rounded-full bg-warm-white border border-gold-soft flex items-center justify-center font-serif italic text-gold text-xl">
                    {s.n}
                  </span>
                </div>
                <h3 className="font-serif text-2xl mb-4">{s.t}</h3>
                <p className="text-warm-gray text-sm leading-relaxed font-light max-w-xs mx-auto lg:mx-0">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── SERVICES ───────────── */
function Services() {
  const services = [
    { t: "Wedding Films", d: "Película completa de tu boda con narrativa emocional y edición cinematográfica." },
    { t: "Destination Weddings", d: "Cobertura premium para bodas alrededor del mundo, disponible para viajes." },
    { t: "Luxury Coverage", d: "Equipo extendido, múltiples cámaras y cobertura editorial de evento completo." },
    { t: "Wedding Trailer", d: "Resumen breve, potente, ideal para compartir en redes sociales." },
    { t: "Drone Coverage", d: "Tomas aéreas que elevan la producción y capturan otra perspectiva." },
    { t: "Instagram Reels", d: "Piezas cortas verticales, editadas para impactar y emocionar." },
    { t: "Brand Stories", d: "Videos cinematográficos para marcas premium, hoteles y wedding planners." },
  ];
  return (
    <section id="servicios" className="py-28 sm:py-40 bg-ivory">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-end mb-20 reveal">
          <div>
            <p className="eyebrow mb-6">Servicios</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
              Películas para<br /><span className="italic-serif text-gold">cada historia.</span>
            </h2>
          </div>
          <p className="text-warm-gray text-[0.95rem] leading-[1.9] font-light max-w-md lg:justify-self-end">
            Cada experiencia se diseña a la medida del evento, la pareja y la visión creativa.
            Sin paquetes genéricos. Sólo películas hechas con intención.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border reveal">
          {services.map((s, i) => (
            <div
              key={s.t}
              className="group relative bg-ivory p-10 lg:p-12 transition-colors duration-500 hover:bg-warm-white"
            >
              <span className="font-serif italic text-gold text-sm tracking-widest">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-2xl lg:text-[1.7rem] mt-6 mb-5">{s.t}</h3>
              <div className="hairline w-10 mb-5" />
              <p className="text-warm-gray text-sm leading-relaxed font-light">{s.d}</p>
              <span className="block mt-8 text-[0.68rem] tracking-[0.28em] uppercase text-charcoal/70 group-hover:text-gold transition-colors">
                Solicitar →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── ABOUT ───────────── */
function About() {
  return (
    <section id="sobre-mi" className="py-28 sm:py-40 bg-soft-beige">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5 reveal">
            <div className="img-zoom relative aspect-[4/5] overflow-hidden bg-stone">
              <img src={about} alt="Retrato del filmmaker" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <p className="eyebrow mt-6 text-center">Behind the Lens · VizMaker</p>
          </div>

          <div className="lg:col-span-7 reveal">
            <p className="eyebrow mb-6">Sobre mí</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08]">
              Detrás de cada película de boda,<br />
              hay un <span className="italic-serif text-gold">narrador.</span>
            </h2>
            <div className="hairline w-16 my-10" />
            <p className="text-warm-gray text-[0.95rem] leading-[1.95] font-light max-w-xl mb-6">
              VizMaker Films captura emociones, miradas, silencios, abrazos y momentos que se
              vuelven recuerdos atemporales. Trabajamos cada proyecto como una pieza única, con
              intención narrativa y sensibilidad visual.
            </p>
            <p className="font-serif italic text-xl text-charcoal/90 max-w-lg">
              Esto no es videografía. Esto es storytelling.
            </p>

            <div className="mt-12 flex flex-wrap gap-3">
              {["Wedding Storytelling", "Luxury Experience", "Available for Travel"].map((b) => (
                <span
                  key={b}
                  className="px-5 py-2 text-[0.66rem] tracking-[0.26em] uppercase border border-gold-soft text-charcoal/80"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── BREAK ───────────── */
function Break() {
  return (
    <section className="relative h-[70vh] min-h-[480px] overflow-hidden">
      <img src={breakImg} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-charcoal/10" />
    </section>
  );
}

/* ───────────── TESTIMONIALS ───────────── */
function Testimonials() {
  const items = [
    { q: "Revivimos nuestro video mil veces. Sentimos que volvimos a vivir ese día.", a: "Paola & Diego" },
    { q: "No fue sólo un video, fue una película de nuestra historia. Inolvidable.", a: "Andrea & Luis" },
    { q: "Captó detalles que ni nosotros habíamos notado. Una obra de arte.", a: "Valeria & Carlos" },
  ];
  return (
    <section className="py-28 sm:py-40 bg-champagne/40">
      <div className="mx-auto max-w-[1300px] px-6 sm:px-10">
        <div className="text-center mb-20 reveal">
          <p className="eyebrow mb-6">Testimonios</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
            Palabras que <span className="italic-serif text-gold">nos inspiran.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((t, i) => (
            <figure
              key={t.a}
              className="bg-warm-white p-10 lg:p-12 reveal flex flex-col"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-gold tracking-[0.4em] text-sm mb-6">★ ★ ★ ★ ★</div>
              <blockquote className="font-serif italic text-xl lg:text-2xl leading-[1.45] text-charcoal/90 flex-1">
                “{t.q}”
              </blockquote>
              <figcaption className="eyebrow mt-8">— {t.a}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── FAQ ───────────── */
function FAQ() {
  const faqs = [
    { q: "¿Realizan bodas fuera de México?", a: "Sí. Estamos disponibles para destination weddings en todo el mundo. Coordinamos viaje y logística contigo." },
    { q: "¿Con cuánto tiempo de anticipación debo reservar?", a: "Recomendamos reservar entre 6 y 12 meses antes para garantizar tu fecha en temporada alta." },
    { q: "¿Entregan teaser para redes sociales?", a: "Sí. Incluimos un teaser de 60–90 segundos en todos los paquetes." },
    { q: "¿Incluyen tomas con dron?", a: "Sí, sujeto a regulación del lugar. Trabajamos con piloto certificado." },
    { q: "¿Cuánto tiempo demora la entrega final?", a: "La película final se entrega entre 8 y 12 semanas después de la boda." },
    { q: "¿Trabajan con wedding planners?", a: "Por supuesto. Colaboramos con planners de lujo en México y el extranjero." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-28 sm:py-40 bg-ivory">
      <div className="mx-auto max-w-[1000px] px-6 sm:px-10">
        <div className="text-center mb-16 reveal">
          <p className="eyebrow mb-6">Preguntas Frecuentes</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
            Las dudas <span className="italic-serif text-gold">más comunes.</span>
          </h2>
        </div>

        <div className="reveal">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-border">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-7 text-left group"
                >
                  <span className="font-serif text-lg lg:text-xl text-charcoal/90 group-hover:text-gold transition-colors">
                    {f.q}
                  </span>
                  <span className={`text-gold text-2xl font-light transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
                <div className={`grid transition-all duration-500 ease-out ${isOpen ? "grid-rows-[1fr] pb-7" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="text-warm-gray text-[0.95rem] leading-[1.85] font-light max-w-2xl pr-10">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────── FINAL CTA ───────────── */
function FinalCTA() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <img src={cta} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/65 via-charcoal/40 to-charcoal/20" />
      <div className="relative z-10 mx-auto max-w-[1400px] w-full px-6 sm:px-10 py-32">
        <div className="max-w-2xl text-ivory reveal">
          <p className="eyebrow text-ivory/75 mb-8">Reserva tu fecha</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] leading-[1.05] text-[#E7D5BE] drop-shadow-md">
  Tu boda merece más<br />
  que un video.<br />
  <span className="italic-serif text-white">
    Creemos algo que sientas<br />treinta años después.
  </span>
</h2>
          <div className="mt-12 flex flex-wrap gap-4">
            <a href="#contacto" className="btn-gold btn-gold-hover">Reserva tu Fecha</a>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
              className="btn-outline btn-outline-hover"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── CONTACT ───────────── */
function Contact() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", date: "", venue: "", message: "",
  });
  const onChange = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg =
      `Hola VizMaker Films!%0A%0AMi nombre es ${form.name || "—"}.%0A` +
      `Nos casamos el ${form.date || "—"}.%0A` +
      `Venue: ${form.venue || "—"}.%0A%0A` +
      `${form.message ? form.message + "%0A%0A" : ""}` +
      `Nos encantaría recibir más información sobre sus películas de boda.%0A%0A¡Gracias!`;
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
  };

  const fieldClass =
    "w-full bg-transparent border-b border-border focus:border-gold py-3 text-charcoal placeholder-warm-gray/60 outline-none transition-colors";


  return (
    <section id="contacto" className="py-28 sm:py-40 bg-warm-white">
      <div className="mx-auto max-w-[1300px] px-6 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-5 reveal">
            <p className="eyebrow mb-6">Contacto</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08]">
              Hablemos de<br />tu <span className="italic-serif text-gold">boda.</span>
            </h2>
            <div className="hairline w-16 my-10" />
            <p className="text-warm-gray text-[0.95rem] leading-[1.9] font-light max-w-md mb-10">
              Escríbenos por WhatsApp o completa el formulario y recibirás más
              información sin compromiso.
            </p>

            <div className="space-y-6 text-charcoal/90">
              <div>
                <p className="eyebrow mb-2">WhatsApp</p>
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-serif text-2xl text-gold hover:text-charcoal transition-colors"
                >
                  +52 331 788 3335
                </a>
              </div>
              <div>
                <p className="eyebrow mb-2">Ubicación</p>
                <p className="font-serif text-lg">Guadalajara, México · Disponible para viajes</p>
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-7 reveal grid sm:grid-cols-2 gap-x-8 gap-y-8">
            <label className="block">
              <span className="eyebrow block mb-3">Nombre</span>
              <input type="text" required value={form.name} onChange={onChange("name")} className={fieldClass} />
            </label>
            <label className="block">
              <span className="eyebrow block mb-3">Email</span>
              <input type="email" required value={form.email} onChange={onChange("email")} className={fieldClass} />
            </label>
            <label className="block">
              <span className="eyebrow block mb-3">Teléfono</span>
              <input type="tel" value={form.phone} onChange={onChange("phone")} className={fieldClass} />
            </label>
            <label className="block">
              <span className="eyebrow block mb-3">Fecha de Boda</span>
              <input type="date" value={form.date} onChange={onChange("date")} className={fieldClass} />
            </label>
            <label className="block sm:col-span-2">
              <span className="eyebrow block mb-3">Venue / Lugar</span>
              <input type="text" value={form.venue} onChange={onChange("venue")} className={fieldClass} />
            </label>
            <label className="sm:col-span-2 block">
              <span className="eyebrow block mb-3">Mensaje</span>
              <textarea
                rows={4}
                value={form.message}
                onChange={onChange("message")}
                className="w-full bg-transparent border-b border-border focus:border-gold py-3 text-charcoal outline-none resize-none transition-colors"
              />
            </label>
            <div className="sm:col-span-2 pt-4">
              <button type="submit" className="btn-gold btn-gold-hover">Enviar por WhatsApp</button>
              <p className="mt-6 text-xs text-warm-gray tracking-wide">
                Al enviar serás redirigido a WhatsApp con tu mensaje listo.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ───────────── FOOTER ───────────── */
function Footer() {
  return (
    <footer className="bg-champagne/50 pt-20 pb-10">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <p className="font-serif text-3xl">VizMaker</p>
            <p className="eyebrow mt-2">Films</p>
            <p className="mt-8 text-warm-gray text-sm leading-relaxed max-w-xs font-light">
              Wedding Filmmaker · México<br />Disponible para viajes alrededor del mundo.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-5">Navegación</p>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="font-serif text-lg text-charcoal/85 hover:text-gold transition-colors">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-5">Contacto</p>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
              className="block font-serif text-lg text-charcoal/85 hover:text-gold transition-colors"
            >
              +52 331 788 3335
            </a>
            <a
              href="mailto:hola@vizmakerfilms.com"
              className="block mt-2 font-serif text-lg text-charcoal/85 hover:text-gold transition-colors"
            >
              hola@vizmakerfilms.com
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="block mt-2 font-serif text-lg text-charcoal/85 hover:text-gold transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="hairline mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs tracking-widest uppercase text-warm-gray">
          <p>© {new Date().getFullYear()} VizMaker Films</p>
          <p>Crafted with care · México</p>
        </div>
      </div>
    </footer>
  );
}

/* ───────────── FLOATING WHATSAPP ───────────── */
function FloatingWhatsApp() {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <a
      ref={ref}
      href={`https://wa.me/${WHATSAPP}`}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid place-items-center w-14 h-14 rounded-full bg-champagne text-charcoal border border-gold-soft shadow-[0_10px_30px_-12px_rgba(120,90,40,0.35)] hover:bg-gold hover:text-ivory transition-all duration-500"
    >
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden>
        <path d="M20.52 3.48A11.78 11.78 0 0 0 12.06 0C5.5 0 .2 5.3.2 11.84a11.7 11.7 0 0 0 1.66 6.05L0 24l6.27-1.64a11.85 11.85 0 0 0 5.78 1.5h.01c6.55 0 11.86-5.3 11.86-11.84 0-3.16-1.23-6.13-3.4-8.36zM12.06 21.8h-.01a9.79 9.79 0 0 1-4.99-1.37l-.36-.22-3.72.98 1-3.63-.23-.37a9.83 9.83 0 0 1-1.5-5.2c0-5.43 4.42-9.86 9.85-9.86 2.63 0 5.1 1.03 6.96 2.9a9.79 9.79 0 0 1 2.88 6.97c0 5.43-4.42 9.8-9.88 9.8zm5.4-7.36c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.93 1.15-.17.2-.34.22-.63.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.34.45-.5.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.9-2.18-.24-.57-.48-.5-.66-.5h-.56c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.48s1.07 2.88 1.22 3.08c.15.2 2.11 3.23 5.12 4.52.72.31 1.28.5 1.71.64.72.23 1.37.2 1.89.12.58-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.56-.34z"/>
      </svg>
    </a>
  );
}
