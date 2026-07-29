import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Page Not Found | Erevents",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 py-20">
      <div className="text-center">
        <h1 className="font-heading text-8xl font-bold tracking-tight text-accent md:text-9xl">
          404
        </h1>
        <h2 className="mt-6 font-heading text-2xl font-semibold tracking-tight text-text-primary md:text-3xl">
          Page Not Found
        </h2>
        <p className="mt-4 max-w-md font-body text-text-secondary">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link href="/" className="btn-primary">
            Return Home
          </Link>
          <Link
            href="javascript:history.back()"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </Link>
        </div>
      </div>
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
      </div>
    </main>
  );
}