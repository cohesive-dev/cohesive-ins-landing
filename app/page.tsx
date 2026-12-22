import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

// Server wrapper so the homepage can export metadata (the page body is a client component).
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
