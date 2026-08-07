import Lanyard from './Lanyard';

export default function HeroSection({ hasProfileImage, setHasProfileImage, setProfileEnlarged, scrollToSection }) {
  return (
    <section className="pb-12 sm:pb-16 lg:pb-20 xl:pb-24 pt-2 sm:pt-4 lg:pt-6 flex flex-col sm:flex-row gap-10 sm:gap-5 items-center justify-between animate-fade-in-up" aria-labelledby="hero-title">
      <div className="w-full sm:flex-1 sm:max-w-[600px] lg:max-w-[700px]">

        <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-2">
          <span className="bg-gradient-to-r from-[var(--text-primary)] via-green-600 to-emerald-500 dark:via-green-400 dark:to-emerald-400 bg-clip-text text-transparent">Prashant Kumar</span>
        </h1>
        <p className="text-lg sm:text-xl text-green-600 dark:text-green-400 mb-4 font-semibold flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Full-Stack Developer
        </p>
        <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-6 max-w-prose">
          Computer Science student building scalable, high-performance, full-stack web applications.
          <br />
          Actively seeking internship opportunities in software development.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => scrollToSection('projects')}
            className="bg-green-600 dark:bg-green-700 text-white dark:text-white px-5 py-2.5 rounded-md text-sm font-extrabold uppercase tracking-wider shadow border border-green-700 dark:border-green-800 transition-all min-h-[40px] min-w-[130px] hover:bg-green-700 hover:dark:bg-green-800 hover:border-green-800 hover:dark:border-green-900 focus-visible:outline-2 focus-visible:outline-green-700 focus-visible:outline-offset-2"
          >
            VIEW PROJECTS
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-transparent text-green-700 dark:text-green-400 px-5 py-2.5 rounded-md text-sm font-extrabold uppercase tracking-wider border border-green-700 dark:border-green-400 shadow transition-all min-h-[40px] min-w-[130px] hover:bg-green-50 hover:dark:bg-green-900 hover:text-green-900 hover:dark:text-green-200 hover:border-green-800 hover:dark:border-green-500 focus-visible:outline-2 focus-visible:outline-green-700 focus-visible:outline-offset-2"
          >
            GET IN TOUCH
          </button>
        </div>
      </div>
      <div className="w-full lg:w-1/2 h-[400px] sm:h-[500px] lg:h-[650px] relative z-10 flex justify-center items-center" aria-hidden="true">
        <Lanyard position={[0, 0, 14]} gravity={[0, -40, 0]} frontImage="/picture.jpg" bandColor="#16a34a" />
      </div>
    </section>
  )
}
