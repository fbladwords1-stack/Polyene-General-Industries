/** Shows *starred* words in the accent colour. */
export function Accent({ text, className = "accent-word" }: { text: string; className?: string }) {
  return <>{text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <span key={i} className={className}>{part}</span> : part))}</>;
}
