import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
    Award,
    Calendar,
    Car,
    Cone,
    Gauge,
    GraduationCap,
    HeartHandshake,
    Instagram,
    Menu,
    MessageCircle,
    MountainSnow,
    Quote,
    Settings2,
    Shield,
    Sparkles,
    Star,
    Target,
    Trophy,
    Users,
    X,
} from "lucide-react";

import heroRoad from "@/assets/hero-road.jpg";
import instructor1 from "@/assets/instructor-1.jpg";
import instructor2 from "@/assets/instructor-2.jpg";
import instructor3 from "@/assets/instructor-3.jpg";
import carByd from "@/assets/car-byd.jpg";
import carTcross from "@/assets/car-tcross.jpg";
import carSandero from "@/assets/car-sandero.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

export const Route = createFileRoute("/")({
    head: () => ({
        meta: [
            { title: "Mestres CNH do Brasil — Aulas de Direção" },
            {
                name: "description",
                content:
                    "Instrutores experientes, frota moderna e atendimento personalizado. Agende sua aula e dirija com confiança.",
            },
            { property: "og:title", content: "Mestres CNH do Brasil" },
            {
                property: "og:description",
                content: "Três instrutores experientes. Um único objetivo: sua aprovação.",
            },
            { property: "og:image", content: heroRoad },
        ],
    }),
    component: Index,
});

const WHATSAPP_URL =
    "https://wa.me/5531975950089?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20aula%20com%20os%20Mestres%20CNH%20do%20Brasil.";
const INSTAGRAM_URL = "https://instagram.com/mestrescnhdobrasil";

const NAV = [
    { href: "#inicio", label: "Início" },
    { href: "#quem-somos", label: "Quem Somos" },
    { href: "#instrutores", label: "Instrutores" },
    { href: "#frota", label: "Nossa Frota" },
    { href: "#servicos", label: "Serviços" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#contato", label: "Contato" },
];

function useReveal() {
    useEffect(() => {
        const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("animate-fade-up");
                        io.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.12 },
        );
        els.forEach((el) => {
            el.style.opacity = "0";
            io.observe(el);
        });
        return () => io.disconnect();
    }, []);
}

function Index() {
    useReveal();
    return (
        <div id="inicio" className="min-h-screen bg-background text-foreground">
            <Header />
            <Hero />
            <QuemSomos />
            <Instrutores />
            <Frota />
            <Servicos />
            <Diferenciais />
            <Depoimentos />
            <Galeria />
            <CtaFinal />
            <Footer />
            <FloatingWhats />
        </div>
    );
}

function Logo({ size = "default" }: { size?: "default" | "small" }) {
    const big = size === "default";
    return (
        <a href="#inicio" className="flex items-center gap-3 group">
            <div
                className={`grid place-items-center rounded-lg bg-gradient-gold shadow-gold ${big ? "h-11 w-11" : "h-9 w-9"
                    } transition-transform group-hover:scale-105`}
            >
                <span className="font-display text-primary-foreground text-2xl leading-none">M</span>
            </div>
            <div className="leading-tight">
                <div className="font-display tracking-wide text-foreground text-lg sm:text-xl">
                    MESTRES <span className="text-gradient-gold">CNH</span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground -mt-0.5">
                    do Brasil
                </div>
            </div>
        </a>
    );
}

function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
                    ? "backdrop-blur-md bg-background/80 border-b border-border"
                    : "bg-transparent"
                }`}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 h-16 lg:h-20">
                    <Logo />
                    <div className="flex items-center gap-2">
                        <nav className="hidden lg:flex items-center gap-1 mr-2">
                            {NAV.map((n) => (
                                <a
                                    key={n.href}
                                    href={n.href}
                                    className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:left-3 after:right-3 after:bottom-1 after:h-px after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
                                >
                                    {n.label}
                                </a>
                            ))}
                        </nav>
                        <a
                            href="#instrutores"
                            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-gold text-primary-foreground font-semibold px-5 py-2.5 text-sm shadow-gold hover:scale-[1.03] transition-transform"
                        >
                            <Calendar className="h-4 w-4" />
                            Agendar Aula
                        </a>
                        <button
                            type="button"
                            aria-label="Abrir menu"
                            onClick={() => setOpen((v) => !v)}
                            className="lg:hidden grid place-items-center h-10 w-10 rounded-md border border-border text-foreground"
                        >
                            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
                {open && (
                    <nav className="lg:hidden pb-4 grid gap-1 animate-fade-in">
                        {NAV.map((n) => (
                            <a
                                key={n.href}
                                href={n.href}
                                onClick={() => setOpen(false)}
                                className="px-3 py-3 rounded-md text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
                            >
                                {n.label}
                            </a>
                        ))}
                        <a
                            href="#instrutores"
                            onClick={() => setOpen(false)}
                            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold text-primary-foreground font-semibold px-5 py-3 text-sm"
                        >
                            <Calendar className="h-4 w-4" /> Agendar Aula
                        </a>
                    </nav>
                )}
            </div>
        </header>
    );
}

function Hero() {
    return (
        <section className="relative min-h-[100svh] flex items-center overflow-hidden">
            <img
                src={heroRoad}
                alt="Estrada moderna ao entardecer"
                width={1920}
                height={1280}
                className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 hero-overlay" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,10,0.6)_70%)]" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-24 w-full">
                <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary animate-fade-in">
                        <Sparkles className="h-3.5 w-3.5" /> Excelência em formação de condutores
                    </div>
                    <h1 className="mt-6 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-foreground animate-fade-up">
                        MESTRES <span className="text-gradient-gold">CNH</span>
                        <br />
                        DO BRASIL
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg sm:text-xl text-muted-foreground animate-fade-up">
                        Três instrutores experientes.{" "}
                        <span className="text-foreground font-semibold">
                            Um único objetivo: sua aprovação.
                        </span>
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3 animate-fade-up">
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-primary-foreground font-bold px-7 py-3.5 shadow-gold hover:scale-[1.03] transition-transform"
                        >
                            <Calendar className="h-5 w-5" /> Agendar Aula
                        </a>
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur text-foreground font-semibold px-7 py-3.5 hover:bg-card transition-colors"
                        >
                            <MessageCircle className="h-5 w-5 text-[color:var(--whats)]" /> Falar no WhatsApp
                        </a>
                    </div>

                    <div className="mt-12 grid grid-cols-3 gap-4 max-w-xl animate-fade-up">
                        {[
                            { icon: Award, label: "Experiência" },
                            { icon: Shield, label: "Segurança" },
                            { icon: Trophy, label: "Aprovação" },
                        ].map((b) => (
                            <div
                                key={b.label}
                                className="rounded-2xl border border-border bg-card/50 backdrop-blur p-4 text-center"
                            >
                                <b.icon className="mx-auto h-6 w-6 text-primary" />
                                <div className="mt-2 text-xs sm:text-sm font-semibold tracking-wide">
                                    ✔ {b.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-background" />
        </section>
    );
}

function SectionHeader({
    eyebrow,
    title,
    highlight,
    subtitle,
}: {
    eyebrow?: string;
    title: string;
    highlight?: string;
    subtitle?: string;
}) {
    return (
        <div className="max-w-3xl" data-reveal>
            {eyebrow && (
                <div className="text-xs uppercase tracking-[0.3em] text-primary font-bold">
                    {eyebrow}
                </div>
            )}
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
                {title} {highlight && <span className="text-gradient-gold">{highlight}</span>}
            </h2>
            {subtitle && (
                <p className="mt-4 text-base sm:text-lg text-muted-foreground">{subtitle}</p>
            )}
        </div>
    );
}

function QuemSomos() {
    const cards = [
        { icon: Award, title: "Experiência", text: "Mais de 20 anos formando condutores seguros." },
        { icon: Shield, title: "Segurança", text: "Veículos revisados e técnica de direção defensiva." },
        { icon: HeartHandshake, title: "Atendimento Personalizado", text: "Aulas no seu ritmo, com paciência e clareza." },
        { icon: Target, title: "Foco na Aprovação", text: "Treinamento direcionado ao exame prático." },
    ];
    return (
        <section id="quem-somos" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    eyebrow="Quem somos"
                    title="Formamos motoristas"
                    highlight="confiantes."
                    subtitle="Somos uma equipe de instrutores de trânsito especializados em formação de condutores seguros, conscientes e preparados para enfrentar o trânsito real com confiança."
                />
                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {cards.map((c, i) => (
                        <div
                            key={c.title}
                            data-reveal
                            style={{ animationDelay: `${i * 80}ms` }}
                            className="group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="grid place-items-center h-12 w-12 rounded-xl bg-primary/10 text-primary border border-primary/20">
                                <c.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mt-5 font-display text-2xl">{c.title}</h3>
                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Instrutores() {
    const list = [
        {
            img: instructor1,
            name: "Washington (Xitão)",
            desc: "Instrutor de Trânsito desde 2002. Especialista em formação prática e preparação para o exame.",
        },
        {
            img: instructor2,
            name: "Instrutor Parceiro",
            desc: "Em breve. Espaço reservado para apresentação do nosso parceiro de equipe.",
        },
        {
            img: instructor3,
            name: "Instrutor Parceiro",
            desc: "Em breve. Espaço reservado para apresentação do nosso parceiro de equipe.",
        },
    ];
    return (
        <section id="instrutores" className="py-24 sm:py-32 bg-secondary/30 border-y border-border">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    eyebrow="A equipe"
                    title="Conheça os"
                    highlight="Mestres."
                    subtitle="Profissionais com anos de estrada e a didática certa para cada aluno."
                />
                <div className="mt-14 grid gap-6 md:grid-cols-3">
                    {list.map((p, i) => (
                        <article
                            key={p.name + i}
                            data-reveal
                            style={{ animationDelay: `${i * 100}ms` }}
                            className="group relative overflow-hidden rounded-3xl border border-border bg-card hover:border-primary/50 transition-all duration-500"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden">
                                <img
                                    src={p.img}
                                    alt={p.name}
                                    loading="lazy"
                                    width={800}
                                    height={1024}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">
                                    <GraduationCap className="h-3 w-3" /> Instrutor
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="font-display text-2xl">{p.name}</h3>
                                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                                <a
                                    href={WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-gold text-primary-foreground font-semibold px-5 py-2.5 text-sm hover:scale-[1.03] transition-transform shadow-gold"
                                >
                                    <Calendar className="h-4 w-4" /> Agendar
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Frota() {
    const cars = [
        {
            img: carByd,
            name: "BYD Dolphin Mini",
            tag: "Automático",
            features: ["Veículo Automático", "Tecnologia moderna", "Conforto premium"],
        },
        {
            img: carTcross,
            name: "Volkswagen T-Cross",
            tag: "SUV",
            features: ["SUV espaçoso", "Excelente visibilidade", "Condução segura"],
        },
        {
            img: carSandero,
            name: "Renault Sandero",
            tag: "Manual",
            features: ["Veículo Manual", "Ideal para o exame", "Excelente dirigibilidade"],
        },
    ];
    return (
        <section id="frota" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    eyebrow="Nossa frota"
                    title="Veículos modernos para"
                    highlight="cada etapa."
                    subtitle="Automático, SUV e manual. Você aprende no carro certo para o seu objetivo."
                />
                <div className="mt-14 grid gap-6 md:grid-cols-3">
                    {cars.map((c, i) => (
                        <article
                            key={c.name}
                            data-reveal
                            style={{ animationDelay: `${i * 100}ms` }}
                            className="group rounded-3xl border border-border bg-card overflow-hidden hover:border-primary/50 hover:-translate-y-1 transition-all duration-500"
                        >
                            <div className="relative aspect-[4/3] bg-secondary overflow-hidden">
                                <img
                                    src={c.img}
                                    alt={c.name}
                                    loading="lazy"
                                    width={1024}
                                    height={768}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 rounded-full bg-background/80 backdrop-blur border border-border text-foreground text-[10px] font-bold px-3 py-1 uppercase tracking-wider">
                                    {c.tag}
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="font-display text-2xl">{c.name}</h3>
                                <ul className="mt-4 space-y-2">
                                    {c.features.map((f) => (
                                        <li
                                            key={f}
                                            className="flex items-center gap-2 text-sm text-muted-foreground"
                                        >
                                            <span className="grid place-items-center h-5 w-5 rounded-full bg-primary/10 text-primary text-xs">
                                                ✓
                                            </span>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Servicos() {
    const items = [
        { icon: Users, title: "Aula Particular" },
        { icon: Target, title: "Preparação para Exame" },
        { icon: Cone, title: "Treinamento de Baliza" },
        { icon: MountainSnow, title: "Direção em Rodovias" },
        { icon: Gauge, title: "Direção Urbana" },
        { icon: HeartHandshake, title: "Perda do Medo de Dirigir" },
        { icon: Settings2, title: "Carro Automático" },
        { icon: Car, title: "Carro Manual" },
    ];
    return (
        <section id="servicos" className="py-24 sm:py-32 bg-secondary/30 border-y border-border">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    eyebrow="O que oferecemos"
                    title="Nossos"
                    highlight="serviços."
                    subtitle="Treinamentos completos para você dirigir com segurança em qualquer cenário."
                />
                <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map((s, i) => (
                        <div
                            key={s.title}
                            data-reveal
                            style={{ animationDelay: `${i * 60}ms` }}
                            className="group rounded-2xl border border-border bg-card p-6 hover:border-primary/50 hover:bg-card/80 transition-all duration-300"
                        >
                            <div className="grid place-items-center h-12 w-12 rounded-xl bg-gradient-gold text-primary-foreground shadow-gold group-hover:scale-110 transition-transform">
                                <s.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mt-5 font-display text-xl leading-tight">{s.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Diferenciais() {
    const items = [
        "Instrutores experientes",
        "Atendimento individualizado",
        "Horários flexíveis",
        "Veículos modernos",
        "Aulas práticas reais",
        "Foco na aprovação e segurança",
    ];
    return (
        <section className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
                <div data-reveal>
                    <div className="text-xs uppercase tracking-[0.3em] text-primary font-bold">
                        Diferenciais
                    </div>
                    <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
                        Por que escolher os{" "}
                        <span className="text-gradient-gold">Mestres CNH</span> do Brasil?
                    </h2>
                    <p className="mt-4 text-muted-foreground text-lg">
                        Resultado que vem da combinação certa entre experiência, método e carinho pelo aluno.
                    </p>
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold text-primary-foreground font-bold px-7 py-3.5 shadow-gold hover:scale-[1.03] transition-transform"
                    >
                        <Calendar className="h-5 w-5" /> Quero Agendar
                    </a>
                </div>
                <ul data-reveal className="grid gap-3">
                    {items.map((t, i) => (
                        <li
                            key={t}
                            style={{ animationDelay: `${i * 60}ms` }}
                            className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:border-primary/50 hover:translate-x-1 transition-all"
                        >
                            <span className="grid place-items-center h-9 w-9 rounded-full bg-primary text-primary-foreground font-bold">
                                ✓
                            </span>
                            <span className="font-semibold text-foreground">{t}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function Depoimentos() {
    const reviews = [
        {
            text: "Passei de primeira! Equipe atenciosa e didática impecável.",
            name: "Júlia M.",
        },
        {
            text: "Excelente atendimento. O Xitão é muito paciente e explica tudo com calma.",
            name: "Rafael S.",
        },
        {
            text: "Perdi o medo de dirigir em poucas aulas. Recomendo demais!",
            name: "Camila P.",
        },
        {
            text: "Instrutores muito pacientes e veículos novinhos. Indico para todos.",
            name: "Bruno A.",
        },
    ];
    const trackRef = useRef<HTMLDivElement>(null);
    const scroll = (dir: number) => {
        const el = trackRef.current;
        if (!el) return;
        el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
    };
    return (
        <section
            id="depoimentos"
            className="py-24 sm:py-32 bg-secondary/30 border-y border-border"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between gap-4 flex-wrap">
                    <SectionHeader
                        eyebrow="Depoimentos"
                        title="O que nossos"
                        highlight="alunos dizem."
                    />
                    <div className="flex gap-2">
                        <button
                            onClick={() => scroll(-1)}
                            aria-label="Anterior"
                            className="h-11 w-11 grid place-items-center rounded-full border border-border bg-card hover:border-primary/50 hover:text-primary transition-colors"
                        >
                            ←
                        </button>
                        <button
                            onClick={() => scroll(1)}
                            aria-label="Próximo"
                            className="h-11 w-11 grid place-items-center rounded-full border border-border bg-card hover:border-primary/50 hover:text-primary transition-colors"
                        >
                            →
                        </button>
                    </div>
                </div>
                <div
                    ref={trackRef}
                    className="mt-12 flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {reviews.map((r, i) => (
                        <figure
                            key={i}
                            className="snap-start shrink-0 w-[85%] sm:w-[420px] rounded-3xl border border-border bg-card p-7 hover:border-primary/50 transition-colors"
                        >
                            <Quote className="h-8 w-8 text-primary" />
                            <div className="mt-3 flex gap-0.5">
                                {Array.from({ length: 5 }).map((_, j) => (
                                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                                ))}
                            </div>
                            <blockquote className="mt-4 text-lg leading-relaxed text-foreground">
                                “{r.text}”
                            </blockquote>
                            <figcaption className="mt-5 text-sm font-semibold text-muted-foreground">
                                — {r.name}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Galeria() {
    const items = [
        { img: gallery1, label: "Aprovação", alt: "Aluna aprovada com CNH em mãos" },
        { img: gallery2, label: "Aula prática", alt: "Aula de direção em andamento" },
        { img: gallery3, label: "Baliza", alt: "Treinamento de baliza" },
        { img: gallery4, label: "Bastidores", alt: "Aluno comemorando aprovação" },
    ];
    return (
        <section className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    eyebrow="Galeria"
                    title="Aprovações,"
                    highlight="aulas e bastidores."
                />
                <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map((it, i) => (
                        <figure
                            key={it.label}
                            data-reveal
                            style={{ animationDelay: `${i * 80}ms` }}
                            className="group relative aspect-square overflow-hidden rounded-2xl border border-border"
                        >
                            <img
                                src={it.img}
                                alt={it.alt}
                                loading="lazy"
                                width={800}
                                height={800}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
                            <figcaption className="absolute bottom-3 left-3 right-3 text-xs font-bold uppercase tracking-[0.2em] text-foreground">
                                {it.label}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

function CtaFinal() {
    return (
        <section id="contato" className="relative py-24 sm:py-32 overflow-hidden bg-background">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-[2rem] bg-gradient-gold p-8 sm:p-14 lg:p-20 shadow-gold">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.15),transparent_60%)]" />
                    <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-black/10 blur-3xl" />
                    <div className="relative grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center">
                        <div data-reveal>
                            <div className="text-xs uppercase tracking-[0.3em] font-bold text-primary-foreground/80">
                                Vamos começar
                            </div>
                            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground">
                                Pronto para dirigir com confiança?
                            </h2>
                            <p className="mt-4 text-primary-foreground/85 text-lg max-w-xl">
                                Agende sua aula hoje mesmo e evolua com quem entende de trânsito.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3">
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-3 rounded-full bg-background text-foreground font-bold px-7 py-4 hover:bg-foreground hover:text-background transition-colors"
                            >
                                <MessageCircle className="h-5 w-5 text-[color:var(--whats)]" /> Falar no WhatsApp
                            </a>
                            <a
                                href={INSTAGRAM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-primary-foreground/80 text-primary-foreground font-bold px-7 py-4 hover:bg-primary-foreground hover:text-primary transition-colors"
                            >
                                <Instagram className="h-5 w-5" /> @mestrescnhdobrasil
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="border-t border-border bg-background">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid gap-10 md:grid-cols-3">
                    <div>
                        <Logo />
                        <p className="mt-4 text-sm text-muted-foreground max-w-xs">
                            Formando condutores seguros, conscientes e aprovados em todo o Brasil.
                        </p>
                        <div className="mt-4 inline-flex items-center gap-2 text-xs">
                            <span className="h-2 w-2 rounded-full bg-[color:var(--brasil)]" />
                            <span className="text-muted-foreground uppercase tracking-widest">
                                Orgulhosamente Brasileiro
                            </span>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-display text-lg">Links Rápidos</h4>
                        <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                            {[
                                ["#inicio", "Início"],
                                ["#instrutores", "Instrutores"],
                                ["#frota", "Frota"],
                                ["#servicos", "Serviços"],
                                ["#contato", "Contato"],
                            ].map(([h, l]) => (
                                <li key={h}>
                                    <a
                                        href={h}
                                        className="text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        {l}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-display text-lg">Contato</h4>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li>
                                <a
                                    href={INSTAGRAM_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                                >
                                    <Instagram className="h-4 w-4" /> @mestrescnhdobrasil
                                </a>
                            </li>
                            <li>
                                <a
                                    href={WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                                >
                                    <MessageCircle className="h-4 w-4" /> WhatsApp
                                </a>
                            </li>
                            <li className="text-muted-foreground">www.mestrescnhdobrasil.com.br</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
                    <span>
                        © {new Date().getFullYear()} Mestres CNH do Brasil. Todos os direitos reservados.
                    </span>
                    <span>Feito com foco na sua aprovação.</span>
                </div>
            </div>
        </footer>
    );
}

function FloatingWhats() {
    return (
        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar no WhatsApp"
            className="fixed bottom-5 right-5 z-40 grid place-items-center h-14 w-14 rounded-full bg-[color:var(--whats)] text-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] hover:scale-110 transition-transform"
        >
            <MessageCircle className="h-7 w-7" />
            <span className="absolute inset-0 rounded-full animate-ping bg-[color:var(--whats)] opacity-30" />
        </a>
    );
}
