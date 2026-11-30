export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <header>
      <h1 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">{title}</h1>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">{description}</p>
    </header>
  );
}
