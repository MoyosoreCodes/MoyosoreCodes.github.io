import { cn } from "@/lib/utils";

/**
 * One small schematic per project, drawn on a 72x44 grid.
 * Elements with class "a" take the accent colour; everything else is ink.
 */
const GLYPHS: Record<string, React.ReactNode> = {
  // Layered service files with the outbox layer picked out
  "dotnet-service-template": (
    <>
      <path d="M36 4 60 13 36 22 12 13Z" />
      <path d="M12 22 36 31 60 22" />
      <path className="a" d="M12 31 36 40 60 31" />
    </>
  ),
  // Debit and credit columns that balance
  "wallet-ledger": (
    <>
      <path d="M10 8H62M36 8V38" />
      <path d="M14 16H30M14 23H26M42 16H52M42 23H58" />
      <path className="a" d="M14 33H30M42 33H58" />
    </>
  ),
  // Captured request looping back out as a replay
  hookpilot: (
    <>
      <path d="M6 22H24M19 17 24 22 19 27" />
      <rect x="28" y="12" width="16" height="20" rx="2" />
      <path d="M32 18H40M32 23H38" />
      <path className="a" d="M48 14A10 10 0 1 1 48 30M48 30 48 24M48 30 54 31" />
    </>
  ),
  // Ranked results, best match first
  "ai-job-search": (
    <>
      <rect x="8" y="6" width="22" height="32" rx="2" />
      <path d="M13 14H25M13 20H25M13 26H21" />
      <path className="a" d="M38 12H66" />
      <path d="M38 22H58M38 32H50" />
    </>
  ),
  // Braces around typed keys
  "env-kit": (
    <>
      <path d="M22 6C14 6 18 22 10 22 18 22 14 38 22 38M50 6C58 6 54 22 62 22 54 22 58 38 50 38" />
      <path d="M27 15H33M27 29H33" />
      <path className="a" d="M37 15H45M37 29H45" />
    </>
  ),
  // Small panel floating over a window
  dotos: (
    <>
      <rect x="6" y="6" width="48" height="32" rx="2" />
      <path d="M6 13H54" />
      <rect className="a fill" x="42" y="18" width="24" height="18" rx="2" />
      <path className="a" d="M47 24H61M47 30H56" />
    </>
  ),
  // Web portal and phone kept in sync
  "school-operations-platform": (
    <>
      <rect x="6" y="8" width="34" height="24" rx="2" />
      <path d="M17 38H29M23 32V38" />
      <rect x="54" y="10" width="13" height="26" rx="2" />
      <path className="a" d="M44 18H50M44 26H50M12 15H26M12 21H20" />
    </>
  ),
  // Bill with an approval tick
  "revenue-platform": (
    <>
      <path d="M18 5H46V39L41 35 36.5 39 32 35 27.5 39 23 35 18 39Z" />
      <path d="M24 13H40M24 19H34" />
      <path className="a" d="M50 21 55 26 65 14" />
    </>
  ),
  // Bank account card issued from the provider
  "payments-account-issuing": (
    <>
      <path d="M6 16 17 8 28 16ZM9 20V31M17 20V31M25 20V31M6 35H28" />
      <path className="a" d="M31 22H37" />
      <rect x="40" y="12" width="26" height="19" rx="2" />
      <path className="a" d="M40 18H66" />
      <path d="M44 26H52" />
    </>
  ),
  // Buyers and sellers through one booking calendar
  "marketplace-backend": (
    <>
      <rect x="22" y="8" width="28" height="29" rx="2" />
      <path d="M22 16H50M29 5V11M43 5V11" />
      <path className="a" d="M30 26 34 30 42 22" />
      <circle cx="8" cy="22" r="4" />
      <circle cx="64" cy="22" r="4" />
      <path d="M12 22H22M50 22H60" />
    </>
  ),
  // Draft answer checked by a second pass
  noireiq: (
    <>
      <path d="M6 7H36V25H20L13 31V25H6Z" />
      <path d="M12 13H30M12 19H24" />
      <path className="a" d="M40 16H66V33H60V39L53 33H40ZM47 25 51 29 59 21" />
    </>
  ),
  // Voice, SMS and email into one record
  zwilt: (
    <>
      <circle cx="10" cy="8" r="4" />
      <circle cx="10" cy="22" r="4" />
      <circle cx="10" cy="36" r="4" />
      <path d="M14 8C28 8 28 22 40 22M14 22H40M14 36C28 36 28 22 40 22" />
      <rect className="a" x="42" y="11" width="24" height="22" rx="2" />
      <path className="a" d="M48 19H60M48 25H56" />
    </>
  ),
  // Map split into territories
  fract: (
    <>
      <path d="M8 12 26 6 46 11 64 6V33L46 38 26 33 8 38Z" />
      <path d="M26 6V33M46 11V38M8 25 26 20" />
      <path className="a fill" d="M26 20 46 25V38L26 33Z" />
    </>
  ),
  // Two sources through one orchestrator into a table
  "etl-systems": (
    <>
      <rect x="6" y="6" width="14" height="11" rx="1.5" />
      <rect x="6" y="27" width="14" height="11" rx="1.5" />
      <path d="M20 11.5 31 20M20 32.5 31 24M41 22H49" />
      <circle className="a" cx="36" cy="22" r="5" />
      <path d="M50 12H66V32H50ZM50 19H66M50 25.5H66M58 12V32" />
    </>
  ),
  // Availability slots with one booked
  "restaurant-reservation-api": (
    <>
      <path d="M10 8H62V36H10ZM10 17.3H62M10 26.6H62M27.3 8V36M44.6 8V36" />
      <path className="a fill" d="M27.3 17.3H44.6V26.6H27.3Z" />
    </>
  ),
  // Job states with a retry loop
  "job-processing-platform": (
    <>
      <circle cx="10" cy="26" r="5" />
      <circle cx="36" cy="26" r="5" />
      <circle cx="62" cy="26" r="5" />
      <path d="M15 26H31M41 26H57" />
      <path className="a" d="M60 18C54 5 42 5 38 17M38 17 36.5 11.5M38 17 43 14" />
    </>
  ),
  // One event broadcast to every subscriber
  "realtime-engagement-service": (
    <>
      <circle className="a fill" cx="14" cy="22" r="6" />
      <path d="M20 20 54 8M20 22H54M20 24 54 36" />
      <circle cx="58" cy="8" r="4" />
      <circle cx="58" cy="22" r="4" />
      <circle cx="58" cy="36" r="4" />
    </>
  ),
  // Repayments stepping a balance down
  lendville: (
    <>
      <path d="M10 5V38H66" />
      <path d="M17 33V11M27 33V16M37 33V21M47 33V26M57 33V30" />
      <path className="a" d="M14 7 60 26M60 26 54 27M60 26 57 21" />
    </>
  ),
};

export default function ProjectGlyph({ id, className }: { id: string; className?: string }) {
  const glyph = GLYPHS[id];
  if (!glyph) return null;
  return (
    <svg viewBox="0 0 72 44" className={cn("glyph", className)} aria-hidden focusable="false">
      {glyph}
    </svg>
  );
}
