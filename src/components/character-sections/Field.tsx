import { RichTextEditor } from '../editor/RichTextEditor';

/**
 * Labelled text entry used by the character and location sections.
 *
 * - `variant="default"`: label above a bordered input (or a textarea with
 *   `multiline`, or the rich-text editor with `richtext`), with an optional hint.
 * - `variant="boxed"`: the label and an italic, borderless input sit together
 *   inside one bordered box. Single-line only.
 */
export function Field({ label, value, onChange, placeholder, multiline, richtext, hint, variant = 'default' }: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  richtext?: boolean;
  hint?: string;
  variant?: 'default' | 'boxed';
}) {
  if (variant === 'boxed') {
    return (
      <label className="flex flex-col gap-1 rounded-sm border border-border focus:outline-1 focus:outline-accent-primary bg-bg-surface px-3 py-2.5">
        <span className="text-[10px] uppercase tracking-widest text-text-secondary">{label}</span>
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="rounded-sm focus:outline-0 text-text-primary text-sm italic" />
      </label>
    );
  }

  const className = 'rounded-sm border border-border focus:outline-1 focus:outline-accent-primary bg-bg-surface px-2 py-2 text-text-primary text-sm';
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[10px] uppercase tracking-widest text-text-secondary">{label}</span>
      {multiline ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={3} className={className} />
      ) : richtext ? (<RichTextEditor content={value} onChange={onChange} />) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={className} />
      )}
      <span className="italic text-[10px] text-text-secondary">{hint}</span>
    </label>
  );
}
