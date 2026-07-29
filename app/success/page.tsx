import Link from "next/link";
import { Check, Home } from "lucide-react";

export const metadata = {
  title: "Message Sent | Erevents",
  description: "Thank you for reaching out to Erevents.",
};

export default function SuccessPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 py-20">
      <div className="text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
          <Check className="h-10 w-10 text-accent" />
        </div>
        <h1 className="mt-6 font-heading text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
          Message Received
        </h1>
        <p className="mt-4 max-w-md font-body text-text-secondary">
          Thank you for reaching out to Erevents. Our team will review your
          request and get back to you within 24 hours.
        </p>
        <div className="mt-8">
          <Link href="/" className="btn-primary inline-flex items-center gap-2">
            <Home className="h-4 w-4" />
            Return Home
          </Link>
        </div>
      </div>
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/3 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/3 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
      </div>
    </main>
  );
}