import ThreePanelLayout from "@/components/layout/ThreePanelLayout";
import { CodeAnimationBanner } from "@/components/layout/CodeAnimationBanner";

export default function Home() {
  return (
    <main className="flex h-screen flex-col">
      <CodeAnimationBanner />
      <div className="min-h-0 flex-1">
        <ThreePanelLayout />
      </div>
    </main>
  );
}
