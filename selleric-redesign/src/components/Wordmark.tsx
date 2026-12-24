/** Logotipo dibujado a medida: las E son tres barras sin asta. */
const E = 'M0 0h56v19H0zM0 40.5h56v19H0zM0 81h56v19H0z';
const L = 'M0 0h21v81h31v19H0z';
const R = 'M0 0h37c19 0 30 12 30 30 0 14-7 24-18 28l20 42H46L29 61h-8v39H0zM21 19v24h15c7 0 11-5 11-12s-4-12-11-12z';
const I = 'M0 0h21v100H0z';

export function Wordmark({ title = 'Selleric' }: { title?: string }) {
  return (
    <svg className="wordmark" viewBox="0 0 584 100" role="img" aria-label={title}>
      <g fill="currentColor" fillRule="evenodd">
        <path transform="translate(0 0)" fill="none" stroke="currentColor" strokeWidth="19"
          d="M60 17C53 12 45 9.5 35 9.5 20 9.5 11 17 11 28c0 12 10 17 24 21 17 4.5 27 10 27 23 0 12-11 18.500-26 18.500-12 0-22-3.500-30-10" />
        <path transform="translate(85 0)" d={E} />
        <path transform="translate(155 0)" d={L} />
        <path transform="translate(216 0)" d={L} />
        <path transform="translate(279 0)" d={E} />
        <path transform="translate(353 0)" d={R} />
        <path transform="translate(437 0)" d={I} />
        <path transform="translate(472 0)" fill="none" stroke="currentColor" strokeWidth="19"
          d="M73 23C65 14 55 9.500 45 9.500 24 9.500 10 27 10 50s14 40.500 35 40.500c10 0 20-4.500 28-13.500" />
      </g>
      <rect className="wordmark__dot" x="565" y="81" width="19" height="19" />
    </svg>
  );
}
