"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, Loader2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  business: z.string().min(2, "Enter your business name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  industry: z.string().min(1, "Select your industry"),
  currentMarketing: z.string().optional(),
  goals: z.string().min(5, "Tell us your main goal"),
  budget: z.string().optional(),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const industries = [
  "Real Estate",
  "Healthcare",
  "Hospitality & Events",
  "E-commerce",
  "Education",
  "Professional Services",
  "Other",
];

const inputClass =
  "w-full bg-transparent border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent outline-none transition-colors";

export default function ConsultationForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setServerError("Please check the form and try again.");
        setSubmitting(false);
        return;
      }
      router.push("/thank-you");
    } catch {
      setServerError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="text-xs text-text-tertiary">
            Name
          </label>
          <input id="name" className={inputClass} {...register("name")} />
          {errors.name && (
            <p className="mt-1 text-xs text-accent">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="business" className="text-xs text-text-tertiary">
            Business
          </label>
          <input id="business" className={inputClass} {...register("business")} />
          {errors.business && (
            <p className="mt-1 text-xs text-accent">{errors.business.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="text-xs text-text-tertiary">
            Email
          </label>
          <input id="email" type="email" className={inputClass} {...register("email")} />
          {errors.email && (
            <p className="mt-1 text-xs text-accent">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="text-xs text-text-tertiary">
            Phone
          </label>
          <input id="phone" className={inputClass} {...register("phone")} />
          {errors.phone && (
            <p className="mt-1 text-xs text-accent">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="industry" className="text-xs text-text-tertiary">
            Industry
          </label>
          <select
            id="industry"
            className={inputClass}
            defaultValue=""
            {...register("industry")}
          >
            <option value="" disabled>
              Select your industry
            </option>
            {industries.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          {errors.industry && (
            <p className="mt-1 text-xs text-accent">{errors.industry.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="budget" className="text-xs text-text-tertiary">
            Budget (optional)
          </label>
          <input id="budget" className={inputClass} {...register("budget")} />
        </div>
      </div>

      <div>
        <label htmlFor="currentMarketing" className="text-xs text-text-tertiary">
          Current Marketing (optional)
        </label>
        <input
          id="currentMarketing"
          className={inputClass}
          placeholder="What are you doing today?"
          {...register("currentMarketing")}
        />
      </div>

      <div>
        <label htmlFor="goals" className="text-xs text-text-tertiary">
          Goals
        </label>
        <textarea id="goals" rows={3} className={inputClass} {...register("goals")} />
        {errors.goals && (
          <p className="mt-1 text-xs text-accent">{errors.goals.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="preferredDate" className="text-xs text-text-tertiary">
            Preferred Date (optional)
          </label>
          <input
            id="preferredDate"
            type="date"
            className={inputClass}
            {...register("preferredDate")}
          />
        </div>
        <div>
          <label htmlFor="preferredTime" className="text-xs text-text-tertiary">
            Preferred Time (optional)
          </label>
          <input
            id="preferredTime"
            type="time"
            className={inputClass}
            {...register("preferredTime")}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-xs text-text-tertiary">
          Message (optional)
        </label>
        <textarea id="message" rows={3} className={inputClass} {...register("message")} />
      </div>

      {serverError && <p className="text-sm text-accent">{serverError}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-black disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Submitting
          </>
        ) : (
          <>
            Request Consultation <ArrowUpRight size={16} />
          </>
        )}
      </button>
    </form>
  );
}
