"use client";

import { useState } from "react";

const fieldStyle = "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    note: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.date) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }
    setErrorMessage("");
    console.log("Form submitted:", formData);
  };

  return (
    <form
      noValidate
      className="max-w-lg space-y-4 rounded-3xl border border-slate-200 p-6 text-slate-900"
      onSubmit={handleSubmit}
    >
      <label className="block font-semibold">
        Full name
        <input
          value={formData.name}
          onChange={handleChange}
          name="name"
          type="text"
          autoComplete="name"
          className={fieldStyle}
        />
      </label>

      <label className="block font-semibold">
        Phone
        <input
          value={formData.phone}
          onChange={handleChange}
          name="phone"
          type="tel"
          autoComplete="tel"
          className={fieldStyle}
        />
      </label>

      <label className="block font-semibold">
        Date
        <input
          value={formData.date}
          onChange={handleChange}
          name="date"
          type="date"
          className={fieldStyle}
        />
      </label>

      <label className="block font-semibold">
        Note (optional)
        <textarea
          value={formData.note}
          onChange={handleChange}
          name="note"
          rows={3}
          className={fieldStyle}
        />
      </label>
        {errorMessage && <p className="text-red-700">{errorMessage}</p>}
      <button
        type="submit"
        className="w-full rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
      >
        Request appointment
      </button>
    </form>
  );
}
