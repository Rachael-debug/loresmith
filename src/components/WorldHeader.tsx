import { useTheme } from "../theme/theme";
import { useWorldStore } from "../store/worldStore";
import { IconSword } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

export function WorldHeader() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const {
    worlds,
    currentWorldId,
    setCurrentWorldId,
  } = useWorldStore();


  //   async function handleCreate(e: FormEvent) {
  //     e.preventDefault();
  //     if (!name.trim()) return;
  //     await createWorld(name.trim(), newWorldTheme);
  //     setName('');
  //     setShowForm(false);
  //   }

  return (
    <div className="flex flex-col  justify-between gap-2 bg-bg-surface  pt-4">
      <div className="flex flex-col gap-2">
        <div className="px-4 pb-2">
          <div
            onClick={() => navigate("/")}
            className="flex flex-col gap-2.5 cursor-pointer"
          >
            <div className="flex h-6.5 w-6.5 items-center justify-center border border-border text-white/50">
              <IconSword size={13} />
            </div>
            <span
              className={`font-display text-lg tracking-[0.12em] text-text-primary ${theme.classes.inverseText}`}
            >
              Loresmith
            </span>
          </div>
          <p
            className={`text-xs  font-light tracking-widest ${theme.classes.worldSubtitleText} `}
          >
            {theme.vocabulary.worldSubtitle}
          </p>
        </div>
        <hr
          className={`${theme.classes.rule}`}
        />
        <div
          className={`px-2  relative py-2 mx-3 my-2 border  bg-bg-surface-alt rounded-sm ${theme.classes.worldPicker} `}
        >
          <p
            className={`pl-1 text-[10px] uppercase tracking-widest ${theme.classes.accentLabel} `}
          >
            Active {theme.vocabulary.worldLabel}:
          </p>
          <select
            value={currentWorldId ?? ""}
            onChange={(e) => {
              const nextWorldId = e.target.value;
              setCurrentWorldId(nextWorldId);
              // const pathTail = location.pathname.split("/").slice(3).join("/") || "all";
              navigate(`/world/${nextWorldId}`);
            }}
            className={` w-full focus:outline-0 font-display text-text-onAccent text-sm ${theme.classes.worldPickerSelect}`}
          >
            {worlds.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        </div>

        {/* {currentWorld && (
          <select
            value={currentWorld.themeId}
            onChange={(e) =>
              setWorldTheme(currentWorld.id, e.target.value as ThemeId)
            }
            title="Change this world's theme"
            className="rounded-md border border-border bg-bg-card px-2 py-1 text-sm text-text-secondary"
          >
            {themeIds.map((id) => (
              <option key={id} value={id}>
                {themes[id].name}
              </option>
            ))}
          </select>
        )} */}
      </div>

      {/* <button className="rounded-md border border-border bg-bg-surface px-3 py-1.5 text-text-primary">
        + New {theme.vocabulary.worldLabel.toLowerCase()}
      </button> */}

    </div>
  );
}
