import { ExternalLink } from 'lucide-react'
import { Reveal, SectionLabel } from './reveal'

const VIDEO_ID = '1ofldbprpvtUCbnNMN9bQYOa8uOZO3Nws'
const EMBED_URL = `https://drive.google.com/file/d/${VIDEO_ID}/preview`
const VIEW_URL = `https://drive.google.com/file/d/${VIDEO_ID}/view`

export function DemoVideo() {
  return (
    <section id="demo-video" className="relative isolate py-24 md:py-32 border-t border-border overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <SectionLabel index="▶" label="Demostración" />

        <Reveal>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground text-balance leading-tight mb-6">
            Cómo construí
            <span className="text-primary"> este sitio</span>
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="font-sans text-muted-foreground leading-relaxed max-w-2xl mb-10">
            Recorrido en video por el paso del wireframe en Figma al código: la estructura de componentes, el sistema de
            colores y tipografías, el diseño adaptable a celular y la publicación del sitio.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border border-border bg-card p-3 md:p-4">
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <iframe
                src={EMBED_URL}
                title="Demostración de la creación del portafolio"
                className="absolute inset-0 h-full w-full"
                allow="autoplay; fullscreen"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-xs tracking-wide text-muted-foreground">
              <span>Actividad 4 · Diseño de aplicaciones web I · Corporación Universitaria Iberoamericana</span>
              <a
                href={VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                Abrir en Drive <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
