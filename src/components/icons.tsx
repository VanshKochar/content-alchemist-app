import type { SVGProps } from 'react';

export function AlchemyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M10 2v8" />
      <path d="M10 10l-6 6" />
      <path d="M10 10l6 6" />
      <path d="M16.5 20.5 12 23l-4.5-2.5" />
      <path d="m7.5 14.5-5-5" />
      <path d="m16.5 14.5 5-5" />
      <path d="M12 23V10" />
    </svg>
  );
}

export function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.25 12.969c-2.079 1.15-4.158 2.299-6.237 3.449A1.5 1.5 0 019 15.09V8.909a1.5 1.5 0 012.25-.97L17.25 11.03a1.5 1.5 0 010 2.938z" fill="#FF0000"/>
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      {...props}
    >
      <defs>
        <radialGradient id="insta-gradient" cx="0.3" cy="1.2" r="1">
          <stop offset="0" stopColor="#FFD600"/>
          <stop offset="0.4" stopColor="#FF007A"/>
          <stop offset="0.9" stopColor="#833AB4"/>
        </radialGradient>
      </defs>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" fill="url(#insta-gradient)" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="#fff" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" stroke="#fff" strokeWidth="2" strokeLinecap='round'/>
    </svg>
  );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
        <rect width="24" height="24" rx="4" fill="black"/>
        <path d="M18 6 6 18" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="m6 6 12 12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
        <rect width="24" height="24" rx="2" fill="#0077B5"/>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" fill="white"/>
        <rect width="4" height="12" x="2" y="9" fill="white"/>
        <circle cx="4" cy="4" r="2" fill="white"/>
    </svg>
  );
}