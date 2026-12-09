"use client";

import { useRef, useState, useEffect } from "react";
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
  MessageCircle,
  Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useIsMobile } from "@/hooks/use-mobile";
import RotatingCard from "./rotating-card";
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

const socialLinks = [
  {
    icon: <Instagram className="w-5 h-5" />,
    name: "Instagram",
    link: "https://instagram.com/scwebstudio",
  },
];

export default function ContactSection() {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [status, setStatus] = useState("");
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = contactDraft(formData);
    setStatus(
      "Hemos solicitado abrir tu aplicación de correo. Revisa el borrador y envíalo desde allí. Si no se abre, escribe a info@scwebstudio.tech.",
    );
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
      <div className="studio-container">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 id="contact-title" className="section-title mb-6">
            ¿Y si empezamos?
          </h2>
          <p className="section-lead">
            ¿Tienes una idea en mente? Estamos aquí para convertirla en
            realidad. Contáctanos y empecemos a trabajar juntos.
          </p>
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
                  <RotatingCard key={info.title} className="h-full">
                    <div className="glass-card p-6 transition-all duration-300">
                      {info.link ? (
                        <a
                          href={info.link}
                          className="flex items-start gap-4 group"
                        >
                          <div className="text-black dark:text-white mt-1 group-hover:scale-110 transition-transform">
                            {info.icon}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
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
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                              {info.title}
                            </p>
                            <p className="text-black dark:text-white font-light">
                              {info.value}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </RotatingCard>
                ))}
              </div>
            </motion.div>

            {/* Redes sociales */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg font-light mb-4 text-black dark:text-white">
                Síguenos en redes
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-surface w-12 h-12 rounded-full flex items-center justify-center text-black dark:text-white hover:scale-110 transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Mensaje adicional */}
            <motion.div variants={itemVariants} className="glass-card p-6">
              <MessageCircle className="w-8 h-8 text-black dark:text-white mb-3" />
              <h4 className="text-lg font-light mb-2 text-black dark:text-white">
                ¿Prefieres una videollamada?
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Podemos agendar una reunión online para discutir tu proyecto en
                detalle. ¡Escríbenos y coordinamos!
              </p>
            </motion.div>
          </motion.div>

          {/* Formulario de contacto */}
          <motion.div variants={itemVariants} initial={false} animate="visible">
            <RotatingCard className="h-full">
              <div className="glass-card p-8">
                <h3 className="text-2xl font-light mb-6 text-black dark:text-white">
                  Cuéntanos tu idea
                </h3>
                <p
                  id="contact-help"
                  className="mb-6 text-sm text-neutral-600 dark:text-neutral-300"
                >
                  Este formulario prepara un borrador en tu aplicación de
                  correo. El mensaje se envía cuando tú lo confirmas allí.
                </p>
                <form
                  onSubmit={handleSubmit}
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
                  <Button
                    type="submit"
                    disabled={!ready}
                    className="w-full bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors duration-300 py-6 text-base font-light"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Preparar correo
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
            </RotatingCard>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
