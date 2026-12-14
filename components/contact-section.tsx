"use client";

import { Suspense, useRef, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";
import { ContactSocials } from "./contact-socials";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useIsMobile } from "@/hooks/use-mobile";
import { readDiagnosisContext, objectives, sectors, diagnosisObjectives as leadObjectives, diagnosisSectors as leadSectors, type DiagnosisContext } from "@/lib/commercial";
import { readAttribution, type Attribution } from "@/lib/landing-context";
import { trackAnalytics } from "@/lib/analytics/client";
import { contactDraft } from "@/lib/contact";
import { site } from "@/lib/studio";

const contactInfo = [
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Email",
    value: "info@scwebstudio.tech",
    link: "mailto:info@scwebstudio.tech",
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Teléfono",
    value: site.phone,
    link: `tel:${site.telephone}`,
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Ubicación",
    value: "Palma de Mallorca, Islas Baleares, España",
    link: null,
  },
];

function DiagnosisSelection({ onChange, onAttribution }: {
  onChange: (context: DiagnosisContext) => void;
  onAttribution: (attribution: Attribution) => void;
}) {
  const params = useSearchParams();
  useEffect(() => {
    onChange(readDiagnosisContext(params));
    onAttribution(readAttribution(params));
  }, [params, onChange, onAttribution]);
  return null;
}

type ContactContext = { objective?: keyof typeof leadObjectives; sector?: keyof typeof leadSectors };

export default function ContactSection({ privacyUrl }: { privacyUrl?: string }) {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [status, setStatus] = useState("");
  const [context, setContext] = useState<ContactContext>({});
  const [sending, setSending] = useState(false);
  const [received, setReceived] = useState(false);
  const requestId = useRef<string | null>(null);
  const [attribution, setAttribution] = useState<Attribution>({});
  const clearFeedback = () => {
    if (sending) return;
    requestId.current = null;
    setStatus("");
    setReceived(false);
  };
  const ref = useRef<HTMLElement>(null);
  const isMobile = useIsMobile() || reduced;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Call useTransform unconditionally
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.95], [1, 0.7]);
  const scrollY = useTransform(scrollYProgress, [0, 0.95], [0, 100]);
  const scrollScale = useTransform(scrollYProgress, [0, 0.95], [1, 0.98]);

  // Conditionally use the values based on isMobile
  const opacity = isMobile ? 1 : scrollOpacity;
  const y = isMobile ? 0 : scrollY;
  const scale = isMobile ? 1 : scrollScale;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending || received) return;
    if (privacyUrl) {
      const form = new FormData(e.currentTarget);
      setSending(true);
      setStatus("Enviando solicitud…");
      const submission = requestId.current ??= crypto.randomUUID();
      try {
        const response = await fetch("/api/diagnostico", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            company: form.get("company"),
            phone: form.get("phone"),
            website: form.get("website"),
            sector: context.sector ?? "",
            objective: context.objective ?? "",
            trap: form.get("fax"),
            consent: form.get("consent") === "on",
            submission,
            attribution,
          }),
        });
        const result = await response.json() as { message?: string };
        if (response.status === 201) {
          setReceived(true);
          trackAnalytics({ name: "generate_lead", submission, context: attribution });
        }
        setStatus(result.message || "No hemos podido guardar tu solicitud. Puedes escribirnos por correo.");
      } catch {
        setStatus("No hemos podido confirmar el envío. Inténtalo de nuevo o escríbenos por correo.");
      } finally { setSending(false); }
      return;
    }
    const mailtoLink = contactDraft({
      ...formData,
      objective: context.objective ? leadObjectives[context.objective] : undefined,
      sector: context.sector ? leadSectors[context.sector] : undefined,
      attribution,
    }, "Solicitud de diagnóstico digital");
    setStatus(
      "Hemos solicitado abrir tu aplicación de correo. Revisa el borrador y envíalo desde allí. Si no se abre, escribe a info@scwebstudio.tech.",
    );
    trackAnalytics({ name: "email_click", location: "borrador" });
    window.location.href = mailtoLink;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setStatus("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <motion.section
      id="contacto"
      aria-labelledby="contact-title"
      ref={ref}
      style={{ opacity, y, scale }}
      className="studio-section contact-section relative"
    >
      <Suspense fallback={null}>
        <DiagnosisSelection onChange={setContext} onAttribution={setAttribution} />
      </Suspense>
      <div className="studio-container">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="creative-kicker">07 / Contacto</p>
          <h2 id="contact-title" className="section-title creative-contact-title">Hagamos algo<br />diferente.</h2>
          <p className="section-lead">Cuéntanos tu idea. Empezamos con un diagnóstico digital gratuito.</p>
          <div className="commercial-actions">
            <a className="studio-cta" href="#diagnostico">
              Solicitar mi diagnóstico gratuito <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" data-analytics-contact="diagnostico" href={`mailto:${site.email}?subject=Diagn%C3%B3stico%20digital`}>
              Escribir por correo <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="contact-direct">
            <h3>Escríbenos por WhatsApp o Instagram</h3>
            <ContactSocials location="diagnostico" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Información de contacto */}
          <motion.div
            variants={containerVariants}
            initial={false}
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-light mb-6 text-black dark:text-white">
                Información de contacto
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <div key={info.title} className="creative-contact-line">
                    {info.link ? (
                      <a
                        data-analytics-contact="diagnostico" href={info.link}
                        className="flex items-start gap-4 group"
                      >
                        <div className="text-black dark:text-white mt-1 group-hover:scale-110 transition-transform">
                          {info.icon}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-neutral-700 dark:text-neutral-400 mb-1">
                            {info.title}
                          </p>
                          <p className="text-black dark:text-white font-light group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                            {info.value}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-start gap-4">
                        <div className="text-black dark:text-white mt-1">
                          {info.icon}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-neutral-700 dark:text-neutral-400 mb-1">
                            {info.title}
                          </p>
                          <p className="text-black dark:text-white font-light">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

          </motion.div>

          {/* Formulario de contacto */}
          <motion.div variants={itemVariants} initial={false} animate="visible">
            <div id="diagnostico" className="creative-contact-form" tabIndex={-1}>
              <h3 className="text-2xl font-light mb-6 text-black dark:text-white">
                Cuéntanos qué quieres mejorar
              </h3>
              <p
                id="contact-help"
                className="mb-6 text-sm text-neutral-600 dark:text-neutral-300"
              >
                {privacyUrl
                  ? "Tu solicitud llegará al equipo de SC WebStudio. Evita incluir datos confidenciales en el mensaje."
                  : "Este formulario prepara un borrador en tu aplicación de correo. El mensaje se envía cuando tú lo confirmas allí."}
              </p>
              <form
                onSubmit={handleSubmit}
                onChange={() => {
                  clearFeedback();
                  trackAnalytics({ name: "form_start", form: privacyUrl ? "diagnostico" : "diagnostico_borrador", context: attribution });
                }}
                aria-describedby="contact-help"
                className="space-y-6"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-light mb-2 text-black dark:text-white"
                  >
                    Nombre
                  </label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className="w-full bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-700 text-black dark:text-white focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-light mb-2 text-black dark:text-white"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    autoComplete="email"
                    maxLength={254}
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    className="w-full bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-700 text-black dark:text-white focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600"
                  />
                </div>
                {privacyUrl && (
                  <div className="diagnosis-fields">
                    <div>
                      <label htmlFor="diagnosis-company">Empresa</label>
                      <Input id="diagnosis-company" name="company" required autoComplete="organization" maxLength={140} />
                    </div>
                    <div>
                      <label htmlFor="diagnosis-phone">Teléfono <span>(opcional)</span></label>
                      <Input id="diagnosis-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
                    </div>
                    <div>
                      <label htmlFor="diagnosis-website">Web o red social <span>(opcional)</span></label>
                      <Input id="diagnosis-website" name="website" type="url" maxLength={500} placeholder="https://" />
                    </div>
                    <div hidden>
                      <label htmlFor="diagnosis-fax">Fax</label>
                      <input id="diagnosis-fax" name="fax" autoComplete="off" tabIndex={-1} />
                    </div>
                  </div>
                )}
                <div className="diagnosis-fields">
                  <div>
                    <label htmlFor="diagnosis-sector">Sector {!privacyUrl && <span>(opcional)</span>}</label>
                    <select id="diagnosis-sector" name="sector" required={!!privacyUrl} value={context.sector ?? ""}
                      onChange={(event) => {
                        setStatus("");
                        setContext({ ...context, sector: (event.target.value || undefined) as ContactContext["sector"] });
                      }}>
                      <option value="">Selecciona un sector</option>
                      {Object.entries(privacyUrl ? leadSectors : sectors).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="diagnosis-objective">Objetivo {!privacyUrl && <span>(opcional)</span>}</label>
                    <select id="diagnosis-objective" name="objective" required={!!privacyUrl} value={context.objective ?? ""}
                      onChange={(event) => {
                        setStatus("");
                        setContext({ ...context, objective: (event.target.value || undefined) as ContactContext["objective"] });
                      }}>
                      <option value="">Selecciona un objetivo</option>
                      {Object.entries(privacyUrl || (context.objective && !Object.hasOwn(objectives, context.objective)) ? leadObjectives : objectives).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-light mb-2 text-black dark:text-white"
                  >
                    Mensaje
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    minLength={10}
                    maxLength={3000}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Cuéntanos sobre tu proyecto..."
                    rows={6}
                    className="w-full bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-700 text-black dark:text-white focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600 resize-none"
                  />
                </div>
                {privacyUrl && (
                  <div className="flex items-start gap-3 text-sm">
                    <input id="diagnosis-consent" name="consent" type="checkbox" required className="mt-1" />
                    <div>
                      <label htmlFor="diagnosis-consent">He leído la información de privacidad y solicito que me contactéis sobre mi diagnóstico.</label>{" "}
                      <a className="text-link" href={privacyUrl} target="_blank" rel="noopener noreferrer">Información de privacidad</a>
                    </div>
                  </div>
                )}
                <Button
                  type="submit"
                  disabled={!ready || sending || received}
                  className="w-full bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors duration-300 py-6 text-base font-light"
                >
                  <Send className="w-5 h-5 mr-2" />
                  {privacyUrl ? (sending ? "Enviando…" : received ? "Solicitud recibida" : "Enviar solicitud") : "Preparar correo"}
                </Button>
                <p
                  role="status"
                  aria-live="polite"
                  className="text-sm leading-relaxed"
                >
                  {status}
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
