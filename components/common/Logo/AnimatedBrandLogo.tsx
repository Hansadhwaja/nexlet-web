import Link from "next/link"

import { companyConfig } from "@/config/company"

import "./animated-brand-logo.css"

const AnimatedBrandLogo = () => {
  const { company, routes } = companyConfig

  return (
    <Link
      href={routes.home}
      className="animated-brand-logo"
      aria-label={`${company.name} home`}
    >
      <svg
        className="animated-brand-logo__icon"
        viewBox="0 0 64 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Top handle */}
        <path
          className="tiffin-handle"
          d="M24 10V7.5C24 4.5 26.5 2 29.5 2H34.5C37.5 2 40 4.5 40 7.5V10"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Top container */}
        <g className="tiffin-tier tiffin-tier--top">
          <path
            d="M9 15C9 11.7 19.3 9 32 9C44.7 9 55 11.7 55 15V27C55 31 44.7 34 32 34C19.3 34 9 31 9 27V15Z"
            fill="currentColor"
          />
          <ellipse
            cx="32"
            cy="15"
            rx="23"
            ry="6"
            fill="var(--background)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M9 27C9 31 19.3 34 32 34C44.7 34 55 31 55 27"
            stroke="var(--background)"
            strokeWidth="1.5"
          />
        </g>

        {/* Middle container */}
        <g className="tiffin-tier tiffin-tier--middle">
          <path
            d="M9 35C9 31.5 19.3 29 32 29C44.7 29 55 31.5 55 35V47C55 51 44.7 54 32 54C19.3 54 9 51 9 47V35Z"
            fill="currentColor"
          />
          <path
            d="M9 35C9 39 19.3 42 32 42C44.7 42 55 39 55 35"
            stroke="var(--background)"
            strokeWidth="1.8"
          />
          <path
            d="M9 47C9 51 19.3 54 32 54C44.7 54 55 51 55 47"
            stroke="var(--background)"
            strokeWidth="1.5"
          />
        </g>

        {/* Bottom container */}
        <g className="tiffin-tier tiffin-tier--bottom">
          <path
            d="M9 55C9 51.5 19.3 49 32 49C44.7 49 55 51.5 55 55V63C55 67 44.7 70 32 70C19.3 70 9 67 9 63V55Z"
            fill="currentColor"
          />
          <path
            d="M9 55C9 59 19.3 62 32 62C44.7 62 55 59 55 55"
            stroke="var(--background)"
            strokeWidth="1.8"
          />
        </g>

        {/* Saffron clasps */}
        <g className="tiffin-clasps">
          <rect x="5" y="20" width="5" height="10" rx="2" fill="var(--accent)" />
          <rect x="54" y="20" width="5" height="10" rx="2" fill="var(--accent)" />

          <rect x="5" y="39" width="5" height="10" rx="2" fill="var(--accent)" />
          <rect x="54" y="39" width="5" height="10" rx="2" fill="var(--accent)" />

          <rect x="5" y="57" width="5" height="10" rx="2" fill="var(--accent)" />
          <rect x="54" y="57" width="5" height="10" rx="2" fill="var(--accent)" />
        </g>
      </svg>

      <span className="animated-brand-logo__wordmark">
        {company.name}
        <span className="animated-brand-logo__dot">.</span>
      </span>
    </Link>
  )
}

export default AnimatedBrandLogo