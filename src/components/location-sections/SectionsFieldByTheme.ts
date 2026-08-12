import type { ThemeId } from "../../types/entities";
// identityFieldsByTheme.ts
export interface Field {
  key: keyof Location | string;   // maps to your Location type
  label: string;
  placeholder?: string;               // the helper text under the field
  hint?: string;
  optional?: boolean;
  type?: 'text' | 'textarea';
}

// AtmosphereFieldsByTheme
export const ATMOSPHERE_FIELDS_BY_THEME: Record<ThemeId, Field[]> = {
  'dark-fantasy': [
    { key: 'climate', label: 'Climate / weather', placeholder:"e.g. Perpetual ash-fall…" },
    { key: 'lightQuality', label: 'Light quality', placeholder:"e.g. Dim, ochre-tinged…"},
    { key: 'dominantSound', label: 'Dominant sound', placeholder:"e.g. Distant forge hammers…" },
    { key: 'dominantSmell', label: 'Notable smell', placeholder:"e.g. Sulphur and cold stone…"},
    { key: 'mood', label: 'Mood / feeling', placeholder:"e.g. Oppressive, watchful…" },
    { key: 'dangerLevel', label: 'Danger level', placeholder:"e.g. High, Extreme…" },
  ],

  romance: [
    { key: 'lightQuality', label: 'Light quality', placeholder:"e.g. Golden afternoon, dim lamplight…"},
    { key: 'dominantSound', label: 'Sound', placeholder:"e.g. Distant music, quiet hum…" },
    { key: 'dominantSmell', label: 'Dominant scent', placeholder:"e.g. Sulphur and cold stone…"},
     { key: 'temperature', label: 'Temperature', placeholder:"e.g. Warm and close, airy…" },
    { key: 'season', label: 'Season best suited to', placeholder:"e.g. Autumn, late summer…" },
    { key: 'timeOfDay', label: 'Time of day', placeholder:"e.g. Dusk, early morning…" },
  ],

  'literary-historical': [
    { key: 'architecture', label: 'Architecture style', placeholder:"e.g. Georgian townhouse, Gothic revival…" },
    { key: 'interior', label: 'Interior / décor', placeholder:"e.g. Dark mahogany, gaslit, overfurnished…"},
    { key: 'dominantSound', label: 'Sound', placeholder:"e.g. Murmured conversation, distant traffic…" },
    { key: 'dominantSmell', label: 'Dominant smell', placeholder:"e.g. Coal smoke, beeswax, damp wool…"},
     { key: 'lightQuality', label: 'Light quality', placeholder:"e.g. Gaslight, candlelit, grey northern light…"},
    { key: 'season', label: 'Season / weather', placeholder:"e.g. London fog, winter damp…" },
  ],
};


// identityFieldsByTheme
export interface IdentityRow {
  columns: 1 | 2 | 3;
  fields: Field[];
}

export const IDENTITY_ROWS_BY_THEME: Record<ThemeId, IdentityRow[]> = {
  'dark-fantasy': [
    {
      columns: 2,
      fields: [
        { key: 'aliases', label: 'Aliases / old names', placeholder: "e.g. Vel'Karath, The Old City…", optional: true },
        { key: 'region', label: 'Region / territory', placeholder: 'Where in the world?' },
      ],
    },
    {
      columns: 3,
      fields: [
        { key: 'population', label: 'Population', placeholder: 'e.g. ~340,000' },
        { key: 'ownedBy', label: 'Ruled by', placeholder: 'e.g. Council, Guild…' },
        { key: 'status', label: 'Status', placeholder: 'e.g. Active, Ruined…' },
      ],
    },
  ],

  romance: [
    {
      columns: 2,
      fields: [
        { key: 'region', label: 'Town / city', placeholder: 'e.g. Halverton, London…' },
        { key: 'era', label: 'Era / period', placeholder: 'e.g. Contemporary, Regency…' },
      ],
    },
    {
      columns: 2,
      fields: [
        { key: 'ownedBy', label: 'Owned / run by', placeholder: 'e.g. Elara Sinclair…' },
        { key: 'neighbourhood', label: 'Neighbourhood / area', placeholder: 'e.g. Halverton high street…' },
      ],
    },
  ],

  'literary-historical': [
    {
      columns: 2,
      fields: [
        { key: 'address', label: 'Street address', placeholder: 'e.g. 14 Grosvenor Square…' },
        { key: 'region', label: 'City / region', placeholder: 'e.g. London, Edinburgh…' },
      ],
    },
    {
      columns: 3,
      fields: [
        { key: 'ownedBy', label: 'Ownership', placeholder: 'Who owns it?' },
        { key: 'status', label: 'Status', placeholder: 'e.g. Active, Abandoned…' },
        { key: 'accessRules', label: 'Access', placeholder: 'e.g. Members only…' },
      ],
    },
  ],
};


// SecretsFieldsByTheme
export const SECRETS_FIELDS_BY_THEME: Record<ThemeId, Field[]> = {
  'dark-fantasy': [
    { key: 'hiddenTruth', label: 'Hidden Truth', placeholder:"What is really happening here beneath the surface?" },
    { key: 'secretEntrance', label: 'Secret entrance or passage', placeholder:"Is there a hidden way in or out?"},
    { key: 'whatLiesBeneath', label: 'What lies beneath', placeholder:"Tunnels, vaults, buried ruins…" },
    { key: 'plannedReveal', label: 'Planned reveal', placeholder:"When and how will the truth about this place be uncovered in the story?"},
  ],

  romance: [
    { key: 'hiddenTruth', label: 'Hidden Significance', placeholder:"Does this place mean something the character hasn't admitted yet? A memory, a connection?"},
    { key: 'whatLiesBeneath', label: 'What happened here before', placeholder:"Any history that casts a shadow on the present…" },
    { key: 'plannedReveal', label: 'The reveal', placeholder:"When and how will the truth about this place surface in the story?"},
  ],

  'literary-historical': [
    { key: 'hiddenTruth', label: 'Hidden function', placeholder:"Does this place serve a secret purpose beneath its public face?" },
    { key: 'secretEntrance', label: 'Concealed entrance or room', placeholder:"A servant's passage, a locked study, a back room…"},
    { key: 'whatLiesBeneath', label: 'What the records dont show', placeholder:"What has been deliberately obscured from the official or historical record?" },
    { key: 'plannedReveal', label: 'The moment of revelation', placeholder:"When and how does the truth about this place surface in the narrative?"},
  ],
};