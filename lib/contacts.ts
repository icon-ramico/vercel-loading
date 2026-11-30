// Contact model, following assets/research.md §4 (vCard 4.0-inspired fields).

export type Gender = "male" | "female" | "unspecified";

export type LabeledValue = { label: string; value: string; isPrimary?: boolean };

export type Contact = {
  id: string;
  givenName: string;
  familyName?: string;
  gender: Gender;
  company?: string;
  jobTitle?: string;
  phones: LabeledValue[];
  emails: LabeledValue[];
  urls: LabeledValue[];
  address?: string;
  groups: GroupId[];
  notes?: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
};

export type GroupId = "work" | "family" | "friends";
export const GROUPS: { id: GroupId; color: string }[] = [
  { id: "work", color: "var(--avatar-4)" },
  { id: "family", color: "var(--avatar-3)" },
  { id: "friends", color: "var(--avatar-5)" },
];

/** FN: built from name, then company, email or phone. */
export function displayName(c: Contact): string {
  const name = [c.givenName, c.familyName].filter(Boolean).join(" ").trim();
  return name || c.company || c.emails[0]?.value || c.phones[0]?.value || "—";
}

export function initials(c: Contact): string {
  const parts = displayName(c).split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map((p) => [...p][0]?.toUpperCase() ?? "").join("");
}

/** Hash the display name to one of avatar-1…avatar-10 so a person keeps one color. */
export function avatarColor(c: Contact): string {
  let h = 0;
  for (const ch of displayName(c)) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return `var(--avatar-${(h % 10) + 1})`;
}

/** Avatar image chosen from the gender entered for the contact. */
export function avatarImage(gender: Gender): string | null {
  if (gender === "male") return "/avatars/male.svg";
  if (gender === "female") return "/avatars/female.svg";
  return null;
}

export function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);
}

const now = "2026-11-30T00:00:00.000Z";
const base = { createdAt: now, updatedAt: now, urls: [] as LabeledValue[] };

export const SEED: Contact[] = [
  {
    ...base, id: "1", givenName: "Ahmad", familyName: "Khalil", gender: "male",
    company: "Icon", jobTitle: "Backend Developer",
    phones: [{ label: "Mobile", value: "+962791234567", isPrimary: true }],
    emails: [{ label: "Work", value: "ahmad@icon.example", isPrimary: true }],
    urls: [{ label: "Website", value: "https://icon.example" }],
    address: "Amman, Jordan", groups: ["work"], notes: "Met at the tech meetup.", isFavorite: true,
  },
  {
    ...base, id: "2", givenName: "Aya", familyName: "Saleh", gender: "female",
    phones: [{ label: "Mobile", value: "+962790000000", isPrimary: true }],
    emails: [], groups: ["friends"], isFavorite: false,
  },
  {
    ...base, id: "3", givenName: "Lina", familyName: "Mansour", gender: "female",
    company: "Northwind", jobTitle: "Product Designer",
    phones: [], emails: [{ label: "Personal", value: "lina@example.com", isPrimary: true }],
    groups: ["work", "friends"], isFavorite: true,
  },
  {
    ...base, id: "4", givenName: "Sami", familyName: "Haddad", gender: "male",
    company: "Design Studio",
    phones: [{ label: "Work", value: "+96265000000", isPrimary: true }],
    emails: [], groups: ["family"], isFavorite: false,
  },
  {
    ...base, id: "5", givenName: "Noor", familyName: "Barakat", gender: "unspecified",
    phones: [{ label: "Home", value: "+96264111222", isPrimary: true }],
    emails: [{ label: "Personal", value: "noor@example.com" }],
    groups: [], isFavorite: false,
  },
];

const STORAGE_KEY = "contacts.v1";

export function loadContacts(): Contact[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Contact[];
  } catch {}
  return SEED;
}

export function saveContacts(list: Contact[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {}
}

/** Format an E.164 number loosely for display (+962 79 123 4567). */
export function formatPhone(e164: string): string {
  const m = e164.match(/^\+(\d{3})(\d{2})(\d{3})(\d+)$/);
  return m ? `+${m[1]} ${m[2]} ${m[3]} ${m[4]}` : e164;
}

/** Normalize a typed number to E.164-ish storage (keep leading +, digits only). */
export function normalizePhone(s: string): string {
  const t = s.trim();
  return (t.startsWith("+") ? "+" : "") + t.replace(/\D/g, "");
}
