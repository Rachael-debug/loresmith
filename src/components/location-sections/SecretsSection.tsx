import { Field } from "../character-sections/Field";
import type { SectionProps } from "./types";
import { useTheme } from "../../theme/theme";
import { SECRETS_FIELDS_BY_THEME } from "./SectionsFieldByTheme";


export function SecretsSection({ draft, onChange }: SectionProps) {
  const updateSecrets = (
    key: keyof NonNullable<typeof draft.secrets>,
    value: string,
  ) => {
    onChange("secrets", { ...draft.secrets, [key]: value });
  };

  const themeId = useTheme().themeId;
 
  const fields = SECRETS_FIELDS_BY_THEME[themeId] as Array<{
    key: keyof NonNullable<typeof draft.secrets>;
    label: string;
    placeholder: string;
  }>;

  return (
    <section className="flex flex-col gap-3">
        {fields.map((field) => (
        <Field
          key={field.key}
          label={field.label}
          multiline
          placeholder={field.placeholder}
          value={draft.secrets?.[field.key] ?? ""}
          onChange={(val) => updateSecrets(field.key, val)}
        />
      ))}
      
    </section>
  );
}
