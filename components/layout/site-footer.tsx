interface SiteFooterProps {
  text: string;
}

export function SiteFooter({ text }: SiteFooterProps): React.JSX.Element {
  return (
    <footer>
      <p>{text}</p>
    </footer>
  );
}
