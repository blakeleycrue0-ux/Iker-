/** Titular partido en líneas con máscara para el revelado tipográfico. */
export function Lines({ lines }: { lines: React.ReactNode[] }) {
  return <>{lines.map((l, i) => <span className="line" key={i}><span>{l} </span></span>)}</>;
}
