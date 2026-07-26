// Category icon set — ported 1:1 from the original inline SVG markup.

export function FoodIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M6 2v7a2 2 0 002 2 2 2 0 002-2V2M8 11v11M17 2c-2 2-3 4-3 7a3 3 0 006 0V2z" />
    </svg>
  );
}
export function ShoppingIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M6 2L3 6v14a1 1 0 001 1h16a1 1 0 001-1V6l-3-4M3 6h18M8 10a4 4 0 008 0" />
    </svg>
  );
}
export function TransportIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M5 17h14M5 17a2 2 0 104 0M15 17a2 2 0 104 0M5 17V9a2 2 0 012-2h10a2 2 0 012 2v8M5 12h14" />
    </svg>
  );
}
export function BillsIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2z" />
      <path d="M9 8h6M9 12h6" />
    </svg>
  );
}
export function EntertainmentIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M9 9l6 3-6 3V9z" />
    </svg>
  );
}
export function HealthcareIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0112 6a5.5 5.5 0 019.5 6c-2.5 4.5-9.5 9-9.5 9z" />
      <path d="M9 11h6M12 8v6" />
    </svg>
  );
}
export function EducationIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M2 9l10-5 10 5-10 5-10-5z" />
      <path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
    </svg>
  );
}
export function SalaryIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}
export function InvestmentIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M3 17l6-6 4 4 8-8M21 7v6h-6" />
    </svg>
  );
}
export function OthersIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <circle cx="5" cy="12" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="19" cy="12" r="1.5" />
    </svg>
  );
}

export const CATEGORY_ICONS = {
  Food: FoodIcon,
  Shopping: ShoppingIcon,
  Transport: TransportIcon,
  Bills: BillsIcon,
  Entertainment: EntertainmentIcon,
  Healthcare: HealthcareIcon,
  Education: EducationIcon,
  Salary: SalaryIcon,
  Investment: InvestmentIcon,
  Others: OthersIcon,
};

export function CatIcon({ category, ...props }) {
  const Cmp = CATEGORY_ICONS[category] || OthersIcon;
  return <Cmp {...props} />;
}

export const CAT_COLORS = {
  Food: ["#C24C36", "var(--rose-tint)"],
  Shopping: ["#B4863E", "var(--gold-tint)"],
  Transport: ["#3E5E8C", "var(--slate-tint)"],
  Bills: ["#8A6D9C", "#EFE6F4"],
  Entertainment: ["#C24C36", "var(--rose-tint)"],
  Healthcare: ["#3E8C6E", "var(--jade-tint)"],
  Education: ["#3E5E8C", "var(--slate-tint)"],
  Salary: ["#1F6F5C", "var(--jade-tint)"],
  Investment: ["#3E5E8C", "var(--slate-tint)"],
  Others: ["#5B6B64", "var(--surface-2)"],
};

export function catColor(cat) {
  return CAT_COLORS[cat] || CAT_COLORS.Others;
}

export const DEFAULT_CATEGORIES = [
  "Food",
  "Shopping",
  "Transport",
  "Bills",
  "Entertainment",
  "Healthcare",
  "Education",
  "Salary",
  "Investment",
  "Others",
];
