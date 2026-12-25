
import Link from "next/link"

import { companyConfig } from "@/config/company"

import "./animated-brand-logo.css"

export default function AnimatedBrandLogo() {
  const { company, routes } = companyConfig

  return (
    <Link
      href={routes.home}
      className="animated-brand-logo"
      aria-label={`${company.name} home`}
    >
      <svg
        className="animated-brand-logo__icon"
        viewBox="0 0 68 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Student nodes */}
        <circle
          className="nexlet-node nexlet-node--left"
          cx="23"
          cy="11"
          r="6"
        />

        <circle
          className="nexlet-node nexlet-node--right"
          cx="45"
          cy="11"
          r="6"
        />

        {/* Interconnected learning paths */}
        <path
          className="nexlet-path nexlet-path--left"
          d="M5 23C17 23 19 32 27 38C31 41 37 41 41 36C47 29 50 23 63 23"
        />

        <path
          className="nexlet-path nexlet-path--right"
          d="M5 45C17 45 20 36 27 31C32 27 37 27 42 32C49 39 51 45 63 45"
        />

        {/* Center connection */}
        <circle
          className="nexlet-center-node"
          cx="34"
          cy="34"
          r="3"
        />
      </svg>

      <span className="animated-brand-logo__wordmark">
        <span className="animated-brand-logo__wordmark-main">
          {company.name}
        </span>
      </span>
    </Link>
  )
}
