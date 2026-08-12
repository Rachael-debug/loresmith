import {
  type SectionProps
} from "./types";
import { Field } from "../character-sections/Field";

export const typeButtonClass =
  "border rounded-sm p-3 text-text-primary/90 text-sm cursor-pointer";

export function RomanticRoleSection({ draft, onChange }: SectionProps) {
    const updateRole = (
    key: keyof NonNullable<typeof draft.romanticRole>,
    value: string,
  ) => {
    onChange("romanticRole", { ...draft.romanticRole, [key]: value });
  };

 
  const typeOptions = [
  { value: 'safeHaven', label: 'Safe haven', description: 'Where they let their guard down' },
  { value: 'tensionPoint', label: 'Tension point', description: 'Where friction crackles' },
  { value: 'firstMeeting', label: 'First meeting', description: 'Where it all begins' },
  { value: 'confessionSite', label: 'Confession site', description: 'Where truth comes out' },
  { value: 'recurringAnchor', label: 'Recurring anchor', description: 'They keep coming back' },
  { value: 'climaxSetting', label: 'Climax setting', description: 'Where everything changes' },
];

  const selectedType = draft.romanticRole?.role ?? "";

  return (
    <div className="flex flex-col gap-3">
      <h5>Role in the romance</h5>
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {typeOptions.map((type) => {
          const isActive =
            selectedType === type.value 

          return (
            <div
              key={type.value}
              onClick={() => updateRole("role", type.value)}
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

      <Field
        label="What this place means to the protagonist"
        value={draft.romanticRole?.meaningToProtagonist ?? ""}
        multiline
        onChange={(v) => updateRole("meaningToProtagonist", v)}
        placeholder="How does the lead character feel about being here? What memories or emotions does it carry?"
      />

      <Field
        label="What this place means to the love interest"
        value={draft.romanticRole?.meaningToLoveInterest ?? ""}
        multiline
        onChange={(v) => updateRole("meaningToLoveInterest", v)}
        placeholder="Is their relationship to this place different? Does it reveal something about them?
"
      />

      <Field
        label="Forced proximity potential"
        value={draft.romanticRole?.forcedProximityPotential ?? ""}
        onChange={(v) => updateRole("forcedProximityPotential", v)}
        placeholder="Why would the two leads keep ending up here together?"
      />

    </div>
  );
}
