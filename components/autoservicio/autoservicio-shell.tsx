import { BRAND } from "@/lib/brand";

export function AutoservicioShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <header className="fuua-drip relative overflow-hidden bg-gradient-to-b from-[#f31278] to-[#c90a57] px-6 pt-14 pb-6 text-white shadow-md sm:px-10">
        <div className="mx-auto flex max-w-6xl items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BRAND.logo} alt={BRAND.name} className="h-20 w-auto shrink-0 object-contain drop-shadow-lg sm:h-28" />
          <div className="min-w-0">
            <h1 className="truncate text-3xl font-extrabold leading-tight sm:text-4xl">{BRAND.name}</h1>
            <p className="truncate text-sm text-white/90 sm:text-base">
              Armá tu pedido y te avisamos cuando esté listo
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-5 lg:flex-row lg:gap-5">{children}</main>
    </div>
  );
}
