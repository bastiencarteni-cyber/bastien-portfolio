export default function BastienCarteniPortfolio() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/images/studio-bastien.JPG')"
        }}
      >
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <p className="uppercase tracking-[0.4em] text-sm text-neutral-300 mb-4">
            Live Sound Engineer / FOH
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Bastien Carteni
          </h1>

          <p className="text-lg md:text-2xl text-neutral-200 leading-relaxed max-w-3xl mx-auto">
            Versatile Front of House engineer delivering reliable, musical and
            high-quality live sound experiences across concerts, festivals and
            private events.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition-transform"
            >
              Contact Me
            </a>

            <a
              href="#services"
              className="px-8 py-4 rounded-2xl border border-white/30 hover:bg-white/10 transition"
            >
              My Services
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-6 bg-neutral-950">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8">About</h2>

            <div className="space-y-6 text-neutral-300 text-lg leading-relaxed">
              <p>
                Bastien Carteni is a newly graduated live sound engineer driven
                by passion, adaptability and technical precision.
              </p>

              <p>
                Throughout his learning journey, Bastien developed his skills
                both academically and through hands-on experience in real live
                environments from the very beginning.
              </p>

              <p>
                He has already worked on events and festivals including
                Beauregard Festival, Dox'Art Festival in France, as well as
                private and corporate events in Berlin, including productions at
                Soho House.
              </p>

              <p>
                Whether working on intimate showcases, club performances or
                large-scale festival stages, Bastien adapts to every situation
                to provide clear, powerful and enjoyable sound for both artists
                and audiences.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/concert-SOHO.jpeg"
              alt="Live concert"
              className="rounded-3xl h-72 w-full object-cover"
            />
            <img
              src="/images/concert birgit.jpeg"
              alt="Mixing console"
              className="rounded-3xl h-72 w-full object-cover mt-10"
            />
            <img
              src="/images/video concert colors.jpeg"
              alt="Stage lighting"
              className="rounded-3xl h-72 w-full object-cover -mt-6"
            />
            <img
              src="/images/video-concert-tara.jpeg"
              alt="Festival crowd"
              className="rounded-3xl h-72 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Services</h2>
            <p className="text-neutral-400 text-lg">
              Professional live audio support tailored to your production.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-neutral-900 p-8 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-semibold mb-4">Front of House</h3>
              <p className="text-neutral-400 leading-relaxed">
                Mixing live performances with musical balance, clarity and
                consistency for the best audience experience.
              </p>
            </div>

            <div className="bg-neutral-900 p-8 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-semibold mb-4">Festival & Events</h3>
              <p className="text-neutral-400 leading-relaxed">
                Experience working in fast-paced environments including festivals,
                showcases, corporate events and private productions.
              </p>
            </div>

            <div className="bg-neutral-900 p-8 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-semibold mb-4">Adaptable Workflow</h3>
              <p className="text-neutral-400 leading-relaxed">
                Flexible, resourceful and comfortable adapting to different
                venues, artists, technical setups and production teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-24 px-6 bg-neutral-950">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Selected Experience</h2>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="bg-black p-6 rounded-3xl border border-white/10">
              <p className="text-sm uppercase tracking-widest text-neutral-500 mb-3">
                Festival
              </p>
              <h3 className="text-2xl font-semibold">Beauregard</h3>
            </div>

            <div className="bg-black p-6 rounded-3xl border border-white/10">
              <p className="text-sm uppercase tracking-widest text-neutral-500 mb-3">
                Festival
              </p>
              <h3 className="text-2xl font-semibold">Dox'Art</h3>
            </div>

            <div className="bg-black p-6 rounded-3xl border border-white/10">
              <p className="text-sm uppercase tracking-widest text-neutral-500 mb-3">
                Berlin Events
              </p>
              <h3 className="text-2xl font-semibold">Soho House</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-black">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>

          <p className="text-neutral-400 text-lg leading-relaxed mb-10">
            Available for concerts, festivals, touring, showcases and private
            events.
          </p>

          <div className="bg-neutral-900 rounded-3xl p-10 border border-white/10 space-y-6">
            <div>
              <p className="text-neutral-500 uppercase tracking-widest text-sm mb-2">
                Email
              </p>
              <a
                href="mailto:bastien.carteni@gmail.com"
                className="text-2xl font-semibold hover:underline"
              >
                bastien.carteni@gmail.com
              </a>
            </div>

            <div>
              <p className="text-neutral-500 uppercase tracking-widest text-sm mb-2">
                Instagram
              </p>
              <a
                href="https://www.instagram.com/ctn.500/"
                target="_blank"
                className="text-xl hover:underline"
              >
                @bastien_carteni
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
