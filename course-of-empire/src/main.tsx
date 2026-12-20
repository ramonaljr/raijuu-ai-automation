import { createRoot } from "react-dom/client";
import LandingPage from "./landing/LandingPage";

const root = document.getElementById("root");
if (!root) throw new Error("#root is missing from index.html");

createRoot(root).render(
  <LandingPage auditWebhook={import.meta.env.VITE_AUDIT_WEBHOOK_URL?.trim() || undefined} />,
);
