import { LabNotesList } from "@/components/LabNotesList";

export const metadata = {
  title: "Lab Notes — Research Console",
  description:
    "Dated notes on what I'm building, breaking, and learning across the three systems.",
};

export default function LabPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-10 sm:py-14">
      <header className="mb-10">
        <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mb-2">
          // LAB NOTES
        </p>
        <h1 className="font-display text-3xl sm:text-4xl text-ink mb-3">
          Notes from the bench.
        </h1>
        <p className="text-ink-dim max-w-xl">
          Dated entries on what I&apos;m building, what broke, and what the
          numbers said this week. Filter by channel, or scan the whole thing.
        </p>
      </header>

      <LabNotesList />

      <p className="mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim mt-12">
        // MORE ENTRIES INCOMING
      </p>
    </div>
  );
}
