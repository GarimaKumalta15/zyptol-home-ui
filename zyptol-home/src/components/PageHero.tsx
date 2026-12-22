import type { ReactNode } from "react";

/** Same look as the home hero, for inner pages. */
export default function PageHero({ title, text, image, children, art }: { title: string; text: string; image: string; children?: ReactNode; art?: { src: string; alt: string; wide?: boolean } }) {
  return (
    <section className="hero page" style={{ "--bg": `url(${image})` } as React.CSSProperties}>
      <div><h1>{title}</h1><p>{text}</p>{children}</div>
      {art && <div className={art.wide ? "art wide" : "art"}><img src={art.src} alt={art.alt} /></div>}
    </section>
  );
}
