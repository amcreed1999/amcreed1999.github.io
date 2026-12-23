import type { Metadata } from "next";
import AdamOS from "@/components/AdamOS";

export const metadata: Metadata = {
  title: "Adam.OS · Adam Creed",
  description:
    "Explore Adam Creed's engineering work through Adam.OS, a retro iOS-inspired interactive portfolio.",
  alternates: { canonical: "/adam-os/" },
};

export default function AdamOSPage() {
  return <AdamOS />;
}
