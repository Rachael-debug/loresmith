import { useRef, useState, type ComponentType } from "react";
import { useNavigate } from "react-router-dom";
import { IconChevronLeft, type Icon } from "@tabler/icons-react";
import { useTheme } from "../theme/theme";
import { useWorldStore } from "../store/worldStore";
import { useCurrentWorldId } from "../shared/hooks/useCurrentWorldId";
import { MobileNavigationTrigger } from "./WorldNav";

export interface EditorSection<P> {
  id: string;
  label: string;
  icon: Icon;
  /** Optional one-line description shown under the section heading. */
  desc?: string;
  Component: ComponentType<P>;
}

/**
 * The shared shell for the character and location editors: header with the
 * mobile nav trigger and back link, the section sidebar, the name input,
 * "section X of Y", the active section, and Save / Prev / Next.
 *
 * The page owns the draft and the save logic; the shell owns which section is
 * showing. `sectionProps` is passed straight to the active section component.
 */
export function EntityEditor<P extends object>({
  entityLabel,
  listPath,
  isEditing,
  name,
  onNameChange,
  sections,
  sectionProps,
  onSave,
}: {
  /** Singular label used in the header, e.g. "Character". */
  entityLabel: string;
  /** Path segment of the list page under /world/:worldId, e.g. "characters". */
  listPath: "characters" | "locations";
  isEditing: boolean;
  name: string;
  onNameChange: (name: string) => void;
  sections: EditorSection<P>[];
  sectionProps: P;
  onSave: () => void;
}) {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const currentWorldId = useCurrentWorldId();
  const currentWorld = useWorldStore(
    (s) => s.worlds.find((w) => w.id === currentWorldId) ?? null,
  );
  const [activeSectionId, setActiveSectionId] = useState(sections[0].id);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const activeSection =
    sections.find((s) => s.id === activeSectionId) ?? sections[0];
  const ActiveComponent = activeSection.Component;
  const currentSectionIndex = sections.findIndex(
    (s) => s.id === activeSectionId,
  );
  const sectionNumber = currentSectionIndex >= 0 ? currentSectionIndex + 1 : 1;

  function goToSection(index: number) {
    setActiveSectionId(sections[index].id);
    if (contentRef.current) {
      contentRef.current.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }
  const handleNextSection = () =>
    goToSection((currentSectionIndex + 1) % sections.length);
  const handlePreviousSection = () =>
    goToSection((currentSectionIndex - 1 + sections.length) % sections.length);

  const pluralLabel =
    listPath === "characters"
      ? theme.vocabulary.entityLabelsPlural.character
      : theme.vocabulary.entityLabelsPlural.location;

  return (
    <div className="flex flex-col h-screen ">
      <header
        className={`flex sticky items-center justify-between p-4 font-display border-b border-b-border  ${theme.id === "literary-historical" ? "bg-bg-surface-alt after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#1a1a14] after:opacity-[0.06]" : " bg-bg-surface "}`}
      >
        <div className="flex gap-2 items-center">
          <MobileNavigationTrigger />
          <p
            onClick={() =>
              currentWorldId && navigate(`/world/${currentWorldId}/${listPath}`)
            }
            className=" flex gap-2 text-sm cursor-pointer font-body items-center"
          >
            <IconChevronLeft size={20} /> {pluralLabel}
          </p>
          |
          <p className="font-display text-sm">
            {isEditing ? "Edit" : "New"} {entityLabel} . {currentWorld?.name}
          </p>
        </div>
      </header>
      <div className="flex flex-1 overflow-y-hidden">
        <nav className="sidebar flex flex-col gap-2 md:w-52 shrink-0 border-r border-border py-4 mt-17 md:mt-0 ">
          <p className="p-4 hidden md:block uppercase font-display text-[10px] text-text-secondary tracking-[0.2em]">
            sections
          </p>
          {sections.map((s) => (
            <p
              key={s.id}
              onClick={() => setActiveSectionId(s.id)}
              className={`nav flex w-full items-center gap-2 px-4 py-1 text-left text-sm font-body border-0 cursor-pointer  ${theme.id === "romance" ? "border-r-2" : "border-l-2"} hover:bg-bg-surface  ${
                activeSectionId === s.id
                  ? ` text-text-primary  ${theme.id === "romance" ? "border-r-2 border-accent-primary" : "border-l-2"}`
                  : "text-text-secondary border-transparent"
              }`}
            >
              <s.icon size={15} />
              <span className="hidden md:block">{s.label}</span>
            </p>
          ))}
        </nav>

        <div ref={contentRef} className="flex-1 p-6 border-l border-border overflow-y-scroll ml-10 md:ml-0">
          <input
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder={`${entityLabel} name`}
            className="mb-6 w-full border-none bg-transparent font-display text-2xl text-text-primary outline-none"
          />
          <div>
            <p className={`${theme.id !== "dark-fantasy" ? "text-accent-primary" : "text-accent-secondary"} uppercase font-body text-[10px] tracking-widest`}>
              section {sectionNumber} of {sections.length}
            </p>
            {activeSection.desc !== undefined ? (
              <>
                <h2 className="font-display mt-1 text-lg">{activeSection.label}</h2>
                <p className="text-xs text-text-secondary italic mb-4">{activeSection.desc}</p>
              </>
            ) : (
              <h2 className="font-display my-1 text-lg">{activeSection.label}</h2>
            )}
            <hr className="border-border py-2" />
          </div>
          <ActiveComponent {...sectionProps} />
          <div className="flex justify-between items-center">
            <button
              onClick={onSave}
              className="mt-6 rounded-md bg-accent-primary px-4 py-2 text-bg-base"
            >
              Save
            </button>
            <div>
              <button
                onClick={handlePreviousSection}
                className="mt-6 mr-2 rounded-md bg-bg-surface px-4 py-2 text-text-primary border border-border"
              >
                Prev
              </button>
              <button
                onClick={handleNextSection}
                className="mt-6 rounded-md bg-bg-surface px-4 py-2 text-text-primary border border-border"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
