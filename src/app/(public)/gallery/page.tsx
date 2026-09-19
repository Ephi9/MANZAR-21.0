export const metadata = {
  title: 'Gallery | MANZAR 21.0',
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-black text-white pt-32 flex flex-col items-center justify-center px-4">
      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-center">GALLERY</h1>
      <p className="text-xl text-zinc-400">Glimpses of past memories are being developed.</p>
      <div className="mt-12 w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
    </div>
  );
}
