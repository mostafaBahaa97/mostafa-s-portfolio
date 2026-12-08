import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Mostafa Bahaa, Full-Stack Developer in Alexandria, Egypt. Works with React, Next.js, Django and PostgreSQL. Open to freelance and full-time roles.",
  alternates: { canonical: "https://mostafa-s-portfolio.vercel.app/contact" },
};

export default function ContactPage() {
  return <ContactClient />;
}
