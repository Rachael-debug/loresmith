import {
  type SectionProps
} from "./types";
import { Field } from "../character-sections/Field";

export const typeButtonClass =
  "border rounded-sm p-3 text-text-primary/90 text-sm cursor-pointer";

export function SocietySection({ draft, onChange }: SectionProps) {
    const updateSociety = (
    key: keyof NonNullable<typeof draft.society>,
    value: string,
  ) => {
    onChange("society", { ...draft.society, [key]: value });
  };

 
  const typeOptions = [
  { value: 'aristocracy', label: 'Aristocracy', description: 'Titled, landed gentry' },
  { value: 'upper middle', label: 'Upper middle', description: 'Professionals, merchants' },
  { value: 'middle class', label: 'Middle class', description: 'Clerks, tradespeople' },
  { value: 'working class', label: 'Working class', description: 'Labourers, servants' },
  { value: 'criminal', label: 'Criminal', description: 'Outside formal society' },
  { value: 'mixed', label: 'Mixed / contested', description: 'Outside formal society' },
];

  const selectedType = draft.society?.period ?? "";

  return (
    <div className="flex flex-col gap-3">
      <h5>Social class of this place</h5>
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {typeOptions.map((type) => {
          const isActive =
            selectedType === type.value 

          return (
            <div
              key={type.value}
              onClick={() => updateSociety("period", type.value)}
              className={`${typeButtonClass} ${isActive ? "bg-bg-surface-alt border-accent-primary text-accent-primary" : "bg-bg-card border-border"}`}
            >
              <h4>{type.label}</h4>
              <p className="italic text-[10px] text-text-secondary">
                {type.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Field
        label="Typical visitor / patron"
        value={draft.society?.typicalVisitor ?? ""}
        onChange={(v) => updateSociety("typicalVisitor", v)}
        placeholder="Who would be seen here?"
      />

      <Field
        label="Who is excluded"
        value={draft.society?.whoIsExcluded ?? ""}
        onChange={(v) => updateSociety("whoIsExcluded", v)}
        placeholder="Who could not enter, legally or socially?"
      />
      </div>

      <Field
        label="Power structure"
        value={draft.society?.powerStructure ?? ""}
        multiline
        onChange={(v) => updateSociety("powerStructure", v)}
        placeholder="Who runs this place? Formally and informally — whose word carries weight?"
      />

      <Field
        label="Unspoken rules"
        value={draft.society?.unspokenRules ?? ""}
        multiline
        onChange={(v) => updateSociety("unspokenRules", v)}
        placeholder="What are the codes of conduct, unwritten hierarchies, or social dangers of this place?"
      />

    </div>
  );
}
