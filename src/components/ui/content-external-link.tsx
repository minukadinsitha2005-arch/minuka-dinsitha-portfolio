/** Shared optional evidence/venture link. Future CMS inputs still need server-side validation. */
export function ContentExternalLink({ href, children, context }: {
  href?: string;
  children: string;
  context: string;
}) {
  if (!href) return null;
  let destination: URL;
  try {
    destination = new URL(href);
    if (destination.protocol !== "https:" || destination.username || destination.password) return null;
  } catch { return null; }

  return (
    <a href={destination.href} target="_blank" rel="noopener noreferrer" className="collection-card-link">
      {children}<span className="sr-only">: {context} (opens in a new tab)</span>
    </a>
  );
}
