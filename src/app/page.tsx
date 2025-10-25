import { GarageScene } from "@/components/GarageScene";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100">
      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-6 py-16 sm:px-10 lg:flex-row lg:items-center lg:gap-14 lg:py-20">
        <section className="z-10 max-w-xl space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
            Electric Garage Chronicle
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Neon-soaked detail session for a pristine Honda 350cc.
          </h1>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            Late-night dedication keeps the ride immaculate. Our Dragon Ball Z
            inspired rider is meticulously buffing water-kissed chrome, armed
            with a microfiber, a frothy shampoo spray, and a bucket of
            spotless rinse. Every gleam celebrates the spirit of Shonen grit.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300">
                Detail Arsenal
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Microfiber cloth, shampoo spray, crystal clean rinse.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300">
                Mood
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Garage neon, water sheen, Saiyan-level focus.
              </p>
            </div>
          </div>
        </section>
        <section className="flex w-full flex-1 items-center">
          <GarageScene />
        </section>
      </main>
    </div>
  );
}
