import Link from "next/link";

const fees = [
  { name: "Check-up", price: "[price]" },
  { name: "Cleaning", price: "[price]" },
  { name: "Filling", price: "[price]" },
];

export default function HomePage() {
  return (
    <>
      <header className="border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-6 py-5 text-lg font-bold">
          Cedar Dental (demo)
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.2fr_1fr]">
        <section>
          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Gentle dental care, with clear prices
          </h1>
          <p className="mt-6 text-xl text-slate-600">
            Check-ups, fillings and cleaning for the whole family.
          </p>
          <Link
            href="/booking"
            className="mt-8 inline-block rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Book a visit
          </Link>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-slate-100 p-8">
          <h2 className="text-2xl font-bold">Common fees</h2>
          <dl className="mt-4">
            {fees.map((fee) => (
              <div key={fee.name} className="flex justify-between border-b border-slate-200 py-4">
                <dt>{fee.name}</dt>
                <dd className="font-semibold">{fee.price}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5">Open [days and hours]</p>
        </section>
      </main>
    </>
  );
}
