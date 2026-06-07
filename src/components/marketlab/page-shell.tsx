import { BrandMark } from "@/components/marketlab/brand-mark";
import { Header } from "@/components/marketlab/header";

export async function PageShell({
  children,
  currentPath,
}: {
  children: React.ReactNode;
  currentPath?: string;
}) {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <Header currentPath={currentPath} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-10">
        {children}
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <BrandMark showWordmark={false} />
            <span className="font-medium text-foreground">MarketLab</span>
          </div>
          <p className="text-center sm:text-right">
            Fake-money Yes/No markets · This workshop app does not use real
            money.
          </p>
        </div>
      </footer>
    </div>
  );
}
