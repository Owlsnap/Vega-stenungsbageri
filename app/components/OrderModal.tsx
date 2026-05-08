"use client";

import { useState } from "react";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderModal({ isOpen, onClose }: OrderModalProps) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    subject: "",
    datetime: "",
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleClose() {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", phone: "", subject: "", datetime: "" });
    }, 300);
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-on-surface/40 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="bg-surface rounded-3xl shadow-2xl w-full max-w-md p-8 border-4 border-on-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display text-2xl text-on-surface">
            {submitted ? "Tack för din beställning!" : "Beställ nu"}
          </h2>
          <button
            onClick={handleClose}
            className="text-on-surface/60 hover:text-on-surface transition-colors"
            aria-label="Stäng"
          >
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center gap-6 py-4">
            <span className="material-symbols-outlined text-7xl text-primary">
              check_circle
            </span>
            <p className="text-center text-on-surface/80 leading-relaxed">
              Vi har tagit emot din beställning och återkommer inom kort.
            </p>
            <button
              onClick={handleClose}
              className="bg-primary text-on-primary font-label-bold tracking-[0.1em] px-8 py-4 rounded-full shadow-[4px_4px_0px_0px_rgba(32,26,27,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(32,26,27,1)] transition-all duration-200"
            >
              Stäng
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="font-label-bold text-sm text-on-surface/70 tracking-[0.05em]">
                Ditt namn
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="border-2 border-on-surface rounded-xl px-4 py-3 bg-surface-container-lowest text-on-surface focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label-bold text-sm text-on-surface/70 tracking-[0.05em]">
                Ditt telefonnummer
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                className="border-2 border-on-surface rounded-xl px-4 py-3 bg-surface-container-lowest text-on-surface focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label-bold text-sm text-on-surface/70 tracking-[0.05em]">
                Ditt ärende
              </label>
              <textarea
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                rows={3}
                className="border-2 border-on-surface rounded-xl px-4 py-3 bg-surface-container-lowest text-on-surface focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label-bold text-sm text-on-surface/70 tracking-[0.05em]">
                Datum &amp; tid för hämtning
              </label>
              <input
                type="datetime-local"
                name="datetime"
                value={form.datetime}
                onChange={handleChange}
                required
                className="border-2 border-on-surface rounded-xl px-4 py-3 bg-surface-container-lowest text-on-surface focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <button
              type="submit"
              className="mt-2 bg-primary text-on-primary font-label-bold tracking-[0.1em] px-8 py-4 rounded-full shadow-[4px_4px_0px_0px_rgba(32,26,27,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(32,26,27,1)] transition-all duration-200"
            >
              Skicka beställning
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
