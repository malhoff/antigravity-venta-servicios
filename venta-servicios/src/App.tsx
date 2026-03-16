import React, { useState } from 'react';
import { Check, ChevronDown, Rocket, Search, Megaphone, PenTool, Layout, ArrowRight, Quote, Zap, Copy } from 'lucide-react';
import './index.css'; // Make sure styles are imported

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: React.ElementType;
  popular?: boolean;
}

const SERVICES: Service[] = [
  {
    id: 'seo',
    name: 'Auditoría y Estrategia SEO',
    description: 'Mejoramos tu posicionamiento orgánico en Google para atraer tráfico de calidad a tu sitio web.',
    price: 450,
    icon: Search,
  },
  {
    id: 'ads',
    name: 'Campañas en Meta & Google Ads',
    description: 'Gestión y optimización de pauta digital para maximizar tu retorno de inversión (ROAS).',
    price: 600,
    icon: Rocket,
    popular: true,
  },
  {
    id: 'social',
    name: 'Gestión de Redes Sociales',
    description: 'Creación de contenido, calendario editorial y community management para conectar con tu audiencia.',
    price: 350,
    icon: Megaphone,
  },
  {
    id: 'content',
    name: 'Estrategia de Creación de Contenido',
    description: 'Desarrollo de artículos, guiones para reels y newsletters altamente persuasivos.',
    price: 300,
    icon: PenTool,
  },
  {
    id: 'web',
    name: 'Diseño Landing Page Optimizada',
    description: 'Creamos una página orientada a la conversión, rápida y con diseño premium.',
    price: 800,
    icon: Layout,
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Carla Mendoza',
    role: 'CEO en TechNova Corp',
    text: 'Desde que delegamos nuestras campañas y la estrategia de contenido, nuestras ventas B2B aumentaron un 140% en solo 3 meses. La transparencia que ofrecen desde el inicio es invaluable.',
    initials: 'CM'
  },
  {
    id: 2,
    name: 'Roberto Vílchez',
    role: 'Fundador de Estudio Jurídico Apex',
    text: 'Necesitaba modernizar laCaptación de clientes. El trabajo en SEO y la nueva Landing Page nos permitió pasar de un flujo intermitente a tener reuniones agendadas todas las semanas.',
    initials: 'RV'
  }
];

const FAQS = [
  {
    question: '¿Hay algún costo oculto además de los precios mostrados?',
    answer: 'No. Creemos en la transparencia radical. El precio calculado es exactamente lo que pagarás por nuestros honorarios de gestión. La inversión publicitaria (pauta) en plataformas como Google/Meta se maneja de forma independiente directamente desde tus cuentas.'
  },
  {
    question: '¿Cuánto tiempo tardan en dar resultados?',
    answer: 'Depende del servicio. Campañas de Ads y Landing Pages suelen generar resultados a partir de las primeras 2 semanas de lanzamiento. Estrategias como SEO orgánico y Creación de Comunidad son a mediano plazo, notando picos de crecimiento constante desde el mes 3.'
  },
  {
    question: '¿Qué pasa después de solicitar propuesta?',
    answer: 'Una vez que envíes tu selección, te contactaremos en menos de 24 horas por WhatsApp o email para agendar una breve videollamada de 15 minutos, entender a fondo tus objetivos y confirmar si somos el equipo correcto para escalar tu negocio.'
  }
];

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`faq-item ${isOpen ? 'open' : ''}`}>
      <button className="faq-question" onClick={() => setIsOpen(!isOpen)}>
        {question}
        <ChevronDown className="faq-icon" size={24} />
      </button>
      <div className="faq-answer">
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isUrgent, setIsUrgent] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const toggleService = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const selectedServices = SERVICES.filter(s => selectedIds.has(s.id));
  const subtotal = selectedServices.reduce((acc, curr) => acc + curr.price, 0);
  const urgentFee = isUrgent ? subtotal * 0.15 : 0;
  const totalPrice = subtotal + urgentFee;

  // Generates message to send via WhatsApp or Email
  const handleRequestProposal = () => {
    if (selectedIds.size === 0) return;

    let message = "Hola, estoy interesado en los siguientes servicios de marketing digital:\n\n";
    selectedServices.forEach(s => {
      message += `- *${s.name}*: $${s.price}\n`;
    });
    message += `\n*Subtotal:* $${subtotal} USD\n`;
    if (isUrgent) {
      message += `*Recargo por Urgencia (15%):* $${urgentFee.toFixed(2)} USD\n`;
    }
    message += `*Presupuesto Estimado: $${totalPrice.toFixed(2)} USD/mes*\n\nMe gustaría conversar los detalles.`;

    // In a real app, you would redirect to WhatsApp
    const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
    alert("Esto llevaría al usuario a WhatsApp o Formulario con el desglose exacto de su presupuesto.\n\nMensaje generado:\n" + message);
    window.open(whatsappUrl, '_blank');
  };

  const handleCopyBudget = () => {
    if (selectedIds.size === 0) return;

    let textToCopy = `Presupuesto Estimado - Elevate Digital\n\n`;
    textToCopy += `Servicios Seleccionados:\n`;
    selectedServices.forEach(s => {
      textToCopy += `• ${s.name}: $${s.price}\n`;
    });

    textToCopy += `\nSubtotal: $${subtotal}\n`;
    if (isUrgent) {
      textToCopy += `Prioridad Alta (+15%): +$${urgentFee.toFixed(2)}\n`;
    }
    textToCopy += `\nTOTAL ESTIMADO: $${totalPrice.toFixed(2)} USD/mes`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2s
    }).catch(() => {
      alert("No se pudo copiar el texto. Inténtalo de nuevo.");
    });
  };

  return (
    <>
      <div className="bg-glow"></div>
      <div className="bg-glow-bottom"></div>

      <div className="container">
        {/* Navigation / Header simple */}
        <header style={{ padding: '2rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Zap color="white" size={16} />
            </div>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>ELEVATE.</span>
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Agencia de Crecimiento Digital</div>
        </header>

        {/* Hero Section */}
        <section className="hero">
          <div className="badge">
            <Rocket size={14} /> Construye tu equipo de marketing a medida
          </div>
          <h1>
            Diseña tu estrategia.<br />
            <span className="text-gradient">Conoce tu inversión al instante.</span>
          </h1>
          <p>
            No pierdas tiempo en reuniones para conocer precios. Selecciona exactamente los servicios que necesitas para escalar tu negocio y obtén una cotización transparente.
          </p>
        </section>

        {/* Builder Section */}
        <section id="builder" className="dashboard">

          {/* Left Column: Services list */}
          <div className="services-column">
            <div className="services-header">
              <h2>Elige tus servicios</h2>
              <p>Selecciona los módulos para armar tu plan de marketing personalizado.</p>
            </div>

            <div className="service-grid">
              {SERVICES.map((service) => {
                const isSelected = selectedIds.has(service.id);
                const Icon = service.icon;

                return (
                  <div
                    key={service.id}
                    className={`service-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => toggleService(service.id)}
                  >
                    <div className="service-indicator">
                      {isSelected ? <Check size={16} strokeWidth={3} /> : null}
                    </div>
                    <div className="service-content">
                      <div className="service-title">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Icon size={18} color="var(--primary)" />
                          {service.name}
                        </div>
                        <span className="service-price">${service.price}</span>
                      </div>
                      <p className="service-desc">{service.description}</p>
                      {service.popular && (
                        <div className="service-tags">
                          <span className="tag popular">Más solicitado 🔥</span>
                          <span className="tag">Recomendado</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Urgent Option */}
              <div
                className={`service-card ${isUrgent ? 'selected' : ''}`}
                onClick={() => setIsUrgent(!isUrgent)}
                style={{ marginTop: '1rem', borderStyle: 'dashed', borderColor: isUrgent ? 'transparent' : 'var(--border-active)' }}
              >
                <div className="service-indicator">
                  {isUrgent ? <Check size={16} strokeWidth={3} /> : null}
                </div>
                <div className="service-content">
                  <div className="service-title">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      ⚡ Prioridad Alta (Urgente)
                    </div>
                    <span className="service-price">+15%</span>
                  </div>
                  <p className="service-desc">Colocamos tu proyecto al inicio de la fila. Entrega prioritaria acelerada.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Summary Panel */}
          <div className="summary-wrapper">
            <div className="summary-panel">
              <h3 className="summary-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Presupuesto Estimado
              </h3>

              <div className="summary-items">
                {selectedServices.length === 0 ? (
                  <p className="summary-empty">Aún no has seleccionado ningún servicio. Toca las opciones de la izquierda para comenzar.</p>
                ) : (
                  selectedServices.map(service => (
                    <div className="summary-item" key={`summary-${service.id}`}>
                      <span className="summary-item-name">{service.name}</span>
                      <span className="summary-item-price">${service.price}</span>
                    </div>
                  ))
                )}
              </div>

              <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border)', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {isUrgent && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent)' }}>
                    <span>Extra urgente (+15%)</span>
                    <span>+${urgentFee.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="summary-total" style={{ borderTop: 'none', paddingTop: 0 }}>
                <span className="summary-total-label">Subtotal Cierre</span>
                <span className="summary-total-value text-gradient-primary">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <button
                className="btn-primary"
                disabled={selectedServices.length === 0}
                onClick={handleRequestProposal}
                style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
              >
                Solicitar Propuesta <ArrowRight size={20} />
              </button>

              <button
                disabled={selectedServices.length === 0}
                onClick={handleCopyBudget}
                style={{
                  marginTop: '1rem',
                  width: '100%',
                  padding: '1rem',
                  background: 'transparent',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  color: 'var(--text-main)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: selectedServices.length === 0 ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s',
                  opacity: selectedServices.length === 0 ? 0.5 : 1
                }}
              >
                {copied ? <Check size={18} color="var(--success)" /> : <Copy size={18} />}
                {copied ? '¡Copiado al portapapeles!' : 'Copiar presupuesto'}
              </button>

              <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
                * Precios referenciales. Sin compromisos.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>No lo decimos nosotros</h2>
            <p style={{ color: 'var(--text-muted)' }}>Empresas que ya escalaron con nuestra metodología.</p>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <Quote className="quote-icon" size={40} />
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.initials}</div>
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section">
          <div style={{ textAlign: 'center' }}>
            <h2>Preguntas Frecuentes</h2>
            <p style={{ color: 'var(--text-muted)' }}>Todo lo que necesitas saber antes de empezar.</p>
          </div>

          <div className="faq-list">
            {FAQS.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer>
          <p>© {new Date().getFullYear()} Elevate Digital. Todos los derechos reservados.</p>
        </footer>
      </div>
    </>
  );
}
