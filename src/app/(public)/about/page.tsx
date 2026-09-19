export const metadata = {
  title: 'About | MANZAR 21.0',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="text-center space-y-6">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">ABOUT MANZAR</h1>
          <p className="text-xl md:text-2xl text-zinc-400">The legacy of culture, art, and community at ICT Mumbai.</p>
        </header>

        <section className="space-y-6 text-lg text-zinc-300 leading-relaxed">
          <p>
            MANZAR is the annual cultural festival of the Institute of Chemical Technology, Mumbai. 
            Conceived with the vision of providing a platform for students to showcase their talents, 
            MANZAR has evolved into one of the most anticipated college festivals in the city.
          </p>
          <p>
            With its 21st edition, MANZAR 21.0 promises to be bigger, bolder, and more vibrant. 
            We bring together a confluence of art, music, dance, literature, and technology, 
            creating an immersive experience that leaves a lasting impact.
          </p>
        </section>
      </div>
    </div>
  );
}
