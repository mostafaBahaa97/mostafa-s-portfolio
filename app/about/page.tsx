import type { Metadata } from "next";
import AboutClient from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About",
  description: "Mostafa Bahaa is a Full-Stack Developer in Alexandria, Egypt, building web applications with React and Next.js on the front end and Django with PostgreSQL behind.",
  alternates: { canonical: "https://mostafa-s-portfolio.vercel.app/about" },
};

export default function AboutPage() {
  return <AboutClient />;
}
