import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/site/ProjectCard";
import {
  Rocket,
  PenTool,
  FileText,
  Layout as LayoutIcon,
  Server,
  Database,
  ShieldCheck,
  BarChart3,
  Settings,
  Globe,
  CreditCard,
  Zap,
  MessageSquareQuote,
} from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/contact";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Index() {
  return (
    <div className="relative" id="inicio">
      <Decorations />
      <Hero />
      <Stats />
      <Servicios />
      <FullStack />
      <Trabajos />
      <Testimonios />
      <Proceso />
      <Precios />
      <FAQ />
      <SobreMi />
      <CTA />
      <MarqueeHerramientas />
    </div>
  );
}

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`container ${className}`}>{children}</div>;
}

function SectionHeading({ overline, title, subtitle }: { overline?: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto">
      {overline && (
        <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xs tracking-wider uppercase text-primary mb-2">
          {overline}
        </motion.p>
      )}
      <motion.h2 initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl md:text-4xl font-extrabold tracking-tight">
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-3 text-muted-foreground">
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Container className="pt-20 md:pt-28 pb-16 md:pb-28 grid md:grid-cols-12 gap-8 items-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="md:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground mb-4 bg-white/60 dark:bg-neutral-900/60 backdrop-blur">
            <span className="size-2 rounded-full bg-gradient-to-r from-primary to-cyan-400 animate-pulse" />
            Diseños, desarrollo web y dashboards en 24h
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Soy Rafael, <span className="bg-clip-text text-transparent bg-[linear-gradient(90deg,hsl(var(--primary)),#22d3ee,hsl(var(--primary)))] bg-[length:200%_100%] animate-gradient">desarrollador full‑stack y especialista en landing pages, diseños y contenido</span> con experiencia comprobada.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl">
            Construyo sitios y aplicaciones completos (frontend + backend), con panel de administración para que controles tu contenido, ventas y analítica. Entrego soluciones estéticas, rápidas y listas para producir en menos de 24 horas.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-cyan-500">
              <a href="#trabajos">Ver trabajos</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer noopener">Escríbeme por WhatsApp</a>
            </Button>
          </div>
          <ul className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Frontend moderno</li>
            <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Backend y APIs</li>
            <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Dashboards/Admin</li>
            <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>SEO y rendimiento</li>
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="md:col-span-5">
          <div className="relative">
            <div className="absolute -inset-6 -z-10 bg-gradient-to-br from-primary/20 to-cyan-400/20 blur-2xl rounded-full" />
            <div className="rounded-2xl border bg-card p-6 shadow-lg">
              <div className="grid grid-cols-2 gap-3">
                <Feature icon={<Rocket className="size-5" />} title="Entrega en 24h" subtitle="Rápido y profesional" />
                <Feature icon={<PenTool className="size-5" />} title="UI a medida" subtitle="Diseño y marca" />
                <Feature icon={<Server className="size-5" />} title="APIs seguras" subtitle="Backend escalable" />
                <Feature icon={<BarChart3 className="size-5" />} title="Dashboard Admin" subtitle="Control total" />
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function Feature({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <motion.div whileHover={{ y: -3 }} className="rounded-xl border p-4 bg-gradient-to-b from-background to-muted/40">
      <div className="flex items-start gap-3">
        <div className="size-9 grid place-items-center rounded-lg bg-gradient-to-tr from-primary to-cyan-400 text-white shadow-md">
          {icon}
        </div>
        <div>
          <p className="font-semibold leading-tight">{title}</p>
          <p className="text-xs text-muted-foreground leading-snug">{subtitle}</p>
        </div>
      </div>
    </motion.div>
  );
}

function Stat({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const steps = 30;
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      const next = Math.round((to * frame) / steps);
      setValue(next);
      if (frame >= steps) clearInterval(interval);
    }, duration / steps);
    return () => clearInterval(interval);
  }, [inView, to]);
  return (
    <div ref={ref} className="text-center">
      <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl font-extrabold tracking-tight">
        {value}+
      </motion.div>
      <p className="text-sm text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

function Stats() {
  return (
    <section className="py-10">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Stat to={120} label="Proyectos web" />
          <Stat to={40} label="Dashboards admin" />
          <Stat to={24} label="Horas de entrega" />
          <Stat to={95} label="Clientes felices" />
        </div>
      </Container>
    </section>
  );
}

function Servicios() {
  return (
    <section id="servicios" className="py-20">
      <Container>
        <SectionHeading
          overline="Servicios"
          title="Desarrollo web full‑stack orientado a resultados"
          subtitle="Frontend moderno, backend seguro y paneles de control para gestionar tu negocio."
        />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <ServiceCard icon={<LayoutIcon className="size-5" />} title="Frontend Moderno" description="Interfaces responsivas, accesibles y rápidas." />
          <ServiceCard icon={<Server className="size-5" />} title="Backend y APIs" description="APIs REST/GraphQL, autenticación y lógica de negocio." />
          <ServiceCard icon={<BarChart3 className="size-5" />} title="Dashboard/Admin" description="Paneles para gestionar contenido, ventas y métricas." />
          <ServiceCard icon={<Database className="size-5" />} title="Base de datos" description="Modelado, rendimiento y seguridad de datos." />
          <ServiceCard icon={<Globe className="size-5" />} title="SEO y Rendimiento" description="Core Web Vitals y buenas prácticas técnicas." />
          <ServiceCard icon={<Zap className="size-5" />} title="Integraciones" description="Pagos, email, analítica y automatizaciones." />
        </div>
      </Container>
    </section>
  );
}

function ServiceCard({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group relative rounded-xl border bg-card p-5 shadow-sm overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-transparent via-transparent to-cyan-400/10 opacity-0 group-hover:opacity-100 transition" />
      <div className="flex items-start gap-3">
        <div className="size-9 grid place-items-center rounded-lg bg-gradient-to-tr from-primary to-cyan-400 text-white shadow-md">{icon}</div>
        <div>
          <h3 className="font-semibold leading-tight">{title}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

function FullStack() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          overline="Soluciones"
          title="De la idea al deploy: todo en un mismo lugar"
          subtitle="Arquitectura, desarrollo, publicación y soporte para tu producto digital."
        />
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <FSCard icon={<ShieldCheck className="size-5" />} title="Autenticación y Roles" text="Acceso seguro para admin, editores y clientes." />
          <FSCard icon={<CreditCard className="size-5" />} title="Pagos y Suscripciones" text="Stripe/PayPal, facturación y control de planes." />
          <FSCard icon={<Settings className="size-5" />} title="CMS y Automatizaciones" text="Administra contenido y automatiza procesos clave." />
        </div>
      </Container>
    </section>
  );
}

function FSCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="rounded-2xl border bg-card p-6">
      <div className="size-10 grid place-items-center rounded-lg bg-gradient-to-tr from-primary to-cyan-400 text-white">{icon}</div>
      <p className="mt-3 font-semibold">{title}</p>
      <p className="text-sm text-muted-foreground mt-1">{text}</p>
    </motion.div>
  );
}

function Trabajos() {
  return (
    <section id="trabajos" className="py-20">
      <Container>
        <SectionHeading
          overline="Portafolio"
          title="Algunos proyectos y muestras"
          subtitle="Sitios que convierten, backends seguros y paneles de administración claros."
        />
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <ProjectCard
            title="GastroLink — Landing rápida y efectiva"
            description="https://paginawebgastrolink.netlify.app"
            href="https://paginawebgastrolink.netlify.app/"
          />
          <ProjectCard
            title="Maltero — Branding y web minimalista"
            description="https://maltero.eu"
            href="https://maltero.eu/"
          />
        </div>
      </Container>
    </section>
  );
}

function Testimonios() {
  const items = [
    { name: "Camila", role: "Fundadora", quote: "La web y el panel admin quedaron listos en 48h. Ahora gestiono contenido y pedidos sin ayuda." },
    { name: "Jorge", role: "Emprendedor", quote: "Conectó pagos y un dashboard de métricas. Cierro ventas más rápido y veo resultados diarios." },
    { name: "María", role: "Marketing", quote: "Excelente experiencia: performance, SEO técnico y un backoffice muy fácil de usar." },
  ];
  return (
    <section className="py-20">
      <Container>
        <SectionHeading overline="Testimonios" title="Resultados que hablan por sí solos" />
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.blockquote key={t.name} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="rounded-2xl border bg-card p-6">
              <MessageSquareQuote className="size-5 text-primary" />
              <p className="mt-3 text-base">“{t.quote}”</p>
              <footer className="mt-4 text-sm text-muted-foreground">{t.name} — {t.role}</footer>
            </motion.blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Proceso() {
  const steps = [
    { title: "Brief y objetivos", desc: "Definimos alcance: landing, frontend, backend y admin." },
    { title: "Arquitectura y propuesta", desc: "Stack, modelo de datos y diseño UI/UX inicial." },
    { title: "Construcción y entrega", desc: "Deploy + credenciales del panel, listo para producir." },
  ];
  return (
    <section className="py-20">
      <Container>
        <SectionHeading overline="Proceso" title="Rápido, claro y sin complicaciones" />
        <ol className="mt-10 grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.li key={s.title} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="rounded-xl border bg-card p-6">
              <div className="size-8 grid place-items-center rounded-md bg-gradient-to-tr from-primary to-cyan-400 text-white font-bold mb-3">{i + 1}</div>
              <p className="font-semibold">{s.title}</p>
              <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Precios() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading overline="Precios" title="Planes claros para avanzar hoy" subtitle="Entrega rápida, código mantenible y soporte post-lanzamiento." />
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <PriceCard title="Landing Express" price="$199" features={["Diseño 1-3 secciones", "Copy optimizado", "SEO base y analytics", "Entrega < 24h"]} />
          <PriceCard title="Web Full‑Stack" price="$699" featured features={["Frontend + Backend", "Autenticación y roles", "Base de datos y APIs", "Deploy y monitoreo"]} />
          <PriceCard title="Dashboard Admin" price="$499" features={["Panel de control", "Gestión de contenido/ventas", "Permisos por rol", "Integraciones (Stripe/Email)"]} />
        </div>
        <div className="mt-6 text-center">
          <Button asChild size="lg" className="bg-gradient-to-r from-green-500 to-emerald-500">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer noopener">Quiero cotizar por WhatsApp</a>
          </Button>
        </div>
      </Container>
    </section>
  );
}

function PriceCard({ title, price, features, featured }: { title: string; price: string; features: string[]; featured?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className={`relative rounded-2xl border p-6 ${featured ? "bg-gradient-to-b from-primary/10 to-transparent border-primary/30 shadow-lg" : "bg-card"}`}>
      {featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs rounded-full border bg-background px-3 py-1">Recomendado</span>}
      <h3 className="font-semibold text-lg">{title}</h3>
      <div className="mt-2 text-3xl font-extrabold">{price}</div>
      <ul className="mt-4 space-y-2 text-sm">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2"><ShieldCheck className="size-4 text-primary" />{f}</li>
        ))}
      </ul>
    </motion.div>
  );
}

function FAQ() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading overline="FAQ" title="Preguntas frecuentes" />
        <div className="mt-8 rounded-2xl border bg-card p-4 md:p-6">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="q1">
              <AccordionTrigger>¿Cómo es el proceso de trabajo?</AccordionTrigger>
              <AccordionContent>Comenzamos con un brief por WhatsApp. Definimos objetivos, stack y alcance. En horas recibes propuestas y un plan claro.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger>¿Incluye panel de administración?</AccordionTrigger>
              <AccordionContent>Sí. Entrego un dashboard para gestionar contenido, ventas, usuarios y métricas según tus roles.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger>¿Cómo proteges mi información?</AccordionTrigger>
              <AccordionContent>Autenticación segura, validaciones y buenas prácticas de seguridad en backend y base de datos.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4">
              <AccordionTrigger>¿Publicas el proyecto?</AccordionTrigger>
              <AccordionContent>Sí, hago el deploy y te entrego accesos, dominios y monitoreo básico.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q5">
              <AccordionTrigger>¿Puedo escalar o agregar funciones?</AccordionTrigger>
              <AccordionContent>Claro. Diseño con arquitectura modular para crecer sin fricciones.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Container>
    </section>
  );
}

function SobreMi() {
  return (
    <section id="sobre-mi" className="py-20">
      <Container>
        <SectionHeading title="Sobre mí" />
        <div className="mt-8 grid md:grid-cols-12 gap-8 items-center">
          <motion.div initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="md:col-span-7">
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <p>
                Ayudo a negocios a crecer con productos digitales completos: frontend moderno, backend seguro y paneles de administración claros. Mi objetivo es que tengas una solución lista para usar y medir resultados desde el primer día.
              </p>
              <p>
                Trabajo con enfoque en claridad, velocidad y estética. Te acompaño desde la idea hasta el deploy, con código mantenible y soporte real.
              </p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="md:col-span-5">
            <div className="relative">
              <div className="absolute -inset-8 -z-10 bg-gradient-to-br from-primary/15 to-cyan-400/15 blur-2xl rounded-full" />
              <div className="rounded-2xl border bg-card p-6">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Código limpio y escalable</li>
                  <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Proceso simple y cercano</li>
                  <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Resultados rápidos y medibles</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function CTA() {
  return (
    <section id="contacto" className="py-24">
      <Container>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative overflow-hidden rounded-2xl border bg-gradient-to-tr from-primary to-cyan-500 text-white p-10">
          <div className="absolute -inset-24 -z-10 opacity-30 bg-[radial-gradient(ellipse_at_center,white,transparent_60%)]" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">Construyamos tu web y panel admin</h3>
              <p className="mt-2 text-white/90 max-w-2xl">Desde la landing hasta un sistema completo con backend y dashboard. Listo para publicar y crecer.</p>
            </div>
            <Button asChild size="lg" variant="secondary" className="text-primary">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer noopener">¿Listo para empezar? Escríbeme 🚀</a>
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function MarqueeHerramientas() {
  const items = ["React", "TypeScript", "APIs", "Auth", "Dashboards", "Postgres", "Stripe", "SEO", "Deploy", "Monitoring"];
  return (
    <section className="py-10">
      <div className="overflow-hidden border-y">
        <div className="flex gap-8 whitespace-nowrap animate-marquee text-sm py-3">
          {items.concat(items).map((i, idx) => (
            <span key={idx} className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-secondary text-secondary-foreground border">
              <Zap className="size-3 text-primary" /> {i}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Decorations() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] size-[40vmax] rounded-full bg-primary/15 blur-3xl animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] size-[35vmax] rounded-full bg-cyan-400/15 blur-3xl animate-float-delayed" />
      </div>
    </>
  );
}
