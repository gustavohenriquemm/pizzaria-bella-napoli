'use client';

import { SyntheticEvent, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChefHat,
  CircleCheck,
  Clock3,
  Flame,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Quote,
  Sparkles,
  Star,
  Users,
  UtensilsCrossed,
  Wheat,
  X,
} from 'lucide-react';

const navItems = [
  ['Início', 'inicio'],
  ['Sobre', 'sobre'],
  ['Serviços', 'servicos'],
  ['Cardápio', 'cardapio'],
  ['Galeria', 'galeria'],
  ['Experiência', 'depoimentos'],
  ['Contato', 'contato'],
];

const services = [
  { title: 'Forno no local', description: 'Levamos e montamos a estrutura para assar e servir as pizzas frescas durante todo o rodízio.', icon: Flame, image: '/evento-forno.png', position: '70% center' },
  { title: 'Pizzaiolo', description: 'Profissional responsável pelo preparo artesanal e pelo ritmo das pizzas ao longo do evento.', icon: ChefHat, image: '/hero-pizza.png', position: '68% center' },
  { title: 'Equipe de serviço', description: 'Garçons circulam, servem os convidados e mantêm a experiência leve e fluida.', icon: Users, image: '/evento-forno.png', position: '36% center' },
  { title: 'Tudo incluído', description: 'Pratos, talheres e guardanapos já fazem parte da experiência. Você não precisa se preocupar.', icon: UtensilsCrossed, image: '/pizza-social-real.jpg', position: 'center 58%' },
];

const pizzas = [
  { name: 'Calabresa com muçarela', ingredients: 'Calabresa, muçarela e molho artesanal', tag: 'Salgada' },
  { name: 'Frango com catupiry', ingredients: 'Frango temperado, catupiry e muçarela', tag: 'Salgada' },
  { name: 'Quatro queijos', ingredients: 'Combinação cremosa de quatro queijos', tag: 'Salgada' },
  { name: 'Bacon', ingredients: 'Muçarela e bacon dourado', tag: 'Salgada' },
  { name: 'Margherita', ingredients: 'Muçarela, tomate e manjericão fresco', tag: 'Salgada' },
  { name: 'Muçarela', ingredients: 'O clássico que agrada a todos', tag: 'Salgada' },
  { name: 'Pepperoni', ingredients: 'Muçarela e pepperoni levemente picante', tag: 'Salgada' },
  { name: 'Calabresa', ingredients: 'Calabresa, cebola e molho artesanal', tag: 'Salgada' },
  { name: 'Calabresa com catupiry', ingredients: 'Calabresa, catupiry e muçarela', tag: 'Salgada' },
  { name: 'Sabor especial', ingredients: 'Uma criação especial selecionada para o evento', tag: 'Salgada' },
  { name: 'Chocolate com morango', ingredients: 'Chocolate cremoso e morangos frescos', tag: 'Doce' },
  { name: 'Brigadeiro', ingredients: 'Brigadeiro cremoso e granulado', tag: 'Doce' },
  { name: 'Nutella com morango', ingredients: 'Creme de avelã e morangos frescos', tag: 'Doce' },
  { name: 'Banana com canela', ingredients: 'Banana, canela e doce de leite', tag: 'Doce' },
  { name: 'Duo', ingredients: 'Chocolate branco e chocolate ao leite', tag: 'Doce' },
];

const testimonials = [
  { quote: 'Pizzas doces e salgadas saindo quentinhas durante todo o evento, sem depender de pedidos ou espera.', name: 'SERVIÇO CONTÍNUO', event: 'Três horas de rodízio' },
  { quote: 'Forno, pizzaiolo, garçons, pratos, talheres e guardanapos: a estrutura chega pronta para funcionar.', name: 'ZERO PREOCUPAÇÃO', event: 'A gente cuida de tudo' },
  { quote: 'Massa de longa fermentação, ingredientes selecionados e preparo ao vivo para reunir todo mundo.', name: 'PIZZA QUE SOCIALIZA', event: 'Boa companhia em cada fatia' },
];

function Brand() {
  return (
    <span className="brand" aria-label="Pizza Social">
      <Image src="/pizza-social-logo.png" alt="Pizza Social" width={138} height={58} priority />
    </span>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span />{children}</p>;
}

function PrimaryButton({ children, href = '#contato', light = false }: { children: React.ReactNode; href?: string; light?: boolean }) {
  return <a className={`primary-button ${light ? 'primary-button-light' : ''}`} href={href}>{children}<ArrowUpRight size={16} /></a>;
}

function MobileCarouselControls() {
  return (
    <div className="mobile-carousel-controls">
      <span>Deslize para ver</span>
      <div><CarouselPrevious className="carousel-control" /><CarouselNext className="carousel-control" /></div>
    </div>
  );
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
        .from('.hero-promise', { y: 20, opacity: 0, duration: 0.7 }, '-=.58')
        .from('.hero-copy', { y: 24, opacity: 0, duration: 0.75 }, '-=.56')
        .from('.hero-actions', { y: 20, opacity: 0, duration: 0.7 }, '-=.48')
        .from('.hero-facts > div', { y: 18, opacity: 0, duration: 0.6, stagger: 0.09 }, '-=.38')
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
    const form = event.currentTarget;
    const data = new FormData(form);
    const readField = (key: string, fallback = '') => {
      const value = data.get(key);
      return typeof value === 'string' && value.trim() ? value.trim() : fallback;
    };
    const message = [
      'Olá! Vim pelo site da Pizza Social e gostaria de um orçamento.',
      `Nome: ${readField('nome')}`,
      `WhatsApp: ${readField('whatsapp')}`,
      `E-mail: ${readField('email')}`,
      `Evento: ${readField('evento')}`,
      `Data: ${readField('data', 'a definir')}`,
      `Convidados: ${readField('convidados', 'a definir')}`,
      `Detalhes: ${readField('mensagem', 'sem detalhes adicionais')}`,
    ].join('\n');
    window.open(`https://wa.me/5511960979167?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
    setTimeout(() => setSent(false), 5500);
    form.reset();
  };

  return (
    <div ref={root}>
      <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
        <div className="header-inner">
          <a href="#inicio"><Brand /></a>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <PrimaryButton>Orçamento do rodízio</PrimaryButton>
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
              <Eyebrow><span className="hero-kicker">PIZZA SOCIAL • SERVIÇO COMPLETO</span></Eyebrow>
              <h1>
                <span className="hero-line"><span>Rodízio de pizza</span></span>
                <span className="hero-line"><span>no seu <em>evento.</em></span></span>
              </h1>
              <p className="hero-promise">A gente cuida de tudo. <strong>Você só aproveita.</strong></p>
              <p className="hero-copy">Três horas de rodízio com pizzas doces e salgadas saindo quentinhas na hora. Levamos forno, pizzaiolo, equipe e toda a estrutura para você aproveitar seus convidados.</p>
              <div className="hero-actions">
                <PrimaryButton>Quero o rodízio no meu evento</PrimaryButton>
                <a className="secondary-button" href="#servicos"><span><Play /></span>Como funciona</a>
              </div>
              <div className="hero-facts">
                <div><strong>3H</strong><span>de rodízio</span></div>
                <div><Flame /><span>forno no local</span></div>
                <div><ChefHat /><span>equipe completa</span></div>
                <div><UtensilsCrossed /><span>tudo incluído</span></div>
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#sobre">SCROLL<ArrowDown /></a>
        </section>

        <div className="social-ticker" aria-hidden="true">
          <div>
            <span>RODÍZIO ARTESANAL</span><Flame /><span>FORNO NO LOCAL</span><Star /><span>LONGA FERMENTAÇÃO</span><Flame /><span>ZERO PREOCUPAÇÃO</span><Star />
            <span>RODÍZIO ARTESANAL</span><Flame /><span>FORNO NO LOCAL</span><Star /><span>LONGA FERMENTAÇÃO</span><Flame /><span>ZERO PREOCUPAÇÃO</span><Star />
          </div>
        </div>

        <section className="about section-pad" id="sobre">
          <div className="ember ember-one" />
          <div className="shell about-grid">
            <div className="about-content">
              <Eyebrow>QUEM SOMOS</Eyebrow>
              <h2 data-reveal>A pizza nasceu<br />para <em>socializar.</em></h2>
              <p data-reveal>A Pizza Social nasceu de uma certeza simples: pizza foi feita para compartilhar, unir e gerar conversas ao redor da mesa. Levamos esse alimento afetivo ao seu evento com massa de longa fermentação, ingredientes de alta qualidade e preparo na hora.</p>
              <div className="features" data-stagger>
                <div><Wheat /><span>Longa<br />fermentação</span></div>
                <div><Sparkles /><span>Ingredientes<br />premium</span></div>
                <div><Flame /><span>Assadas<br />na hora</span></div>
              </div>
              <div data-reveal><PrimaryButton href="#servicos" light>Entender o rodízio</PrimaryButton></div>
            </div>
            <div className="about-visual">
              <div className="about-outline" />
              <div className="about-visual-inner"><div className="about-image" /></div>
              <div className="about-note"><span>Duração</span><strong>3h</strong><small>de serviço contínuo</small></div>
              <Leaf className="decor-leaf decor-leaf-one" />
              <Leaf className="decor-leaf decor-leaf-two" />
            </div>
          </div>
          <div className="shell stats" data-stagger>
            <div><strong>3<sup>h</sup></strong><span>de serviço contínuo</span></div>
            <div><strong>10</strong><span>sabores salgados</span></div>
            <div><strong>5</strong><span>sabores doces</span></div>
            <div><strong>100<sup>%</sup></strong><span>preparado no local</span></div>
          </div>
        </section>

        <section className="services section-pad" id="servicos">
          <div className="shell">
            <div className="section-heading centered">
              <Eyebrow>NOSSOS SERVIÇOS</Eyebrow>
              <h2 data-reveal>Seu evento servido<br />do começo <em>ao fim.</em></h2>
              <p data-reveal>Levamos a estrutura, preparamos as pizzas no local e cuidamos do serviço para você aproveitar seus convidados.</p>
            </div>
            <Carousel opts={{ align: 'start' }} className="content-carousel service-carousel">
              <CarouselContent className="service-grid" data-stagger>
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <CarouselItem className="service-slide" key={service.title}>
                      <article className="service-card">
                        <div className="service-image" style={{ backgroundImage: `url(${service.image})`, backgroundPosition: service.position }}><span>0{index + 1}</span></div>
                        <div className="service-info"><Icon /><h3>{service.title}</h3><p>{service.description}</p><a href="#contato" aria-label={`Solicitar orçamento para ${service.title}`}><ArrowUpRight /></a></div>
                      </article>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <MobileCarouselControls />
            </Carousel>
            <div className="center-action" data-reveal><PrimaryButton>Consultar minha data</PrimaryButton></div>
          </div>
        </section>

        <section className="experience-section">
          <div className="experience-media" />
          <div className="experience-shade" />
          <div className="experience-copy shell">
            <Flame />
            <h2 className="experience-words">
              <span>Pizza saindo quentinha.</span>
              <span>Conversa acontecendo.</span>
              <span><em>Zero preocupação.</em></span>
            </h2>
            <p>O forno vira o coração do evento e o rodízio mantém todo mundo reunido, servido e à vontade.</p>
          </div>
        </section>

        <section className="menu-section section-pad" id="cardapio">
          <div className="shell menu-layout">
            <aside className="menu-intro">
              <Eyebrow>CARDÁPIO DO RODÍZIO</Eyebrow>
              <h2 data-reveal>Clássicos, especiais<br />e um final <em>doce.</em></h2>
              <p data-reveal>Dez sabores salgados e cinco doces para agradar a família inteira. As pizzas circulam quentinhas durante as três horas de evento.</p>
              <div className="menu-photo" data-reveal><span><Wheat />Massa de longa fermentação</span></div>
            </aside>
            <div className="menu-items">
              <div className="pizza-list desktop-pizza-list" data-stagger>
                {pizzas.map((pizza, index) => (
                  <article key={pizza.name}>
                    <div className="pizza-number">{String(index + 1).padStart(2, '0')}</div>
                    <div><div className="pizza-title"><h3>{pizza.name}</h3><span>{pizza.tag}</span></div><p>{pizza.ingredients}</p></div>
                    <Flame />
                  </article>
                ))}
              </div>
              <Carousel opts={{ align: 'start' }} className="content-carousel pizza-carousel">
                <CarouselContent className="pizza-carousel-track">
                  {pizzas.map((pizza, index) => (
                    <CarouselItem className="pizza-slide" key={pizza.name}>
                      <article className="pizza-card-mobile">
                        <div className="pizza-number">{String(index + 1).padStart(2, '0')}</div>
                        <div className="pizza-title"><h3>{pizza.name}</h3><span>{pizza.tag}</span></div>
                        <p>{pizza.ingredients}</p>
                        <Flame />
                      </article>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <MobileCarouselControls />
              </Carousel>
              <div className="menu-footnote"><CircleCheck /><p>O sabor especial pode variar conforme a seleção comercial enviada para o evento.</p><a href="#contato">Consultar cardápio <ArrowUpRight /></a></div>
            </div>
          </div>
        </section>

        <section className="journey section-pad">
          <div className="shell">
            <div className="section-heading centered">
              <Eyebrow>COMO FUNCIONA</Eyebrow>
              <h2 data-reveal>Um formato simples<br />de <em>contratar.</em></h2>
            </div>
            <Carousel opts={{ align: 'start' }} className="content-carousel journey-carousel">
              <CarouselContent className="journey-grid" data-stagger>
                <CarouselItem className="journey-slide"><article><span>01</span><MessageCircle /><h3>Informe a sua data</h3><p>Conte o local e a quantidade estimada de convidados.</p></article></CarouselItem>
                <CarouselItem className="journey-slide"><article><span>02</span><Flame /><h3>Montagem própria</h3><p>Chegamos com antecedência e montamos a estrutura completa de fornos.</p></article></CarouselItem>
                <CarouselItem className="journey-slide"><article><span>03</span><ChefHat /><h3>Rodízio à vontade</h3><p>Três horas de serviço com pizzas doces e salgadas saindo na hora.</p></article></CarouselItem>
                <CarouselItem className="journey-slide"><article><span>04</span><Star /><h3>Você só aproveita</h3><p>Nossa equipe cuida do serviço do começo ao fim.</p></article></CarouselItem>
              </CarouselContent>
              <MobileCarouselControls />
            </Carousel>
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
              <a className="gallery-social" href="https://wa.me/5511960979167" target="_blank" rel="noreferrer"><MessageCircle /><span>Quer viver essa experiência?</span><strong>Fale com a Pizza Social</strong><ArrowUpRight /></a>
            </div>
          </div>
        </section>

        <section className="testimonials section-pad" id="depoimentos">
          <div className="shell">
            <div className="testimonial-heading">
              <div><Eyebrow>A EXPERIÊNCIA</Eyebrow><h2 data-reveal>Boa companhia.<br /><em>Zero preocupação.</em></h2></div>
              <div className="testimonial-controls"><button onClick={() => slideTestimonials(-1)} aria-label="Card anterior"><ArrowLeft /></button><button onClick={() => slideTestimonials(1)} aria-label="Próximo card"><ArrowRight /></button></div>
            </div>
            <div className="testimonial-track" ref={testimonialTrack}>
              {testimonials.map((testimonial) => (
                <article key={testimonial.name}>
                  <Quote />
                  <div className="stars"><Sparkles /></div>
                  <blockquote>{testimonial.quote}</blockquote>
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
              <h2 data-reveal>Consulte a sua data.<br />O resto é <em>com a gente.</em></h2>
              <p data-reveal>Conte um pouco sobre a sua celebração. Sua solicitação será organizada e aberta diretamente no WhatsApp da Pizza Social.</p>
              <div className="contact-direct" data-stagger>
                <a href="https://wa.me/5511960979167" target="_blank" rel="noreferrer"><MessageCircle /><span><small>WhatsApp Pizza Social</small><strong>(11) 96097-9167</strong></span><ArrowUpRight /></a>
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
              <button type="submit">Enviar pelo WhatsApp <ArrowUpRight /></button>
              <p className={`form-success ${sent ? 'show' : ''}`}><Check /> Sua solicitação foi preparada no WhatsApp.</p>
              <small className="privacy-note">Ao enviar, o WhatsApp será aberto com os dados preenchidos.</small>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell footer-top">
          <div><Brand /><p>Rodízio artesanal no seu evento.<br />Boa companhia. Zero preocupação.</p></div>
          <div><small>NAVEGUE</small>{navItems.slice(1, 6).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
          <div><small>FALE COM A GENTE</small><a href="tel:+5511960979167"><Phone /> (11) 96097-9167</a><a href="https://wa.me/5511960979167" target="_blank" rel="noreferrer"><MessageCircle /> Solicitar orçamento</a><span className="footer-region"><MapPin /> São Paulo e região</span></div>
          <div className="footer-badge"><Flame /><span><strong>3 HORAS</strong><small>DE RODÍZIO NO SEU EVENTO</small></span></div>
        </div>
        <div className="shell footer-bottom"><span>© 2026 Pizza Social</span><span>Pizza. Boa companhia. Zero preocupação.</span><a href="#inicio">Voltar ao topo <ArrowUpRight /></a></div>
      </footer>

      <a className="whatsapp-float" href="https://wa.me/5511960979167" target="_blank" rel="noreferrer" aria-label="Falar pelo WhatsApp"><MessageCircle /><span>Consultar minha data</span></a>
    </div>
  );
}
