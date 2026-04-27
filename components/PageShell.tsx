type PageShellProps = {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
};

export function PageShell({ title, subtitle, children }: PageShellProps) {
  return (
    <div className="bg-brand-bg">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <h1 className="font-serif text-display font-bold text-brand-dark">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-4 max-w-2xl text-body text-brand-nav">{subtitle}</p>
        ) : null}
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </div>
  );
}
