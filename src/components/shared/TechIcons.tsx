import { useId, type ReactNode } from 'react';

/**
 * Technology logos, drawn locally as SVG: no icon package, no network request, a few hundred bytes each.
 * Artwork follows the devicon set (MIT) for TypeScript, JavaScript, HTML5, CSS3, Python and Vite, the simple-icons set (CC0) for
 * Next.js, and plain ellipses for React. The marks belong to their owners; they are shown only to name the technologies this site's author works with.
 * Gradients get an id of their own per instance (useId), so one logo can appear many times on a page without clashing.
 */
export type TechId = 'typescript' | 'javascript' | 'html' | 'css' | 'react' | 'nextjs' | 'vite' | 'python';

/** The eight technologies, in the order the owner listed them. Brand names are not translated. */
export const TECH_IDS: readonly TechId[] = ['typescript', 'javascript', 'html', 'css', 'react', 'nextjs', 'vite', 'python'];
export const TECH_NAMES: Record<TechId, string> = {
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  html: 'HTML',
  css: 'CSS',
  react: 'React',
  nextjs: 'Next.js',
  vite: 'Vite',
  python: 'Python'
};

const BY_LABEL = new Map<string, TechId>(TECH_IDS.map((id) => [TECH_NAMES[id].toLowerCase(), id]));
/** 'Next.js' → 'nextjs'. Anything that is not one of the eight (Firebase, PWA …) has no logo and returns null. */
export const techIdForLabel = (label: string): TechId | null => BY_LABEL.get(label.trim().toLowerCase()) ?? null;

const VIEW_BOX: Record<TechId, string> = {
  typescript: '0 0 128 128',
  javascript: '0 0 128 128',
  html: '0 0 128 128',
  css: '0 0 128 128',
  react: '0 0 128 128',
  nextjs: '0 0 24 24',
  vite: '0 0 128 128',
  python: '0 0 128 128'
};

const PARTS: Record<TechId, (uid: string) => ReactNode> = {
  typescript: () => (
    <>
      <path fill="#fff" d="M22.67 47h99.67v73.67H22.67z" />
      <path fill="#3178c6" d="M1.5 63.91v62.5h125v-125H1.5zm100.73-5a15.56 15.56 0 017.82 4.5 20.58 20.58 0 013 4c0 .16-5.4 3.81-8.69 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 00-5.87-3.53c-3.79-.26-6.23 1.73-6.21 5a4.58 4.58 0 00.54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 01-9.52-.1 23 23 0 01-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 011.15-.73L82 101l3.59-2.08.75 1.11a16.78 16.78 0 004.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 00.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 01-3.43-6.25 25 25 0 01-.22-8c1.33-6.23 6-10.58 12.82-11.87a31.66 31.66 0 019.49.26zm-29.34 5.24v5.12H56.66v46.23H45.15V69.26H28.88v-5a49.19 49.19 0 01.12-5.17C29.08 59 39 59 51 59h21.83z" />
    </>
  ),
  javascript: () => (
    <>
      <path fill="#f7df1e" d="M1.408 1.408h125.184v125.185H1.408z" />
      <path fill="#323330" d="M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.83-5.176.165-.478 1.261-3.666.38-8.581zM69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.468.001-32.237z" />
    </>
  ),
  html: () => (
    <>
      <path fill="#e44d26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z" />
      <path fill="#f16529" d="M64 116.8l36.378-10.086 8.559-95.878H64z" />
      <path fill="#ebebeb" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z" />
      <path fill="#fff" d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z" />
    </>
  ),
  css: () => (
    <>
      <path fill="#1572b6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543-45.119-12.526z" />
      <path fill="#33a9dc" d="M64.001 117.062l36.559-10.136 8.601-96.354h-45.16v106.49z" />
      <path fill="#fff" d="M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711-3.4 38.114h-30.95V51.429z" />
      <path fill="#ebebeb" d="M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018v-14.39z" />
      <path fill="#fff" d="M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881H81.127z" />
      <path fill="#ebebeb" d="M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711h34.646zm-.047 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711h16.447z" />
    </>
  ),
  /* the atom is three identical ellipses and a dot; drawn as such it is ~2 KB lighter than the outlined path and looks the same */
  react: () => (
    <>
      <circle cx="64" cy="64" r="11.4" fill="#61dafb" />
      <g fill="none" stroke="#61dafb" strokeWidth="5.6">
        <ellipse cx="64" cy="64" rx="60" ry="22.6" />
        <ellipse cx="64" cy="64" rx="60" ry="22.6" transform="rotate(60 64 64)" />
        <ellipse cx="64" cy="64" rx="60" ry="22.6" transform="rotate(120 64 64)" />
      </g>
    </>
  ),
  /* Next.js is drawn in the page's own text colour (the knocked-out "N" shows the card behind it), so it reads on every theme. */
  nextjs: () => <path style={{ fill: 'var(--text)' }} d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" />,
  vite: (uid) => (
    <>
      <defs>
        <linearGradient id={`${uid}a`} x1="6" x2="235" y1="33" y2="344" gradientTransform="translate(0 .937) scale(.3122)" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#41d1ff" />
          <stop offset="1" stopColor="#bd34fe" />
        </linearGradient>
        <linearGradient id={`${uid}b`} x1="194.651" x2="236.076" y1="8.818" y2="292.989" gradientTransform="translate(0 .937) scale(.3122)" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffea83" />
          <stop offset=".083" stopColor="#ffdd35" />
          <stop offset="1" stopColor="#ffa800" />
        </linearGradient>
      </defs>
      <path fill={`url(#${uid}a)`} d="M124.766 19.52 67.324 122.238c-1.187 2.121-4.234 2.133-5.437.024L3.305 19.532c-1.313-2.302.652-5.087 3.261-4.622L64.07 25.187a3.09 3.09 0 0 0 1.11 0l56.3-10.261c2.598-.473 4.575 2.289 3.286 4.594Zm0 0" />
      <path fill={`url(#${uid}b)`} d="M91.46 1.43 48.954 9.758a1.56 1.56 0 0 0-1.258 1.437l-2.617 44.168a1.563 1.563 0 0 0 1.91 1.614l11.836-2.735a1.562 1.562 0 0 1 1.88 1.836l-3.517 17.219a1.562 1.562 0 0 0 1.985 1.805l7.308-2.223c1.133-.344 2.223.652 1.985 1.812l-5.59 27.047c-.348 1.692 1.902 2.614 2.84 1.164l.625-.968 34.64-69.13c.582-1.16-.421-2.48-1.69-2.234l-12.185 2.352a1.558 1.558 0 0 1-1.793-1.965l7.95-27.562A1.56 1.56 0 0 0 91.46 1.43Zm0 0" />
    </>
  ),
  python: () => (
    <>
      <path fill="#3776ab" transform="translate(0 10.26)" d="M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721z" />
      <path fill="#ffd43b" transform="translate(0 10.26)" d="M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692z" />
    </>
  )
};

/**
 * One logo. Give it a `title` when it stands alone and must be announced; leave it out when the name is written next to it
 * (the usual case), so a screen reader reads each technology once and the decorative copy is skipped.
 */
export function TechLogo({ id, size = 32, title, className }: { id: TechId; size?: number | string; title?: string; className?: string }) {
  const uid = useId();
  return (
    <svg className={className} width={size} height={size} viewBox={VIEW_BOX[id]} focusable="false" {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}>
      {PARTS[id](uid)}
    </svg>
  );
}
