export function MaterialIcon({
  name,
  className = "",
  filled = false,
  size,
}: {
  name: string;
  className?: string;
  filled?: boolean;
  size?: number;
}) {
  return (
    <span
      // Decorativo: o nome do ícone é texto da fonte (ligadura) e leitor de tela leria "home",
      // "forum"... antes do rótulo. Quem precisa de nome acessível usa aria-label no botão/link.
      aria-hidden="true"
      className={`material-symbols-outlined ${className}`}
      style={{ fontVariationSettings: filled ? "'FILL' 1" : undefined, fontSize: size }}
    >
      {name}
    </span>
  );
}
