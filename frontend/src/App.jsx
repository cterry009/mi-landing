import { useState } from 'react'
import { isValidEmail } from './lib/validate.js'

const GITHUB_PROFILE = 'https://github.com/cterry009'
const CONTACT_EMAIL = 'c.terry009@gmail.com'
const IEEE_PAPER_URL = 'https://doi.org/10.1109/CCAC64704.2025.11259181'

const CREDENTIALS = [
  { label: 'Formación', value: 'Física · Universidad Nacional de Colombia (4.2 / 5.0)' },
  { label: 'Investigación', value: 'Ponente IEEE CCAC 2025 · DESYNC Lab (UNAL Bogotá)' },
  { label: 'Cursos clave', value: 'Optimización y Control (5.0) · Electrónica Digital (4.7) · HPC' },
]

const CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'web', label: 'Productos Web' },
  { id: 'ai', label: 'IA & Agentes' },
  { id: 'ml', label: 'Portafolio ML' },
]

const PROJECTS = [
  {
    id: 'calendar',
    name: 'Calendar & Focus Suite',
    category: 'web',
    visibility: 'public',
    repoUrl: `${GITHUB_PROFILE}/calendar`,
    summary:
      'Plataforma de productividad multiplataforma (web, desktop, mobile) con bloques de estudio, telemetría de enfoque, NestJS + Prisma y servidor MCP propio.',
    stack: ['TypeScript', 'NestJS', 'Prisma', 'MCP'],
  },
  {
    id: 'phys-orchestrator',
    name: 'phys-orchestrator',
    category: 'ai',
    visibility: 'private',
    summary:
      'Harness multi-agente de enrutamiento en dos capas (Gatekeeper + DAG) con auto-verificación simbólica/numérica aislada en SymPy, NumPy y SciPy.',
    stack: ['Python', 'LangGraph', 'LiteLLM', 'MCP'],
  },
  {
    id: 'agent-control-center',
    name: 'agent-control-center',
    category: 'ai',
    visibility: 'private',
    summary:
      'Mission Control local de cero tokens para supervisar repositorios, procesos, colas de orquestación y estado de agentes mediante SSE y MCP App.',
    stack: ['Python', 'FastAPI', 'TypeScript', 'SSE'],
  },
  {
    id: 'model-router-saas',
    name: 'model-router-saas',
    category: 'ai',
    visibility: 'private',
    summary:
      'Servicio de enrutamiento costo/calidad entre proveedores LLM (Gemini, Claude, OpenAI) con clasificador de complejidad, telemetría y dashboard.',
    stack: ['Python', 'FastAPI', 'Docker', 'Telemetry'],
  },
  {
    id: 'agent-orchestration',
    name: 'agent-orchestration',
    category: 'ai',
    visibility: 'public',
    repoUrl: `${GITHUB_PROFILE}/agent-orchestration`,
    summary:
      'Automatización de reportes multi-repositorio optimizada para mínimo consumo de tokens: scripts deterministas para métricas y LLM solo para síntesis.',
    stack: ['Python', 'PowerShell', 'Git CLI'],
  },
  {
    id: 'manifiestos-app',
    name: 'manifiestos-app',
    category: 'web',
    visibility: 'public',
    repoUrl: `${GITHUB_PROFILE}/manifiestos-app`,
    summary:
      'Aplicación PWA para ingesta de Manifiestos Electrónicos de Carga en PDF, extracción automática de campos, tablero mensual y exportación a Excel.',
    stack: ['Python', 'React', 'Docker', 'PWA'],
  },
  {
    id: 'ChineseApp',
    name: 'ChineseApp',
    category: 'web',
    visibility: 'public',
    repoUrl: `${GITHUB_PROFILE}/ChineseApp`,
    summary:
      'Aplicación web offline-first para aprendizaje activo de mandarín con práctica de caracteres, progreso local persistente y flujo ágil de repaso.',
    stack: ['Web App', 'Offline-First', 'IndexedDB'],
  },
  {
    id: 'anomaly-detection-dashboard',
    name: 'anomaly-detection-dashboard',
    category: 'ml',
    visibility: 'public',
    repoUrl: `${GITHUB_PROFILE}/anomaly-detection-dashboard`,
    summary:
      'Tablero interactivo en Streamlit con Isolation Forest para detección de anomalías, análisis de umbrales y visualización de métricas en tiempo real.',
    stack: ['Python', 'Scikit-learn', 'Streamlit'],
  },
  {
    id: 'fraud-detection-pipeline',
    name: 'fraud-detection-pipeline',
    category: 'ml',
    visibility: 'public',
    repoUrl: `${GITHUB_PROFILE}/fraud-detection-pipeline`,
    summary:
      'Pipeline reproducible de detección de fraude financiero con manejo de desbalance de clases, validación estricta y métricas orientadas a precisión/recall.',
    stack: ['Python', 'ML Pipeline', 'Imbalanced Data'],
  },
  {
    id: 'ml-model-comparison',
    name: 'ml-model-comparison',
    category: 'ml',
    visibility: 'public',
    repoUrl: `${GITHUB_PROFILE}/ml-model-comparison`,
    summary:
      'Benchmark comparativo de clasificadores supervisados con trazabilidad de experimentos, curvas ROC/PR y evaluación sistemática (XGBoost líder).',
    stack: ['Python', 'XGBoost', 'Benchmark'],
  },
  {
    id: 'time-series-forecasting',
    name: 'time-series-forecasting',
    category: 'ml',
    visibility: 'public',
    repoUrl: `${GITHUB_PROFILE}/time-series-forecasting`,
    summary:
      'Pronóstico de series temporales con validación temporal walk-forward comparando modelos estadísticos y estacionales (SARIMA vs Prophet).',
    stack: ['Python', 'SARIMA', 'Prophet'],
  },
]

const PILLARS = [
  {
    code: '01',
    title: 'Sistemas Multi-Agente & Routing',
    desc: 'Orquestación determinista combinada con grafos LangGraph, servidores MCP y enrutamiento por complejidad para minimizar costo y alucinaciones.',
  },
  {
    code: '02',
    title: 'Productos Local-First & Full-Stack',
    desc: 'Aplicaciones web, PWA y monorepos TypeScript/Python diseñados para operar rápido en local, con sincronización limpia y automatización real.',
  },
  {
    code: '03',
    title: 'ML Aplicado & Pipelines Auditables',
    desc: 'Modelos clásicos, detección de anomalías y series de tiempo ejecutados de punta a punta con pruebas, métricas claras y documentación reproducible.',
  },
]

// URL del backend: vacía en desarrollo (Vite la redirige a :3001 con su proxy).
// En GitHub Pages no hay backend, así que el build de Pages activa el modo demo.
const API_URL = import.meta.env.VITE_API_URL ?? ''
const DEMO = import.meta.env.VITE_DEMO === 'true'

function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      if (DEMO) {
        await new Promise((r) => setTimeout(r, 400))
        setStatus('sent')
        setEmail('')
        return
      }
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error('request failed')
      setStatus('sent')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="min-h-screen bg-[#090b10] text-slate-100 bg-tech-grid">
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-[#090b10]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 text-sm font-mono text-slate-100">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
            <span>Cristian Peña · cterry009</span>
          </a>
          <nav className="flex items-center gap-6 text-sm text-slate-300">
            <a href="#proyectos" className="hover:text-white transition-colors">
              Proyectos
            </a>
            <a href="#arquitectura" className="hover:text-white transition-colors">
              Arquitectura
            </a>
            <a href="#contacto" className="hover:text-white transition-colors">
              Contacto
            </a>
            <a
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-md border border-slate-700 text-xs font-mono text-slate-200 hover:border-emerald-400/60 hover:text-white transition-colors"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5">
        <section className="py-20 md:py-28 border-b border-slate-800/70">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-4">
            Cristian Esteban Peña Velandia · Física UNAL (4.2 / 5.0) · Software &amp; IA
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white max-w-4xl leading-[1.08]">
            Ingeniería de software, sistemas multi-agente e infraestructura local-first.
          </h1>
          <p className="mt-6 text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Base sólida en Física Computacional en la Universidad Nacional de Colombia y ponente
            publicado en IEEE CCAC 2025, aplicada a desarrollo full-stack, orquestación de modelos
            LLM con verificación determinista y pipelines reproducibles de machine learning.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="px-5 py-2.5 rounded-lg bg-emerald-400 text-slate-950 font-medium text-sm hover:bg-emerald-300 transition-colors"
            >
              Explorar proyectos ({PROJECTS.length})
            </a>
            <a
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-lg border border-slate-700 text-slate-200 text-sm hover:border-slate-500 hover:text-white transition-colors"
            >
              Ver cuenta cterry009 ↗
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl text-xs font-mono text-slate-400">
            <div className="border border-slate-800 rounded-lg p-3 bg-[#0e121a]">
              <div className="text-lg font-semibold text-white">11</div>
              <div>Sistemas en catálogo</div>
            </div>
            <div className="border border-slate-800 rounded-lg p-3 bg-[#0e121a]">
              <div className="text-lg font-semibold text-white">4</div>
              <div>Arquitecturas IA / MCP</div>
            </div>
            <div className="border border-slate-800 rounded-lg p-3 bg-[#0e121a]">
              <div className="text-lg font-semibold text-white">3</div>
              <div>Productos Full-Stack</div>
            </div>
            <div className="border border-slate-800 rounded-lg p-3 bg-[#0e121a]">
              <div className="text-lg font-semibold text-white">4</div>
              <div>Pipelines ML</div>
            </div>
          </div>
        </section>

        <section id="proyectos" className="py-16 md:py-20 border-b border-slate-800/70">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-400 mb-2">
                Catálogo Técnico
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Proyectos y sistemas construidos
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-emerald-400 text-slate-950'
                        : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0e121a]/95 p-5 hover:border-slate-600 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {project.category === 'ai'
                        ? 'IA & Agentes'
                        : project.category === 'web'
                          ? 'Producto Web'
                          : 'Portafolio ML'}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                        project.visibility === 'public'
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                      }`}
                    >
                      {project.visibility === 'public' ? 'Público · GitHub' : 'Privado · Local'}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-2">{project.name}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">{project.summary}</p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-emerald-300 hover:text-emerald-200"
                      >
                        Repositorio ↗
                      </a>
                    ) : (
                      <span className="font-mono text-slate-500">Repo privado</span>
                    )}
                    <span className="font-mono text-[11px] text-slate-500">
                      Ficha HTML · Fase 5
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="arquitectura" className="py-16 md:py-20 border-b border-slate-800/70">
          <p className="font-mono text-xs uppercase tracking-widest text-slate-400 mb-2">
            Criterio de Ingeniería
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-10">
            Cómo diseño y verifico software
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-xl border border-slate-800 bg-[#0e121a] p-6"
              >
                <span className="font-mono text-xs text-emerald-400">{pillar.code}</span>
                <h3 className="mt-2 text-lg font-semibold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.label}
                className="rounded-xl border border-slate-800/80 bg-[#0c1017] px-5 py-4"
              >
                <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  {cred.label}
                </div>
                <div className="mt-1 text-sm text-slate-200">{cred.value}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="contacto" className="py-16 md:py-20">
          <div className="rounded-2xl border border-slate-800 bg-[#0e121a] p-7 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-lg">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">
                Contacto Directo
              </p>
              <h2 className="text-2xl font-bold text-white">
                ¿Colaboramos en producto, IA o ingeniería?
              </h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Escríbeme a{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-emerald-300 underline underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>
                , revisa el código en{' '}
                <a
                  href={GITHUB_PROFILE}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-300 underline underline-offset-4"
                >
                  github.com/cterry009
                </a>{' '}
                o consulta mi{' '}
                <a
                  href={IEEE_PAPER_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-300 underline underline-offset-4"
                >
                  publicación IEEE CCAC 2025
                </a>
                .
              </p>
            </div>

            <div className="w-full md:w-auto md:min-w-[340px]">
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className="flex-1 h-10 px-3.5 rounded-lg bg-[#090b10] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
                />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="h-10 px-5 rounded-lg bg-emerald-400 text-slate-950 font-medium text-sm hover:bg-emerald-300 disabled:opacity-60 cursor-pointer"
                >
                  {status === 'sending' ? 'Enviando…' : 'Enviar'}
                </button>
              </form>
              {status === 'sent' && (
                <p className="text-xs text-emerald-300 mt-2">
                  Recibido. Gracias por escribir.
                </p>
              )}
              {status === 'error' && (
                <p className="text-xs text-rose-400 mt-2">
                  No se pudo registrar el correo. Verifica el formato e intenta de nuevo.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs font-mono text-slate-500">
        Cristian Esteban Peña Velandia (cterry009) · Ingeniería de Software &amp; Sistemas de IA
      </footer>
    </div>
  )
}

export default App
