import Demo from "@/components/ui/demo";

export const metadata = {
  title: "ATC Shader Experience | MANZAR 21.0",
  description: "Interactive raymarched WebGL2 kaleidoscopic shader demo",
};

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-black text-white relative">
      <Demo />
    </main>
  );
}
