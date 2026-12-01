import type { Metadata } from "next";
import LandingPage from "@/course-of-empire/src/landing/LandingPage";
import { PRICING_PLANS } from "@/lib/constants";

const title = "Raijuu | AI Workflow Automation Studio";
const description = "Raijuu builds AI workflows that connect your existing tools and handle repetitive work across finance, sales, support, and operations.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function Home() {
  return <LandingPage demoHref="/demo" portalHref="/app" plans={PRICING_PLANS} />;
}
