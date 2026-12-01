"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Bot, CheckCircle2, Clock3, Globe, Layers3, MessageCircle, ReceiptText, RotateCcw, Sparkles } from "lucide-react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { whatsappDraft } from "@/lib/whatsapp";
import type { contactGoals } from "@/schemas/contact.schema";
import "./quick-diagnostic.css";

type ContactGoal = (typeof contactGoals)[number];

const goals = [
  {
    id: "web",
    label: "Conseguir más consultas o vender online",
    hint: "Landing comercial, web de servicios o tienda con pagos",
    Icon: Globe,
    topic: "Necesito una web" as ContactGoal,
    planTitle: "Web comercial orientada a consultas o tienda online",
    firstStep: "Armamos la estructura comercial, los textos claros y la versión lista para publicar con botón directo a WhatsApp, catálogo o carrito.",
    timeline: "2 a 3 semanas",
    deliverables: ["Diseño a medida para celular y PC", "Consultas directas a WhatsApp y formulario", "Publicación rápida lista para recibir tráfico"],
  },
  {
    id: "gestion",
    label: "Ordenar ventas, stock o cobranzas",
    hint: "Dejar atrás planillas sueltas y mensajes perdidos",
    Icon: ReceiptText,
    topic: "Quiero organizar ventas y cobranzas" as ContactGoal,
    planTitle: "Sistema operativo a medida por etapas",
    firstStep: "Relevamos el cuello de botella principal (pedidos, stock o saldos) y lanzamos una primera versión usable con tu equipo sin frenar la operación.",
    timeline: "3 a 5 semanas",
    deliverables: ["Tablero centralizado con permisos por rol", "Control de pedidos, saldos y alertas", "Migración ordenada desde tus planillas actuales"],
  },
  {
    id: "ia",
    label: "Automatizar atención o tareas con IA",
    hint: "Respuestas por WhatsApp, presupuestos o agentes conectados",
    Icon: Bot,
    topic: "Quiero incorporar inteligencia artificial" as ContactGoal,
    planTitle: "Automatización y agentes de IA con control humano",
    firstStep: "Evaluamos qué conviene resolver con reglas simples y dónde la IA te ahorra horas reales, conectándola a tu catálogo o sistema con revisión humana.",
    timeline: "2 a 4 semanas",
    deliverables: ["Atención automática con datos reales de tu negocio", "Derivación y aprobación humana en casos críticos", "Integración con WhatsApp, email o tu sistema actual"],
  },
  {
    id: "app",
    label: "Lanzar una app o validar una idea nueva",
    hint: "Pasar de la idea a un producto mínimo viable (MVP)",
    Icon: Layers3,
    topic: "Quiero desarrollar una app" as ContactGoal,
    planTitle: "MVP funcional para probar con usuarios reales",
    firstStep: "Recortamos el alcance al núcleo que demuestra valor, diseñamos las pantallas clave y construimos una primera versión lista para testear en la calle.",
    timeline: "4 a 6 semanas",
    deliverables: ["Alcance priorizado sin features de relleno", "Primera versión funcional web o móvil", "Base técnica preparada para crecer si valida"],
  },
] as const;

const situations = [
  { id: "cero", label: "Arrancando desde cero", detail: "Todavía no tengo sistema ni web armada." },
  { id: "andando", label: "Negocio andando, pero muy manual", detail: "Resolvemos todo entre WhatsApp, Excel y memoria." },
  { id: "escalar", label: "Quiero mejorar o conectar lo que ya tengo", detail: "Ya uso herramientas, pero no se hablan entre sí." },
] as const;

const urgencies = [
  { id: "ya", label: "Cuanto antes (este mes)", detail: "Quiero destrabar esto rápido." },
  { id: "trimestre", label: "En los próximos 1 a 3 meses", detail: "Estoy planificando la inversión." },
  { id: "evaluando", label: "Solo evaluando opciones", detail: "Quiero entender alcance y presupuesto orientativo." },
] as const;

export default function QuickDiagnostic() {
  const [step, setStep] = useState(0);
  const [goalId, setGoalId] = useState<(typeof goals)[number]["id"] | null>(null);
  const [situationId, setSituationId] = useState<(typeof situations)[number]["id"] | null>(null);
  const [urgencyId, setUrgencyId] = useState<(typeof urgencies)[number]["id"] | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const selectedGoal = goals.find(g => g.id === goalId) ?? goals[0];
  const selectedSituation = situations.find(s => s.id === situationId);
  const selectedUrgency = urgencies.find(u => u.id === urgencyId);
  const isComplete = step === 3 && goalId !== null && situationId !== null && urgencyId !== null;

  const whatsappSummary = isComplete
    ? whatsappDraft(
        `Hola Matías, hice el diagnóstico en tu web:\n• Objetivo: ${selectedGoal.label}\n• Situación actual: ${selectedSituation?.label}\n• Plazo ideal: ${selectedUrgency?.label}\n¿Podemos charlar para ver por dónde arrancar?`,
      )
    : "";

  function resetDiagnostic() {
    setStep(0);
    setGoalId(null);
    setSituationId(null);
    setUrgencyId(null);
  }

  return (
    <section id="diagnostico" tabIndex={-1} className="diagnostic-band studio-section" aria-labelledby="diagnostic-title">
      <div className="commercial-shell">
        <div className="diagnostic-card">
          <div className="diagnostic-header">
            <p className="studio-kicker">Diagnóstico en 30 segundos</p>
            <h2 className="commercial-title" id="diagnostic-title">¿Por dónde conviene empezar tu proyecto?</h2>
            <p className="diagnostic-intro">
              Respondé 3 preguntas rápidas y te armo una sugerencia de primera etapa con el mensaje listo para consultarme sin empezar desde una hoja en blanco.
            </p>
          </div>

          <div className="diagnostic-progress" aria-label="Progreso del diagnóstico">
            {[0, 1, 2].map(index => (
              <span
                key={index}
                className="diagnostic-progress-bar"
                data-active={step >= index || undefined}
                data-done={step > index || undefined}
              />
            ))}
            <span className="diagnostic-progress-text">
              {isComplete ? "Resumen listo" : `Paso ${step + 1} de 3`}
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {step === 0 && (
              <motion.div
                key="step-0"
                className="diagnostic-step"
                initial={reducedMotion ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -12 }}
                transition={{ duration: 0.22 }}
              >
                <h3>1. ¿Qué querés lograr primero?</h3>
                <div className="diagnostic-grid">
                  {goals.map(({ id, label, hint, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      className="diagnostic-option"
                      aria-pressed={goalId === id}
                      onClick={() => { setGoalId(id); setStep(1); }}
                    >
                      <span className="diagnostic-option-icon"><Icon size={20} aria-hidden="true" /></span>
                      <span className="diagnostic-option-text">
                        <strong>{label}</strong>
                        <small>{hint}</small>
                      </span>
                      <ArrowRight size={17} className="diagnostic-option-arrow" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step-1"
                className="diagnostic-step"
                initial={reducedMotion ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -12 }}
                transition={{ duration: 0.22 }}
              >
                <div className="diagnostic-step-top">
                  <h3>2. ¿En qué momento está tu negocio o idea?</h3>
                  <button type="button" className="diagnostic-back" onClick={() => setStep(0)}>
                    <ArrowLeft size={15} aria-hidden="true" /> Anterior
                  </button>
                </div>
                <div className="diagnostic-grid diagnostic-grid--three">
                  {situations.map(({ id, label, detail }) => (
                    <button
                      key={id}
                      type="button"
                      className="diagnostic-option diagnostic-option--compact"
                      aria-pressed={situationId === id}
                      onClick={() => { setSituationId(id); setStep(2); }}
                    >
                      <span className="diagnostic-option-text">
                        <strong>{label}</strong>
                        <small>{detail}</small>
                      </span>
                      <ArrowRight size={17} className="diagnostic-option-arrow" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                className="diagnostic-step"
                initial={reducedMotion ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -12 }}
                transition={{ duration: 0.22 }}
              >
                <div className="diagnostic-step-top">
                  <h3>3. ¿Para cuándo te gustaría verlo funcionando?</h3>
                  <button type="button" className="diagnostic-back" onClick={() => setStep(1)}>
                    <ArrowLeft size={15} aria-hidden="true" /> Anterior
                  </button>
                </div>
                <div className="diagnostic-grid diagnostic-grid--three">
                  {urgencies.map(({ id, label, detail }) => (
                    <button
                      key={id}
                      type="button"
                      className="diagnostic-option diagnostic-option--compact"
                      aria-pressed={urgencyId === id}
                      onClick={() => { setUrgencyId(id); setStep(3); }}
                    >
                      <span className="diagnostic-option-text">
                        <strong>{label}</strong>
                        <small>{detail}</small>
                      </span>
                      <ArrowRight size={17} className="diagnostic-option-arrow" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {isComplete && (
              <motion.div
                key="step-result"
                className="diagnostic-result"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
              >
                <div className="diagnostic-result-main">
                  <span className="diagnostic-badge"><Sparkles size={14} aria-hidden="true" /> Punto de partida recomendado</span>
                  <h3>{selectedGoal.planTitle}</h3>
                  <p>{selectedGoal.firstStep}</p>
                  <ul className="diagnostic-deliverables" role="list">
                    {selectedGoal.deliverables.map(item => (
                      <li key={item}><CheckCircle2 size={16} aria-hidden="true" /><span>{item}</span></li>
                    ))}
                  </ul>
                </div>

                <div className="diagnostic-result-side">
                  <div className="diagnostic-meta">
                    <div>
                      <Clock3 size={16} aria-hidden="true" />
                      <span><small>Primera versión estimada</small><strong>{selectedGoal.timeline}</strong></span>
                    </div>
                  </div>
                  <div className="diagnostic-summary-chips">
                    <span>{selectedSituation?.label}</span>
                    <span>{selectedUrgency?.label}</span>
                  </div>
                  <div className="diagnostic-actions">
                    <a className="commercial-button" href={whatsappSummary} target="_blank" rel="noopener noreferrer">
                      <MessageCircle size={18} aria-hidden="true" /> Enviar resumen por WhatsApp
                    </a>
                    <Link className="commercial-button commercial-button--outline" href={{ pathname: "/contacto", query: { asunto: selectedGoal.topic } }}>
                      Ir al formulario <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                  <button type="button" className="diagnostic-restart" onClick={resetDiagnostic}>
                    <RotateCcw size={14} aria-hidden="true" /> Cambiar respuestas
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
