const projects = [
  {
    title: 'Pulse Fitness Launch',
    description:
      '90-second hero film with kinetic typography, synced to a deep, cinematic soundscape.',
    tags: ['Brand Film', 'Motion Graphics', 'Sound Design'],
  },
  {
    title: 'Aria Skincare Social Series',
    description:
      'Short-form edits optimized for Reels and TikTok with luminous color grading.',
    tags: ['Social', 'Color Grade', 'Lifestyle'],
  },
  {
    title: 'Waveform Conference Recap',
    description:
      'Event recap with interviews, b-roll montages, and animated lower thirds.',
    tags: ['Event', 'Interviews', 'Lower Thirds'],
  },
];

const services = [
  {
    title: 'Story-first Editing',
    description:
      'I sculpt raw footage into narratives that hold attention and elevate your message.',
  },
  {
    title: 'Color & Finishing',
    description:
      'Cinematic grading, cleanup, and sound polish with a premium final delivery.',
  },
  {
    title: 'Social-Ready Cuts',
    description:
      'Vertical and square versions built for engagement across modern platforms.',
  },
];

const experience = [
  {
    year: '2024',
    title: 'Lead Editor, Studio North',
    description:
      'Directed post-production for brand films, guiding multi-editor workflows.',
  },
  {
    year: '2022',
    title: 'Freelance Creative Partner',
    description:
      'Collaborated with agencies to deliver launch assets for global campaigns.',
  },
  {
    year: '2019',
    title: 'Senior Video Editor, Luma Labs',
    description:
      'Built narrative-driven edits for product stories and documentary shorts.',
  },
];

const skills = [
  'Narrative pacing',
  'Cinematic color grading',
  'Sound design & mix',
  'Motion graphics',
  'Documentary editing',
  'Social optimization',
];

const showreel = [
  {
    title: '2024 Cinematic Reel',
    duration: '1:32',
  },
  {
    title: 'Brand Stories Montage',
    duration: '0:58',
  },
  {
    title: 'Documentary Highlights',
    duration: '2:08',
  },
];

const testimonials = [
  {
    name: 'Jordan Lee',
    role: 'Marketing Director, Pixelline',
    quote:
      'Every cut landed with intention. Our launch video outperformed all previous campaigns.',
  },
  {
    name: 'Ava Rivera',
    role: 'Founder, Studio North',
    quote:
      'Fast, collaborative, and truly creative. The footage came alive in the final edit.',
  },
];

export default function Home() {
  return (
    <div className="cinematic-bg text-slate-100">
      <header className="custom-screen py-8">
        <nav className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold tracking-[0.2em] text-amber-200">
              Maya Ortega
            </p>
            <p className="text-sm text-slate-400">Video Editor & Storyteller</p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.2em] text-slate-300">
            <a className="hover:text-amber-200 transition" href="#showreel">
              Showreel
            </a>
            <a className="hover:text-amber-200 transition" href="#work">
              Work
            </a>
            <a className="hover:text-amber-200 transition" href="#experience">
              Experience
            </a>
            <a className="hover:text-amber-200 transition" href="#contact">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main className="overflow-hidden">
        <section className="custom-screen relative py-16 md:py-28">
          <div className="absolute -top-20 right-10 h-40 w-40 rounded-full bg-amber-200/10 blur-3xl"></div>
          <div className="absolute bottom-10 left-0 h-64 w-64 rounded-full bg-amber-300/10 blur-3xl"></div>
          <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-8 soft-fade-in">
              <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
                Cinematic Video Editing
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
                Crafted edits with depth, emotion, and cinematic polish.
              </h1>
              <p className="text-lg text-slate-300">
                I partner with brands and studios to transform raw footage into
                immersive stories. Expect intentional pacing, warm tonal
                palettes, and refined delivery for every platform.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  className="rounded-full bg-amber-200 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-100"
                  href="#contact"
                >
                  Book a project
                </a>
                <a
                  className="rounded-full border border-amber-200/40 px-6 py-3 text-sm font-semibold text-amber-100 transition hover:border-amber-200"
                  href="#work"
                >
                  Explore featured work
                </a>
              </div>
              <div className="flex flex-wrap gap-8 text-sm text-slate-400">
                <div>
                  <p className="text-2xl font-semibold text-white">120+</p>
                  <p>Films delivered</p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-white">8 yrs</p>
                  <p>Editing experience</p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-white">24 hr</p>
                  <p>Average turnaround</p>
                </div>
              </div>
            </div>
            <div className="grid gap-6">
              <div className="relative rounded-3xl border border-amber-200/20 bg-slate-950/70 p-8 shadow-2xl shadow-black/50">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-amber-200/80">
                  <span>Showreel</span>
                  <span>2024</span>
                </div>
                <div className="mt-6 flex items-center gap-6">
                  <div className="glow-ring flex h-24 w-24 items-center justify-center rounded-full bg-slate-900">
                    <div className="h-16 w-16 rounded-full border border-amber-200/40 bg-slate-950"></div>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-white">
                      Narrative Reel
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      A slow-burn montage of brand storytelling, documentary
                      moments, and cinematic product shots.
                    </p>
                  </div>
                </div>
                <div className="mt-6 aspect-video rounded-2xl bg-slate-900/80">
                  <div className="flex h-full items-center justify-center text-sm text-slate-400">
                    Add reel thumbnail
                  </div>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
                    Workflow
                  </p>
                  <p className="mt-3 text-sm text-slate-300">
                    Precise assembly, cinematic color passes, and refined audio
                    mixing for immersive storytelling.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
                    Collaboration
                  </p>
                  <p className="mt-3 text-sm text-slate-300">
                    Frame.io reviews with timestamp notes and smooth iteration
                    cycles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="showreel"
          className="custom-screen relative py-16 md:py-24"
        >
          <div className="absolute right-8 top-6 h-56 w-56 rounded-full bg-amber-200/10 blur-3xl"></div>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
                Showreel
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                Highlighting signature edits and cinematic tone.
              </h2>
            </div>
            <p className="text-sm text-slate-400">
              Smooth hover interactions preview each reel.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {showreel.map((item) => (
              <div
                key={item.title}
                className="tilt-card rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-xl shadow-black/40"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-amber-200/80">
                  <span>Reel</span>
                  <span>{item.duration}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <div className="mt-4 aspect-video rounded-2xl bg-slate-800/70">
                  <div className="flex h-full items-center justify-center text-sm text-slate-400">
                    Hover to preview
                  </div>
                </div>
                <button className="mt-5 rounded-full border border-amber-200/50 px-4 py-2 text-xs uppercase tracking-[0.3em] text-amber-100 transition hover:border-amber-200">
                  Play reel
                </button>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="custom-screen py-16 md:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
                Featured Work
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                Campaigns crafted with precision and emotion.
              </h2>
            </div>
            <a
              className="text-sm font-semibold text-amber-100 underline decoration-amber-200/40 underline-offset-4 transition hover:decoration-amber-200"
              href="#contact"
            >
              Request the full portfolio
            </a>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="tilt-card rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-xl shadow-black/40"
              >
                <div className="flex h-40 items-center justify-center rounded-2xl bg-slate-800/70 text-sm text-slate-400">
                  Project still
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-slate-300">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-400">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-amber-200/20 px-3 py-1 text-amber-100/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="experience"
          className="custom-screen relative py-16 md:py-24"
        >
          <div className="absolute -left-10 top-6 h-40 w-40 rounded-full bg-amber-200/10 blur-3xl"></div>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
                Experience
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                A timeline of cinematic storytelling.
              </h2>
              <p className="mt-4 text-base text-slate-300">
                Each chapter brings layered depth, evolving craft, and
                collaborative growth across agencies, studios, and independent
                productions.
              </p>
            </div>
            <div className="relative pl-6">
              <div className="absolute left-2 top-2 h-full w-px timeline-line"></div>
              <div className="space-y-8">
                {experience.map((item) => (
                  <div key={item.title} className="relative pl-6">
                    <div className="absolute left-[-6px] top-2 h-3 w-3 rounded-full bg-amber-200 shadow-[0_0_12px_rgba(234,179,8,0.7)]"></div>
                    <div className="glass-panel rounded-2xl border border-amber-200/20 p-5 shadow-xl shadow-black/40">
                      <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
                        {item.year}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="custom-screen py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
                Services
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                A full-suite post-production partner.
              </h2>
              <p className="mt-4 text-base text-slate-300">
                From initial assembly through final mastering, I bring a
                collaborative approach to every project with smooth feedback
                loops and a clear storytelling roadmap.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="tilt-card rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-xl shadow-black/40"
                >
                  <h3 className="text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-300">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="custom-screen py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
                Skills
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                Precision tools for cinematic depth.
              </h2>
              <p className="mt-4 text-base text-slate-300">
                I blend narrative pacing with advanced finishing to keep every
                frame intentional and emotionally resonant.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="tilt-card rounded-2xl border border-amber-200/20 bg-slate-900/80 px-5 py-4 text-sm text-amber-100 shadow-lg shadow-black/40"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="custom-screen py-16 md:py-24">
          <div className="rounded-3xl border border-slate-800/70 bg-slate-900/60 p-10 shadow-2xl shadow-black/40">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
                  About
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                  Editor, collaborator, and narrative architect.
                </h2>
                <p className="mt-4 text-base text-slate-300">
                  I&apos;m Maya, a Los Angeles-based video editor who specializes in
                  short-form storytelling and documentary-style brand films. My
                  workflow blends sharp pacing, immersive sound, and modern
                  motion graphics to keep audiences engaged.
                </p>
                <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-300">
                  <span className="rounded-full border border-amber-200/20 px-4 py-2 text-amber-100/80">
                    Premiere Pro
                  </span>
                  <span className="rounded-full border border-amber-200/20 px-4 py-2 text-amber-100/80">
                    DaVinci Resolve
                  </span>
                  <span className="rounded-full border border-amber-200/20 px-4 py-2 text-amber-100/80">
                    After Effects
                  </span>
                  <span className="rounded-full border border-amber-200/20 px-4 py-2 text-amber-100/80">
                    Frame.io
                  </span>
                </div>
              </div>
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-800/70 bg-slate-950/70 p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
                    Clients
                  </p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    Nike • Adobe • Spotify • Patagonia
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800/70 bg-slate-950/70 p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
                    Availability
                  </p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    Booking projects for May - July
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Remote or on-site in LA. Flexible for global time zones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="custom-screen py-16 md:py-24">
          <div className="grid gap-6 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="tilt-card rounded-3xl border border-slate-800/80 bg-slate-900/80 p-8 shadow-xl shadow-black/40"
              >
                <blockquote className="text-lg text-white">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-4 text-sm text-slate-400">
                  <span className="font-semibold text-white">
                    {testimonial.name}
                  </span>{' '}
                  · {testimonial.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="contact" className="custom-screen py-16 md:py-24">
          <div className="rounded-3xl border border-amber-200/20 bg-slate-900/80 p-10 shadow-2xl shadow-black/40">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
                  Let&apos;s talk
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                  Ready to elevate your next film?
                </h2>
                <p className="mt-4 text-base text-slate-300">
                  Share the project brief, timeline, and distribution needs.
                  I&apos;ll respond within 24 hours with next steps.
                </p>
              </div>
              <div className="space-y-4 text-sm text-slate-300">
                <div className="rounded-2xl border border-slate-800/70 bg-slate-950/70 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
                    Email
                  </p>
                  <p className="mt-2 text-base font-semibold text-white">
                    hello@mayaortega.com
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800/70 bg-slate-950/70 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
                    Location
                  </p>
                  <p className="mt-2 text-base font-semibold text-white">
                    Los Angeles, CA (Remote worldwide)
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800/70 bg-slate-950/70 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
                    Social
                  </p>
                  <p className="mt-2 text-base font-semibold text-white">
                    Vimeo / Instagram / YouTube
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="custom-screen border-t border-slate-800/70 py-8 text-sm text-slate-400">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>© 2024 Maya Ortega. All rights reserved.</p>
          <p>Designed for cinematic storytelling.</p>
        </div>
      </footer>
    </div>
  );
}
