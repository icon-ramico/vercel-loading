"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Avatar from "./Avatar";
import {
  GROUPS, displayName, formatPhone, loadContacts, newId, normalizePhone, saveContacts,
  type Contact, type Gender, type GroupId,
} from "@/lib/contacts";
import { DICTS, type Dict, type Lang } from "@/lib/i18n";

type Filter = "all" | "fav" | GroupId;

export default function ContactsApp() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState(false);
  const [editing, setEditing] = useState<Contact | "new" | null>(null);
  const t = DICTS[lang];

  useEffect(() => {
    const list = loadContacts();
    setContacts(list);
    setSelectedId(list[0]?.id ?? null);
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) saveContacts(contacts);
  }, [contacts, loaded]);
  useEffect(() => {
    const h = document.documentElement;
    h.lang = lang;
    h.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "";
  }, [dark]);

  const collator = useMemo(() => new Intl.Collator(lang, { sensitivity: "base" }), [lang]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return contacts
      .filter((c) => (filter === "all" ? true : filter === "fav" ? c.isFavorite : c.groups.includes(filter)))
      .filter((c) => {
        if (!q) return true;
        const hay = [displayName(c), c.company, c.jobTitle, ...c.phones.map((p) => p.value), ...c.emails.map((e) => e.value)]
          .filter(Boolean).join(" ").toLowerCase();
        return hay.includes(q) || (q.replace(/\D/g, "") !== "" && hay.replace(/\s/g, "").includes(q.replace(/\D/g, "")));
      })
      .sort((a, b) => collator.compare(displayName(a), displayName(b)));
  }, [contacts, filter, query, collator]);

  const sections = useMemo(() => {
    const map = new Map<string, Contact[]>();
    for (const c of visible) {
      const letter = ([...displayName(c)][0] ?? "#").toUpperCase();
      map.set(letter, [...(map.get(letter) ?? []), c]);
    }
    return [...map.entries()];
  }, [visible]);

  const selected = contacts.find((c) => c.id === selectedId) ?? null;
  const count = (f: Filter) =>
    contacts.filter((c) => (f === "all" ? true : f === "fav" ? c.isFavorite : c.groups.includes(f))).length;

  const upsert = (c: Contact) => {
    setContacts((list) => (list.some((x) => x.id === c.id) ? list.map((x) => (x.id === c.id ? c : x)) : [...list, c]));
    setSelectedId(c.id);
    setEditing(null);
  };
  const remove = (id: string) => {
    if (!confirm(t.confirmDel)) return;
    setContacts((list) => list.filter((c) => c.id !== id));
    setSelectedId(null);
  };
  const toggleFav = (id: string) =>
    setContacts((list) => list.map((c) => (c.id === id ? { ...c, isFavorite: !c.isFavorite, updatedAt: new Date().toISOString() } : c)));

  return (
    <div className="app">
      <header className="topbar">
        <Link href="/" className="brand" aria-label={t.back}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={36} height={36} />
          <h1>{t.title}</h1>
        </Link>
        <input className="search" type="search" placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} aria-label={t.search} />
        <button className="btn ghost" onClick={() => setLang(lang === "en" ? "ar" : "en")}>{lang === "en" ? "العربية" : "English"}</button>
        <button className="btn ghost" onClick={() => setDark(!dark)} aria-label="Toggle dark mode">◐</button>
        <button className="btn" onClick={() => setEditing("new")}>{t.new}</button>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <FilterLink active={filter === "all"} onClick={() => setFilter("all")} label={t.all} n={count("all")} />
          <FilterLink active={filter === "fav"} onClick={() => setFilter("fav")} label={<><span className="star">★</span> {t.fav}</>} n={count("fav")} />
          <div className="letter">{t.groups}</div>
          {GROUPS.map((g) => (
            <FilterLink key={g.id} active={filter === g.id} onClick={() => setFilter(g.id)}
              label={<><span className="dot" style={{ background: g.color }} />{t[g.id]}</>} n={count(g.id)} />
          ))}
        </aside>

        <section className="list" aria-label={t.all}>
          {loaded && visible.length === 0 && <p className="muted pad">{t.empty}</p>}
          {sections.map(([letter, items]) => (
            <div key={letter}>
              <div className="letter">{letter}</div>
              {items.map((c) => (
                <button key={c.id} className={`row${c.id === selectedId ? " sel" : ""}`} onClick={() => setSelectedId(c.id)}>
                  <Avatar contact={c} />
                  <div className="row-text">
                    <div><bdi>{displayName(c)}</bdi> {c.isFavorite && <span className="star" aria-label={t.fav}>★</span>}</div>
                    <div className="muted">
                      {c.company ? [c.company, c.jobTitle].filter(Boolean).join(" · ")
                        : c.phones[0] ? <span dir="ltr">{formatPhone(c.phones[0].value)}</span>
                        : c.emails[0]?.value}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </section>

        <section className="detail">
          {selected ? (
            <Detail c={selected} t={t} onEdit={() => setEditing(selected)} onDelete={() => remove(selected.id)} onFav={() => toggleFav(selected.id)} />
          ) : (
            <p className="muted pad">{t.pick}</p>
          )}
        </section>
      </div>

      {editing && (
        <ContactDialog t={t} initial={editing === "new" ? null : editing} onCancel={() => setEditing(null)} onSave={upsert} />
      )}
    </div>
  );
}

function FilterLink({ active, onClick, label, n }: { active: boolean; onClick: () => void; label: React.ReactNode; n: number }) {
  return (
    <button className={`side-link${active ? " active" : ""}`} onClick={onClick} aria-pressed={active}>
      <span>{label}</span>
      <span className="muted">{n}</span>
    </button>
  );
}

function Detail({ c, t, onEdit, onDelete, onFav }: { c: Contact; t: Dict; onEdit: () => void; onDelete: () => void; onFav: () => void }) {
  const lbl = (s: string) => (t as Record<string, string>)[s] ?? s;
  return (
    <div>
      <div className="card-head">
        <Avatar contact={c} size={96} />
        <h2><bdi>{displayName(c)}</bdi></h2>
        <div className="muted">{[c.jobTitle, c.company].filter(Boolean).join(" · ")}</div>
        <div className="card-actions">
          <button className="btn ghost" onClick={onFav} aria-pressed={c.isFavorite}>
            <span className={c.isFavorite ? "star" : ""}>{c.isFavorite ? t.favOn : t.favOff}</span>
          </button>
          <button className="btn ghost" onClick={onEdit}>{t.edit}</button>
          <button className="btn ghost danger" onClick={onDelete}>{t.del}</button>
        </div>
      </div>
      {c.phones.map((p, i) => (
        <div className="field" key={`p${i}`}>
          <label>{lbl(p.label)}</label>
          <a href={`tel:${p.value}`} dir="ltr">{formatPhone(p.value)}</a>
        </div>
      ))}
      {c.emails.map((e, i) => (
        <div className="field with-icon" key={`e${i}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/icon-email.svg" alt="" width={28} height={28} />
          <div><label>{lbl(e.label)} · {t.email}</label><a href={`mailto:${e.value}`}>{e.value}</a></div>
        </div>
      ))}
      {c.urls.map((u, i) => (
        <div className="field with-icon" key={`u${i}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={u.label === "Social" ? "/icons/icon-social.svg" : "/icons/icon-web.svg"} alt="" width={28} height={28} />
          <div><label>{lbl(u.label)}</label><a href={u.value} target="_blank" rel="noreferrer" dir="ltr">{u.value.replace(/^https?:\/\//, "")}</a></div>
        </div>
      ))}
      {c.address && <div className="field"><label>{t.address}</label>{c.address}</div>}
      {c.groups.length > 0 && (
        <div className="field">
          <label>{t.groups}</label>
          {c.groups.map((g) => (
            <span key={g} className="chip"><span className="dot" style={{ background: GROUPS.find((x) => x.id === g)!.color }} />{t[g]}</span>
          ))}
        </div>
      )}
      {c.notes && <div className="field"><label>{t.notes}</label>{c.notes}</div>}
    </div>
  );
}

function ContactDialog({ t, initial, onCancel, onSave }: { t: Dict; initial: Contact | null; onCancel: () => void; onSave: (c: Contact) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const firstRef = useRef<HTMLInputElement>(null);
  const [given, setGiven] = useState(initial?.givenName ?? "");
  const [family, setFamily] = useState(initial?.familyName ?? "");
  const [gender, setGender] = useState<Gender>(initial?.gender ?? "unspecified");
  const [company, setCompany] = useState(initial?.company ?? "");
  const [job, setJob] = useState(initial?.jobTitle ?? "");
  const [phoneLabel, setPhoneLabel] = useState(initial?.phones[0]?.label ?? "Mobile");
  const [phone, setPhone] = useState(initial?.phones[0]?.value ?? "");
  const [emailLabel, setEmailLabel] = useState(initial?.emails[0]?.label ?? "Personal");
  const [email, setEmail] = useState(initial?.emails[0]?.value ?? "");
  const [url, setUrl] = useState(initial?.urls[0]?.value ?? "");
  const [address, setAddress] = useState(initial?.address ?? "");
  const [groups, setGroups] = useState<GroupId[]>(initial?.groups ?? []);
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [error, setError] = useState(false);

  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    firstRef.current?.focus();
    return () => d.close();
  }, []);

  const now = new Date().toISOString();
  const draft: Contact = {
    id: initial?.id ?? newId(),
    givenName: given.trim(),
    familyName: family.trim() || undefined,
    gender,
    company: company.trim() || undefined,
    jobTitle: job.trim() || undefined,
    phones: phone.trim() ? [{ label: phoneLabel, value: normalizePhone(phone), isPrimary: true }, ...(initial?.phones.slice(1) ?? [])] : initial?.phones.slice(1) ?? [],
    emails: email.trim() ? [{ label: emailLabel, value: email.trim(), isPrimary: true }, ...(initial?.emails.slice(1) ?? [])] : initial?.emails.slice(1) ?? [],
    urls: url.trim() ? [{ label: initial?.urls[0]?.label ?? "Website", value: /^https?:\/\//.test(url.trim()) ? url.trim() : `https://${url.trim()}` }] : [],
    address: address.trim() || undefined,
    groups,
    notes: notes.trim() || undefined,
    isFavorite: initial?.isFavorite ?? false,
    createdAt: initial?.createdAt ?? now,
    updatedAt: now,
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.givenName || (draft.phones.length === 0 && draft.emails.length === 0)) {
      setError(true);
      return;
    }
    onSave(draft);
  };

  return (
    <dialog ref={ref} onCancel={(e) => { e.preventDefault(); onCancel(); }}>
      <form onSubmit={submit}>
        <div className="dlg-head">
          <Avatar contact={draft} size={64} />
          <h2>{initial ? t.editTitle : t.newTitle}</h2>
        </div>

        <fieldset className="gender">
          <legend>{t.gender}</legend>
          {(["male", "female", "unspecified"] as Gender[]).map((g) => (
            <label key={g} className={gender === g ? "on" : ""}>
              <input type="radio" name="gender" value={g} checked={gender === g} onChange={() => setGender(g)} />
              {t[g]}
            </label>
          ))}
        </fieldset>

        <div className="grid2">
          <label><span className="req">{t.first}</span><input value={given} onChange={(e) => setGiven(e.target.value)} ref={firstRef} /></label>
          <label><span>{t.last}</span><input value={family} onChange={(e) => setFamily(e.target.value)} /></label>
          <label><span>{t.company}</span><input value={company} onChange={(e) => setCompany(e.target.value)} /></label>
          <label><span>{t.job}</span><input value={job} onChange={(e) => setJob(e.target.value)} /></label>
        </div>
        <div className="multi">
          <select value={phoneLabel} onChange={(e) => setPhoneLabel(e.target.value)} aria-label={t.phone}>
            {["Mobile", "Work", "Home"].map((l) => <option key={l} value={l}>{(t as Record<string, string>)[l]}</option>)}
          </select>
          <input type="tel" dir="ltr" placeholder="+962…" value={phone} onChange={(e) => setPhone(e.target.value)} aria-label={t.phone} />
        </div>
        <div className="multi">
          <select value={emailLabel} onChange={(e) => setEmailLabel(e.target.value)} aria-label={t.email}>
            {["Personal", "Work"].map((l) => <option key={l} value={l}>{(t as Record<string, string>)[l]}</option>)}
          </select>
          <input type="email" dir="ltr" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-label={t.email} />
        </div>
        <label className="block"><span>{t.web}</span><input dir="ltr" placeholder="example.com" value={url} onChange={(e) => setUrl(e.target.value)} /></label>
        <label className="block"><span>{t.address}</span><input value={address} onChange={(e) => setAddress(e.target.value)} /></label>
        <fieldset className="groups-pick">
          <legend>{t.groups}</legend>
          {GROUPS.map((g) => (
            <label key={g.id} className="chip">
              <input type="checkbox" checked={groups.includes(g.id)}
                onChange={(e) => setGroups((s) => (e.target.checked ? [...s, g.id] : s.filter((x) => x !== g.id)))} />
              <span className="dot" style={{ background: g.color }} />{t[g.id]}
            </label>
          ))}
        </fieldset>
        <label className="block"><span>{t.notes}</span><textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
        <p className={error ? "error" : "muted"}>{error ? t.reqError : t.reqNote}</p>
        <div className="dlg-actions">
          <button type="button" className="btn ghost" onClick={onCancel}>{t.cancel}</button>
          <button type="submit" className="btn">{t.save}</button>
        </div>
      </form>
    </dialog>
  );
}
