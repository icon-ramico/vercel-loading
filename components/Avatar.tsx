import { avatarColor, avatarImage, displayName, initials, type Contact } from "@/lib/contacts";

/**
 * Male → male avatar, female → female avatar (assets/logo.svg, assets/logo-female.svg).
 * No gender given → colored initials, hashed from the name (design-system rule).
 */
export default function Avatar({ contact, size = 40 }: { contact: Contact; size?: number }) {
  const src = avatarImage(contact.gender);
  const style = { width: size, height: size, fontSize: Math.round(size * 0.38) };
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="avatar avatar-img" src={src} alt="" width={size} height={size} style={style} />
    );
  }
  return (
    <div className="avatar" aria-hidden title={displayName(contact)} style={{ ...style, background: avatarColor(contact) }}>
      {initials(contact)}
    </div>
  );
}
