"use client";
import { useState } from "react";

export default function BookingPage() {
  const [sent, setSent] = useState(false);
  if (sent) return <p className="p-8">Demo only: no request was actually sent.</p>;

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mx-auto max-w-md space-y-5 px-6 py-12">
      <h1 className="text-4xl font-bold">Request a visit</h1>
      <label className="block font-semibold">
        Your name
        <input name="name" required className="mt-2 block w-full rounded-lg border border-slate-500 p-3 font-normal" />
      </label>
            <label className="block font-semibold">
        Phone number
        <input name="phone" type="tel" required className="mt-2 block w-full rounded-lg border border-slate-500 p-3 font-normal" />
      </label>
            <label className="block font-semibold">
        Preferred date
        <input name="date" type="date" required className="mt-2 block w-full rounded-lg border border-slate-500 p-3 font-normal" />
      </label>
            <label className="block font-semibold">
        What do you need? (Optional)
        <textarea name="message" className="mt-2 block w-full rounded-lg border border-slate-500 p-3 font-normal" />
      </label>
      <button className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white">Send request</button>
    </form>
  );
}