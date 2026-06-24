type SectionShellProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function SectionShell({ id, className = "", children }: SectionShellProps) {
  return (
    <section id={id} className={`container-shell py-16 sm:py-20 lg:py-24 ${className}`}>
      {children}
    </section>
  );
}
