"use client";
import BookingForm from "@/components/BookingForm";
import { useState } from "react";

export default function BookingPage() {
  const [sent, setSent] = useState(false);
  if (sent) return <p className="p-8">Demo only: no request was actually sent.</p>;

  return (
    <BookingForm />
  );
}