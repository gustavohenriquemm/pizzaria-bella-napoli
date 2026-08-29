'use client';

import { SyntheticEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarHeart,
  Camera,
  Check,
  ChefHat,
  CircleCheck,
  Clock3,
  Flame,
  GlassWater,
  Heart,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Quote,
  Sparkles,
  Star,
  Wheat,
  X,
} from 'lucide-react';

const navItems = [
  ['Início', 'inicio'],
  ['Sobre', 'sobre'],
  ['Serviços', 'servicos'],
  ['Cardápio', 'cardapio'],
  ['Galeria', 'galeria'],
  ['Depoimentos', 'depoimentos'],
  ['Contato', 'contato'],
];

const services = [
  { title: 'Casamentos', description: 'Tornamos seu grande dia ainda mais especial com sabores inesquecíveis.', icon: Heart, image: '/evento-forno.png', position: '38% center' },
  { title: 'Aniversários', description: 'Do pequeno ao grande, comemoramos com pizza e muita celebração.', icon: CalendarHeart, image: '/hero-pizza.png', position: '62% center' },
  { title: 'Eventos corporativos', description: 'Soluções completas para encontros empresariais com sofisticação e sabor.', icon: Building2, image: '/evento-forno.png', position: '70% center' },
  { title: 'Festas particulares', description: 'Reúna quem você ama e deixe toda a experiência com a gente.', icon: GlassWater, image: '/pizza-artesanal.png', position: 'center 62%' },
];

const pizzas = [
  { name: 'Bella Margherita', ingredients: 'Pomodoro italiano, fior di latte, grana padano, manjericão e azeite extravirgem', tag: 'A assinatura' },
  { name: 'Diavola Affumicata', ingredients: 'Pepperoni artesanal, mozzarella, pomodoro, mel picante e pimenta calabresa', tag: 'Intensa' },
  { name: 'Prosciutto & Rucola', ingredients: 'Presunto cru, mozzarella, rúcula fresca, tomate confit e parmesão', tag: 'Elegante' },
  { name: 'Funghi Tartufata', ingredients: 'Mix de cogumelos, creme de parmesão, mozzarella e azeite trufado', tag: 'Vegetariana' },
  { name: 'Pera & Gorgonzola', ingredients: 'Pera caramelizada, gorgonzola dolce, mozzarella, nozes e mel', tag: 'Surpreendente' },
  { name: 'Caprese al Fuoco', ingredients: 'Tomate assado, mozzarella de búfala, pesto, manjericão e flor de sal', tag: 'Leve' },
];

const testimonials = [
  { quote: 'A Bella Pizza não foi apenas o buffet do nosso casamento. Virou uma das lembranças mais comentadas da noite.', name: 'Marina & Rafael', event: 'Casamento • 180 convidados' },
  { quote: 'Equipe impecável, montagem linda e pizzas saindo perfeitas a noite toda. Parecia uma trattoria exclusiva dentro do evento.', name: 'Camila A.', event: 'Aniversário • 90 convidados' },
  { quote: 'Trouxeram leveza e sofisticação para nossa confraternização. Todo mundo participou, conversou e viveu a experiência.', name: 'Eduardo M.', event: 'Evento corporativo • 140 convidados' },
];

function Brand() {
  return (
    <span className="brand" aria-label="Bella Pizza Eventos">
      <span>Bella Pizza</span>
      <small>EVENTOS</small>
    </span>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span />{children}</p>;
}

function PrimaryButton({ children, href = '#contato', light = false }: { children: React.ReactNode; href?: string; light?: boolean }) {
  return <a className={`primary-button ${light ? 'primary-button-light' : ''}`} href={href}>{children}<ArrowUpRight size={16} /></a>;
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const menuOverlay = useRef<HTMLDivElement>(null);
  const testimonialTrack = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    lenis.on('scroll', () => ScrollTrigger.update());
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .fromTo('.hero-media', { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.8 })
        .from('.hero-kicker', { y: 18, opacity: 0, duration: 0.7 }, '-=1.05')
        .from('.hero-line > span', { yPercent: 115, duration: 1.05, stagger: 0.16 }, '-=.62')
        .from('.hero-copy', { y: 24, opacity: 0, duration: 0.75 }, '-=.56')
        .from('.hero-actions', { y: 20, opacity: 0, duration: 0.7 }, '-=.48')
        .from('.hero-seal', { x: 55, scale: 0.82, opacity: 0, duration: 0.9 }, '-=.64')
        .from('.scroll-cue', { opacity: 0, y: -8, duration: 0.55 }, '-=.3');

      gsap.to('.hero-content', { y: -80, opacity: 0.18, ease: 'none', scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-media', { scale: 1.1, yPercent: 7, ease: 'none', scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true } });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element, { y: 48, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 86%', once: true } });
      });

      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((wrapper) => {
        gsap.from(wrapper.children, { y: 68, opacity: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: wrapper, start: 'top 82%', once: true } });
      });

      gsap.from('.about-visual-inner', { clipPath: 'inset(0 100% 0 0 round 110px 22px 90px 22px)', scale: 1.1, duration: 1.35, ease: 'power3.inOut', scrollTrigger: { trigger: '.about-visual', start: 'top 78%', once: true } });
      gsap.to('.about-image', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.about-visual', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.to('.experience-media', { yPercent: 12, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.experience-section', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from('.experience-words span', { yPercent: 120, stagger: 0.04, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: '.experience-words', start: 'top 75%', once: true } });
    }, root);

    const onMouseMove = (event: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 18;
      const y = (event.clientY / window.innerHeight - 0.5) * 12;
      gsap.to('.hero-media', { x, y, duration: 1.4, ease: 'power3.out', overwrite: 'auto' });
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      context.revert();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const overlay = menuOverlay.current;
    if (!overlay) return;
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      gsap.set(overlay, { display: 'flex' });
      gsap.timeline().fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.35 }).fromTo('.mobile-nav-link', { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.07, ease: 'power3.out' }, '-=.1');
    } else {
      document.body.style.overflow = '';
      gsap.to(overlay, { opacity: 0, duration: 0.3, onComplete: () => gsap.set(overlay, { display: 'none' }) });
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const slideTestimonials = (direction: number) => {
    testimonialTrack.current?.scrollBy({ left: direction * Math.min(window.innerWidth * 0.75, 620), behavior: 'smooth' });
  };

  const submitBudget = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5500);
    event.currentTarget.reset();
  };

  return (
    <div ref={root}>
      <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
        <div className="header-inner">
          <a href="#inicio"><Brand /></a>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <PrimaryButton>Solicitar orçamento</PrimaryButton>
          <button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Abrir menu"><Menu /></button>
        </div>
      </header>

      <div className="mobile-menu" ref={menuOverlay} aria-hidden={!menuOpen}>
        <div className="mobile-menu-top"><Brand /><button onClick={() => setMenuOpen(false)} aria-label="Fechar menu"><X /></button></div>
        <nav aria-label="Navegação mobile">
          {navItems.map(([label, id], index) => <a className="mobile-nav-link" key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}><small>0{index + 1}</small>{label}<ArrowUpRight /></a>)}
        </nav>
        <p>São Paulo e região • Eventos sob consulta</p>
      </div>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-media" />
          <div className="hero-overlay" />
          <div className="hero-content shell">
            <div className="hero-copyblock">
              <Eyebrow><span className="hero-kicker">EXPERIÊNCIAS QUE FICAM</span></Eyebrow>
              <h1>
                <span className="hero-line"><span>Levamos o forno.</span></span>
                <span className="hero-line"><span>Criamos <em>momentos.</em></span></span>
              </h1>
              <p className="hero-copy">Transformamos seu evento em uma experiência única com o verdadeiro sabor da pizza artesanal, feita na hora e com ingredientes selecionados.</p>
              <div className="hero-actions">
                <PrimaryButton>Solicitar orçamento</PrimaryButton>
                <a className="secondary-button" href="#sobre"><span><Play /></span>Ver experiência</a>
              </div>
            </div>
            <div className="hero-seal"><Flame /><strong>FORNO<br />A LENHA</strong><span>SABOR QUE ENCANTA</span></div>
          </div>
          <a className="scroll-cue" href="#sobre">SCROLL<ArrowDown /></a>
        </section>

        <section className="about section-pad" id="sobre">
          <div className="ember ember-one" />
          <div className="shell about-grid">
            <div className="about-content">
              <Eyebrow>QUEM SOMOS</Eyebrow>
              <h2 data-reveal>Mais que pizza,<br />entregamos <em>experiências.</em></h2>
              <p data-reveal>A Bella Pizza Eventos nasceu da paixão por criar momentos especiais. Levamos nosso forno a lenha até você para transformar qualquer ocasião em uma experiência gastronômica inesquecível.</p>
              <div className="features" data-stagger>
                <div><Leaf /><span>Ingredientes<br />selecionados</span></div>
                <div><Flame /><span>Forno<br />a lenha</span></div>
                <div><Sparkles /><span>Atendimento<br />premium</span></div>
              </div>
              <div data-reveal><PrimaryButton href="#servicos" light>Conhecer mais</PrimaryButton></div>
            </div>
            <div className="about-visual">
              <div className="about-outline" />
              <div className="about-visual-inner"><div className="about-image" /></div>
              <div className="about-note"><span>Desde</span><strong>2014</strong><small>criando memórias</small></div>
              <Leaf className="decor-leaf decor-leaf-one" />
              <Leaf className="decor-leaf decor-leaf-two" />
            </div>
          </div>
          <div className="shell stats" data-stagger>
            <div><strong>850<sup>+</sup></strong><span>eventos realizados</span></div>
            <div><strong>98<sup>%</sup></strong><span>de clientes indicam</span></div>
            <div><strong>12<sup>+</sup></strong><span>sabores autorais</span></div>
            <div><strong>4.9</strong><span>avaliação média</span></div>
          </div>
        </section>

        <section className="services section-pad" id="servicos">
          <div className="shell">
            <div className="section-heading centered">
              <Eyebrow>NOSSOS SERVIÇOS</Eyebrow>
              <h2 data-reveal>Levamos a experiência<br />até o <em>seu evento</em></h2>
              <p data-reveal>Atendemos diferentes celebrações com toda a estrutura necessária para que você e seus convidados aproveitem o melhor.</p>
            </div>
            <div className="service-grid" data-stagger>
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <article className="service-card" key={service.title}>
                    <div className="service-image" style={{ backgroundImage: `url(${service.image})`, backgroundPosition: service.position }}><span>0{index + 1}</span></div>
                    <div className="service-info"><Icon /><h3>{service.title}</h3><p>{service.description}</p><a href="#contato" aria-label={`Solicitar orçamento para ${service.title}`}><ArrowUpRight /></a></div>
                  </article>
                );
              })}
            </div>
            <div className="center-action" data-reveal><PrimaryButton>Solicitar orçamento</PrimaryButton></div>
          </div>
        </section>

        <section className="experience-section">
          <div className="experience-media" />
          <div className="experience-shade" />
          <div className="experience-copy shell">
            <Flame />
            <h2 className="experience-words">
              <span>Não servimos apenas pizza.</span>
              <span>Criamos parte da <em>memória</em></span>
              <span>do seu evento.</span>
            </h2>
            <p>Fogo aceso, massa aberta na hora e convidados ao redor: cada detalhe vira parte da celebração.</p>
          </div>
        </section>

        <section className="menu-section section-pad" id="cardapio">
          <div className="shell menu-layout">
            <aside className="menu-intro">
              <Eyebrow>O NOSSO CARDÁPIO</Eyebrow>
              <h2 data-reveal>Sabores com<br /><em>identidade.</em></h2>
              <p data-reveal>Uma seleção equilibrada entre clássicos italianos e combinações autorais. O cardápio final é pensado de acordo com o perfil do seu evento.</p>
              <div className="menu-photo" data-reveal><span><Wheat />Massa de longa fermentação</span></div>
            </aside>
            <div className="pizza-list" data-stagger>
              {pizzas.map((pizza, index) => (
                <article key={pizza.name}>
                  <div className="pizza-number">0{index + 1}</div>
                  <div><div className="pizza-title"><h3>{pizza.name}</h3><span>{pizza.tag}</span></div><p>{pizza.ingredients}</p></div>
                  <Flame />
                </article>
              ))}
              <div className="menu-footnote"><CircleCheck /><p>Também criamos opções vegetarianas, veganas e sem lactose sob consulta.</p><a href="#contato">Montar meu menu <ArrowUpRight /></a></div>
            </div>
          </div>
        </section>

        <section className="journey section-pad">
          <div className="shell">
            <div className="section-heading centered">
              <Eyebrow>COMO FUNCIONA</Eyebrow>
              <h2 data-reveal>Do primeiro contato<br />ao último <em>brinde.</em></h2>
            </div>
            <div className="journey-grid" data-stagger>
              <article><span>01</span><MessageCircle /><h3>Conte sobre o evento</h3><p>Data, local, estilo e número estimado de convidados.</p></article>
              <article><span>02</span><ChefHat /><h3>Criamos a experiência</h3><p>Definimos cardápio, equipe, estrutura e ritmo de serviço.</p></article>
              <article><span>03</span><Flame /><h3>Acendemos o forno</h3><p>Chegamos, montamos e preparamos tudo diante dos convidados.</p></article>
              <article><span>04</span><Star /><h3>Você aproveita</h3><p>Nossa equipe cuida do serviço do início ao fim.</p></article>
            </div>
          </div>
        </section>

        <section className="gallery section-pad" id="galeria">
          <div className="shell">
            <div className="gallery-heading">
              <div><Eyebrow>GALERIA</Eyebrow><h2 data-reveal>Fogo, sabor<br />e <em>celebração.</em></h2></div>
              <p data-reveal>Um pouco do que acontece quando o forno vira o coração do evento.</p>
            </div>
            <div className="gallery-grid" data-stagger>
              <div className="gallery-item gallery-a"><span>O fogo</span></div>
              <div className="gallery-item gallery-b"><span>O cuidado</span></div>
              <div className="gallery-item gallery-c"><span>Os detalhes</span></div>
              <div className="gallery-item gallery-d"><span>A celebração</span></div>
              <a className="gallery-social" href="https://instagram.com" target="_blank" rel="noreferrer"><Camera /><span>Siga nossos eventos</span><strong>@bellapizza.eventos</strong><ArrowUpRight /></a>
            </div>
          </div>
        </section>

        <section className="testimonials section-pad" id="depoimentos">
          <div className="shell">
            <div className="testimonial-heading">
              <div><Eyebrow>DEPOIMENTOS</Eyebrow><h2 data-reveal>Histórias que<br /><em>ficam.</em></h2></div>
              <div className="testimonial-controls"><button onClick={() => slideTestimonials(-1)} aria-label="Depoimento anterior"><ArrowLeft /></button><button onClick={() => slideTestimonials(1)} aria-label="Próximo depoimento"><ArrowRight /></button></div>
            </div>
            <div className="testimonial-track" ref={testimonialTrack}>
              {testimonials.map((testimonial) => (
                <article key={testimonial.name}>
                  <Quote />
                  <div className="stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} />)}</div>
                  <blockquote>“{testimonial.quote}”</blockquote>
                  <div><span>{testimonial.name.slice(0, 1)}</span><p><strong>{testimonial.name}</strong><small>{testimonial.event}</small></p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contato">
          <div className="contact-glow" />
          <div className="shell contact-grid">
            <div className="contact-copy">
              <Eyebrow>VAMOS CONVERSAR?</Eyebrow>
              <h2 data-reveal>Seu evento merece<br />uma experiência <em>única.</em></h2>
              <p data-reveal>Conte um pouco sobre a sua celebração. Em até um dia útil, nossa equipe retorna com os próximos passos e uma proposta personalizada.</p>
              <div className="contact-direct" data-stagger>
                <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer"><MessageCircle /><span><small>Prefere WhatsApp?</small><strong>Falar com especialista</strong></span><ArrowUpRight /></a>
                <div><Clock3 /><span><small>Atendimento</small><strong>Seg–Sex • 9h às 18h</strong></span></div>
                <div><MapPin /><span><small>Onde atendemos</small><strong>São Paulo e região</strong></span></div>
              </div>
            </div>
            <form className="budget-form" onSubmit={submitBudget} data-reveal>
              <div className="form-heading"><span>01</span><div><small>SOLICITAÇÃO DE ORÇAMENTO</small><h3>Conte sobre o seu evento</h3></div></div>
              <div className="form-grid">
                <label><span>Seu nome</span><input required name="nome" placeholder="Como podemos te chamar?" /></label>
                <label><span>WhatsApp</span><input required name="whatsapp" type="tel" placeholder="(11) 99999-9999" /></label>
                <label><span>E-mail</span><input required name="email" type="email" placeholder="voce@email.com" /></label>
                <label><span>Tipo de evento</span><select required name="evento" defaultValue=""><option value="" disabled>Selecione uma opção</option><option>Casamento</option><option>Aniversário</option><option>Evento corporativo</option><option>Festa particular</option><option>Outro</option></select></label>
                <label><span>Data prevista</span><input name="data" type="date" /></label>
                <label><span>Nº de convidados</span><input name="convidados" type="number" min="20" placeholder="Ex.: 120" /></label>
                <label className="full-field"><span>Conte um pouco mais</span><textarea name="mensagem" rows={4} placeholder="Local, horário e o que você imagina para essa experiência..." /></label>
              </div>
              <button type="submit">Enviar solicitação <ArrowUpRight /></button>
              <p className={`form-success ${sent ? 'show' : ''}`}><Check /> Recebemos sua solicitação. Falaremos com você em breve!</p>
              <small className="privacy-note">Ao enviar, você concorda em ser contatado pela nossa equipe.</small>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell footer-top">
          <div><Brand /><p>Pizza artesanal, fogo a lenha<br />e momentos feitos para ficar.</p></div>
          <div><small>NAVEGUE</small>{navItems.slice(1, 6).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
          <div><small>FALE COM A GENTE</small><a href="tel:+5511999999999"><Phone /> (11) 99999-9999</a><a href="mailto:ola@bellapizzaeventos.com.br"><Mail /> ola@bellapizzaeventos.com.br</a><a href="https://instagram.com" target="_blank" rel="noreferrer"><Camera /> @bellapizza.eventos</a></div>
          <div className="footer-badge"><Flame /><span><strong>FORNO</strong><small>ACESO NO SEU EVENTO</small></span></div>
        </div>
        <div className="shell footer-bottom"><span>© 2026 Bella Pizza Eventos</span><span>Feito com fogo, farinha e afeto.</span><a href="#inicio">Voltar ao topo <ArrowUpRight /></a></div>
      </footer>

      <a className="whatsapp-float" href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" aria-label="Falar pelo WhatsApp"><MessageCircle /><span>Vamos conversar?</span></a>
    </div>
  );
}
