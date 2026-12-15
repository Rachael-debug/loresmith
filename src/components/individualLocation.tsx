import { useNavigate } from "react-router-dom";
import { useTheme } from "../theme/theme";
import type { Character, Location, ThemeId } from "../types/entities";
import { RichTextView } from "./editor/RichTextView";
import { useState } from "react";
import { useEntitiesOfType } from "../shared/hooks/useWorldEntities";
import { getInitials } from "../utils/utils";
import DeleteDialog from "./DeleteDialog";

interface DetailRow {
  label: string;
  value: (location: Location) => string | undefined;
  /** Text shown before the value, e.g. "~" for an approximate population. */
  prefix?: string;
}

const region = (label: string): DetailRow => ({ label, value: (l) => l.region });
const owner = (label: string): DetailRow => ({ label, value: (l) => l.ownedBy });
const era: DetailRow = { label: "Era", value: (l) => l.history?.era };

/** Per-theme copy and detail rows for the location side panel. */
const PANEL_BY_THEME: Record<
  ThemeId,
  { summaryTitle: string; detailsTitle: string; associationsTitle: string; detailRows: DetailRow[] }
> = {
  "dark-fantasy": {
    summaryTitle: "Chronicle",
    detailsTitle: "Inscriptions",
    associationsTitle: "Bound Souls and Order",
    detailRows: [
      { label: "Souls Within", value: (l) => l.population, prefix: "~" },
      region("Region"),
      owner("Ruled by"),
      era,
    ],
  },
  romance: {
    summaryTitle: "Portrait",
    detailsTitle: "Details",
    associationsTitle: "Hearts & Connections",
    detailRows: [
      region("Town/City"),
      owner("Owned by"),
      era,
      { label: "Romantic Role", value: (l) => l.romanticRole?.role },
    ],
  },
  "literary-historical": {
    summaryTitle: "Location précis",
    detailsTitle: "Register",
    associationsTitle: "Associations & Institutions",
    detailRows: [
      region("City"),
      owner("Ownership"),
      { label: "Period", value: (l) => l.society?.period },
      { label: "Social Class", value: (l) => l.society?.socialClass },
    ],
  },
};

export default function IndividualLocation({
  location,
  handleDelete,
  worldId,
}: {
  location: Location;
  handleDelete?: () => Promise<void>;
  worldId: string | null;
}) {
  const { theme } = useTheme();
  const panel = PANEL_BY_THEME[theme.id];
  const navigate = useNavigate();

  const [characters] = useEntitiesOfType<Character>(worldId, "character");
  const boundCharacters = characters.filter((c) => c.homeLocationId === location.id);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  async function confirmDelete() {
    if (!handleDelete) return;
    setShowDeleteConfirm(false);
    await handleDelete();
  }

  return (
    <div className="sidepanel">
      <div className="head">
        <h4>
          {location.subType || location.locationType} . {location.status}
        </h4>
        <h1>{location.name}</h1>
        <div className="tag-div">
          {location.tags &&
            location.tags.map((tag) => (
              <h6 key={`${location.id}-${tag}`}>{tag}</h6>
            ))}
        </div>
      </div>
      <div className="panelmain pb-20">
        <h5>{panel.summaryTitle}</h5>
        <hr />
        {location.description && (
          <RichTextView
            content={location.description || "No description available"}
          />
        )}
        <div className="details">
          <h5>{panel.detailsTitle}</h5>
          <hr />
          <div className=" grid grid-cols-2 gap-2">
            {panel.detailRows.map((row) => (
              <div key={row.label} className="detail">
                <h5>{row.label}</h5>
                <p>{row.prefix}{row.value(location) || "Unknown"}</p>
              </div>
            ))}
          </div>
          <div className="details">
            <h5>{panel.associationsTitle}</h5>
            <hr />
            {boundCharacters.length < 1 ? (
              <p>No characters bound to this location.</p>
            ) : (
              <ol className="flex flex-col gap-1">
                {boundCharacters.map((char) => (
                  <li
                    key={char.id}
                    className="flex items-center rounded-sm border border-border bg-bg-card px-2 py-2 text-sm"
                  >
                    <span
                      className={`border border-accent-secondary bg-accent-secondary/10 text-accent-secondary  p-2 rounded-sm   mr-2 font-display`}
                    >
                      {getInitials({ name: char.name })}
                    </span>
                    <span className="flex flex-col font-display">
                      {char.name}
                      <span className="text-text-secondary capitalize italic font-body text-xs">
                        {char.occupation || "None"}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
      <div className="bottom text-xs">
        <button
          onClick={() =>
            navigate(`/world/${location.worldId}/locations/${location.id}`)
          }
        >
          Edit
        </button>
        <button onClick={() => setShowDeleteConfirm(true)}>Delete</button>
        <button
          onClick={() =>
            navigate(`/world/${location.worldId}/locations/view/${location.id}`)
          }
        >
          View
        </button>
      </div>

      {showDeleteConfirm && (
        <DeleteDialog
          entityName="Location"
          entity={location.name}
          setShowDeleteConfirm={setShowDeleteConfirm}
          confirmDelete={confirmDelete}
        />
      )}
    </div>
  );
}
