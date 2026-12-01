"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { firstContactUrl } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  const isExcludedRoute = pathname === "/contacto" || pathname === "/cv";

  useEffect(() => {
    if (isExcludedRoute) return;

    function handleScroll() {
      setScrolledPastHero(window.scrollY > 420);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const contactEl = document.getElementById("contacto");
    let observer: IntersectionObserver | undefined;
    if (contactEl) {
      observer = new IntersectionObserver(
        ([entry]) => setContactVisible(entry.isIntersecting),
        { threshold: 0.2 },
      );
      observer.observe(contactEl);
    } else {
      setContactVisible(false);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer?.disconnect();
    };
  }, [isExcludedRoute, pathname]);

  const show = !isExcludedRoute && scrolledPastHero && !contactVisible;

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={firstContactUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribirme por WhatsApp"
          className="floating-whatsapp print:hidden"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.94 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="floating-whatsapp-dot" aria-hidden="true" />
          <MessageCircle size={19} aria-hidden="true" />
          <span className="floating-whatsapp-label">¿Charlamos?</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
