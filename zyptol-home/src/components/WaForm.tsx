import { waLink } from "../cart";

export type Field = { name: string; type?: "text" | "area" | "select" | "checks"; options?: string[]; required?: boolean };

/** Turns the answers into a WhatsApp message. Nothing is stored or sent until the visitor presses send. */
export default function WaForm({ subject, fields }: { subject: string; fields: Field[] }) {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = fields.map((f) => [f.name, data.getAll(f.name).join(", ")]).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    open(waLink(`Hello Zyptol Home! ${subject}\n${lines.join("\n")}`), "_blank", "noopener");
  };
  return (
    <form className="waform" onSubmit={submit}>
      {fields.map((f) => f.type === "checks"
        ? <fieldset key={f.name}><legend>{f.name}</legend>{f.options!.map((o) => <label key={o}><input type="checkbox" name={f.name} value={o} /> {o}</label>)}</fieldset>
        : <label key={f.name}>{f.name}
          {f.type === "area" ? <textarea name={f.name} rows={4} required={f.required} />
            : f.type === "select" ? <select name={f.name} required={f.required}><option value="">Choose one</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
              : <input name={f.name} required={f.required} />}
        </label>)}
      <button className="btn">Continue on WhatsApp</button>
      <p className="note">WhatsApp opens with your answers filled in. Nothing is sent until you press send, and this site does not store them.</p>
    </form>
  );
}
