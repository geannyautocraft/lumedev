interface AppCardProps {
  icon: React.ReactNode;
  name: string;
  description: string;
  comingSoon?: boolean;
  comingSoonLabel?: string;
}

export default function AppCard({
  icon,
  name,
  description,
  comingSoon,
  comingSoonLabel,
}: AppCardProps) {
  return (
    <div className="group relative rounded-2xl border border-border/60 bg-bg-card p-6 transition-all duration-300 hover:border-border hover:bg-bg-card-hover hover:shadow-[0_0_30px_var(--color-accent-glow)]">
      {comingSoon && (
        <span className="absolute right-4 top-4 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          {comingSoonLabel}
        </span>
      )}
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
        {icon}
      </div>
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        {description}
      </p>
    </div>
  );
}
