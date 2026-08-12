import {
  IconCategory,
  IconMapPin,
  IconClock,
  IconWind,
  IconUsers,
  IconTimeline,
  IconMap,
  IconLock,
  IconNotes,
  IconHeart,
  IconMovie,
  IconBuildingBank,
  IconBooks,
  type Icon,
} from "@tabler/icons-react";

// Shared sections (used across all themes)
import { LocationTypeSection } from "./LocationTypeSection";
import { IdentitySection } from "./IdentitySection";
import { AtmosphereSection } from "./AtmosphereSection";
import { InhabitantsSection } from "./InhabitantsSection";
import { SecretsSection } from "./SecretsSection";
import { RomanticRoleSection } from "./RomanticRoleSection";
import { SocietySection } from "./SocietySection";
import { NotesSection } from "./NotesSection";
import type { ThemeId } from "../../types/entities";
import type { ComponentType } from "react";
import type { SectionProps } from "./types";

export interface SectionConfig {
  id: string;
  label: string;
  icon: Icon;
  desc: string;
  Component: ComponentType<SectionProps>;
}

export const LOCATION_SECTIONS_BY_THEME: Record<ThemeId, SectionConfig[]> = {
  "dark-fantasy": [
    {
      id: "type",
      label: "Location Type",
      icon: IconCategory,
      desc: "What kind of place is this in the world?",
      Component: LocationTypeSection,
    },
    {
      id: "identity",
      label: "Identity",
      icon: IconMapPin,
      desc: "The role, and basic facts of this place.",
      Component: IdentitySection,
    },
    {
      id: "atmosphere",
      label: "Atmosphere",
      icon: IconWind,
      desc: "How this place feels — the sensory and emotional texture of being here.",
      Component: AtmosphereSection,
    },
    {
      id: "inhabitants",
      label: "Inhabitants",
      icon: IconUsers,
      desc: "The people or creatures who call this place home.",
      Component: InhabitantsSection,
    },
     {
      id: "secrets",
      label: "Secrets",
      icon: IconLock,
      desc: "What only you the writer know — hidden from characters and reader alike.",
      Component: SecretsSection,
    },
    {
      id: "notes",
      label: "Writer's Notes",
      icon: IconNotes,
      desc: "Your scratchpad — inspirations, open questions, things to return to.",
      Component: NotesSection,
    }
  ],
  romance: [
    {
      id: "type",
      label: "Setting Type",
      icon: IconCategory,
      desc: "What kind of place does this story unfold in?",
      Component: LocationTypeSection,
    },
    {
      id: "identity",
      label: "Identity",
      icon: IconMapPin,
      desc: "The location, and basic details of this setting.",
      Component: IdentitySection,
    },
    {
      id: "atmosphere",
      label: "Atmosphere",
      icon: IconWind,
      desc: "How this place feels — through all the senses.",
      Component: AtmosphereSection,
    },
    {
      id: "romanticRole",
      label: "Romantic Role",
      icon: IconHeart,
      desc: "What does this place mean to the love story — and to the characters within it?",
      Component: RomanticRoleSection,
    },
    {
      id: "secrets",
      label: "Secrets",
      icon: IconLock,
      desc: "What this place hides — from the characters or the reader.",
      Component: SecretsSection,
    },
    {
      id: "notes",
      label: "Writer's Notes",
      icon: IconNotes,
      desc: "Your scratchpad — vibes, questions, half-formed ideas.",
      Component: NotesSection,
    }
    
  ],
  "literary-historical": [
    {
      id: "type",
      label: "Locale Type",
      desc: "What kind of place does your story unfold within?",
      icon: IconCategory,
      Component: LocationTypeSection,
    },
    {
      id: "identity",
      label: "Identity",
      icon: IconMapPin,
      desc: "The address, and essential facts of this locale.",
      Component: IdentitySection,
    },
    {
      id: "atmosphere",
      label: "Atmosphere",
      icon: IconWind,
      desc: "The sensory and social texture of being here — what a character notices upon entering.",
      Component: AtmosphereSection,
    },
    {
      id: "society",
      label: "Society & Power",
      icon: IconUsers,
      desc: "The social structure and cultural dynamics of this place.",
      Component: SocietySection,
    },
    {
      id: "secrets",
      label: "Secrets",
      icon: IconLock,
      desc: "What this place conceals — from characters, readers, or history itself.",
      Component: SecretsSection,
    },
    {
      id: "notes",
      label: "Research Notes",
      icon: IconNotes,
      desc: "Your working archive — sources, open questions, period details to verify.",
      Component: NotesSection,
    }
  ],
};
