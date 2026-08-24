"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, Loader2 } from "lucide-react";

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  company: z.string().optional(),
  serviceRequired: z.string().min(1, "Select a service"),
  budget: z.string().optional(),
  message: z.string().min(10, "Tell us a little more about your project"),
  preferredContactMethod: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const services = [
  "SEO",
  "Paid Marketing",
  "Social Media",
  "Marketing Automation",
  "Web Development",
  "Creative Studio",
  "Academy Enrollment",
  "Something else",
];

const inputClass =
  "w-full bg-transparent border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent outline-none transition-colors";

export default function ContactForm() {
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
      const res = await fetch("/api/contact", {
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
          <label htmlFor="fullName" className="text-xs text-text-tertiary">
            Full Name
          </label>
          <input
            id="fullName"
            className={inputClass}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-accent">{errors.fullName.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="text-xs text-text-tertiary">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={inputClass}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-accent">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="text-xs text-text-tertiary">
            Phone
          </label>
          <input id="phone" className={inputClass} {...register("phone")} />
          {errors.phone && (
            <p className="mt-1 text-xs text-accent">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="company" className="text-xs text-text-tertiary">
            Company (optional)
          </label>
          <input id="company" className={inputClass} {...register("company")} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="serviceRequired" className="text-xs text-text-tertiary">
            Service Required
          </label>
          <select
            id="serviceRequired"
            className={inputClass}
            defaultValue=""
            {...register("serviceRequired")}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.serviceRequired && (
            <p className="mt-1 text-xs text-accent">
              {errors.serviceRequired.message}
            </p>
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
        <label htmlFor="preferredContactMethod" className="text-xs text-text-tertiary">
          Preferred Contact Method (optional)
        </label>
        <select
          id="preferredContactMethod"
          className={inputClass}
          defaultValue=""
          {...register("preferredContactMethod")}
        >
          <option value="">No preference</option>
          <option value="Email">Email</option>
          <option value="Phone">Phone</option>
          <option value="WhatsApp">WhatsApp</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-xs text-text-tertiary">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          className={inputClass}
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-accent">{errors.message.message}</p>
        )}
      </div>

      {serverError && <p className="text-sm text-accent">{serverError}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-black disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending
          </>
        ) : (
          <>
            Send Message <ArrowUpRight size={16} />
          </>
        )}
      </button>
    </form>
  );
}
