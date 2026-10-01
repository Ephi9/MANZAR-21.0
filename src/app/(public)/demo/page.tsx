import Demo from "@/components/ui/demo";

export const metadata = {
  title: "3D Infinite Photographic Gallery | MANZAR 21.0",
  description: "Interactive 3D WebGL cloth-wave infinite photo gallery experience",
};

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-black text-white relative">
      <Demo />
    </main>
  );
}
