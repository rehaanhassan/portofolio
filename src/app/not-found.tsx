import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-white px-6 pt-28">
      <div className="max-w-lg text-center">
        <p className="text-sm font-medium tracking-[0.12em] text-primary uppercase">
          404
        </p>
        <h1 className="font-heading mt-3 text-4xl text-navy md:text-5xl">
          This frame is missing
        </h1>
        <p className="mt-4 text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Button href="/" className="mt-8">
          Back home
        </Button>
      </div>
    </main>
  );
}