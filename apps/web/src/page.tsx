export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background text-foreground">
      <h1 className="text-4xl font-bold">Collab Editor</h1>
      <p className="text-muted-foreground max-w-md text-center">
        Real-time AI collaborative document editor — scaffold is running.
        This page confirms Next.js, Tailwind, and the App Router are wired
        up correctly.
      </p>
    </main>
  );
}
