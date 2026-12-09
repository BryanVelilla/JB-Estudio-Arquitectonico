"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { BUDGET_OPTIONS, ESTABLISHMENT_TYPES } from "@/lib/Constants";
import { validateEmail } from "@/lib/helpers";
import type { ContactFormData } from "@/types";

const INITIAL_FORM: ContactFormData = {
  name: "",
  email: "",
  projectLocation: "",
  establishmentType: "",
  objectives: "",
  budget: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const set = (field: keyof ContactFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};
    if (!form.name.trim()) newErrors.name = "Nombre requerido";
    if (!form.email.trim() || !validateEmail(form.email))
      newErrors.email = "Correo inválido";
    if (!form.message.trim()) newErrors.message = "Mensaje requerido";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm(INITIAL_FORM);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputBase =
    "w-full bg-transparent border-b border-bone/10 py-4 text-bone placeholder:text-slate/30 font-grandeur text-[11px] focus:outline-none focus:border-crimson transition-colors duration-400";

  const selectBase =
    "w-full bg-obsidian border-b border-bone/10 py-4 text-bone font-grandeur text-[11px] focus:outline-none focus:border-crimson transition-colors duration-400 cursor-pointer";

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-6 py-8">
        <div className="w-8 h-px bg-crimson" />
        <h3
          className="font-beli font-light text-bone"
          style={{ fontSize: "clamp(1.8rem, 2.5vw, 2.4rem)" }}
        >
          Consulta recibida.
        </h3>
        <p className="font-grandeur text-[11px] text-slate leading-relaxed max-w-sm">
          Gracias por confiar en Estudio Vértice. Revisaré su proyecto y me
          pondré en contacto en un plazo de 24 horas.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="font-grandeur text-[11px] uppercase tracking-[0.35em] text-slate hover:text-bone transition-colors duration-300 mt-4"
          data-hover
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Row 1: Name + Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <input
            type="text"
            placeholder="Nombre completo *"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={`${inputBase} ${errors.name ? "border-red-700/60" : ""}`}
          />
          {errors.name && (
            <p className="font-grandeur text-[9px] text-red-500/70 mt-1.5 tracking-wide">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <input
            type="email"
            placeholder="Correo electrónico *"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={`${inputBase} ${errors.email ? "border-red-700/60" : ""}`}
          />
          {errors.email && (
            <p className="font-grandeur text-[9px] text-red-500/70 mt-1.5 tracking-wide">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Location + Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <input
          type="text"
          placeholder="Ubicación del proyecto"
          value={form.projectLocation}
          onChange={(e) => set("projectLocation", e.target.value)}
          className={inputBase}
        />
        <select
          value={form.establishmentType}
          onChange={(e) => set("establishmentType", e.target.value)}
          className={selectBase}
        >
          <option value="" disabled>
            Tipo de establecimiento
          </option>
          {ESTABLISHMENT_TYPES.map((t) => (
            <option key={t} value={t} className="bg-obsidian">
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Row 3: Objectives */}
      <input
        type="text"
        placeholder="Objetivos del proyecto"
        value={form.objectives}
        onChange={(e) => set("objectives", e.target.value)}
        className={inputBase}
      />

      {/* Row 4: Budget */}
      <select
        value={form.budget}
        onChange={(e) => set("budget", e.target.value)}
        className={selectBase}
      >
        <option value="" disabled>
          Presupuesto estimado
        </option>
        {BUDGET_OPTIONS.map((b) => (
          <option key={b} value={b} className="bg-obsidian">
            {b}
          </option>
        ))}
      </select>

      {/* Row 5: Message */}
      <div>
        <textarea
          rows={5}
          placeholder="Cuénteme sobre su visión para este proyecto *"
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          className={`${inputBase} resize-none ${errors.message ? "border-red-700/60" : ""}`}
        />
        {errors.message && (
          <p className="font-grandeur text-[9px] text-red-500/70 mt-1.5 tracking-wide">
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <div className="flex items-center justify-between gap-6 flex-wrap pt-2">
        <p className="font-grandeur text-[11px] text-slate/30 tracking-wide">
          * Campos obligatorios
        </p>
        <Button
          variant="crimson"
          size="lg"
          isLoading={status === "sending"}
          onClick={handleSubmit}
        >
          Enviar Consulta
        </Button>
      </div>

      {status === "error" && (
        <p className="font-grandeur text-[11px] text-red-500/70 tracking-wide -mt-4">
          Error al enviar. Por favor intente nuevamente o contáctenos por
          WhatsApp.
        </p>
      )}
    </div>
  );
}