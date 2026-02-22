import { redirect } from "next/navigation";

/**
 * Root page — immediately redirects to /dashboard.
 * All SMART-SCM functionality lives under /dashboard.
 */
export default function RootPage() {
  redirect("/dashboard");
}
