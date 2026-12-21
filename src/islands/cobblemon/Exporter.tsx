/**
 * Cobblemon → FTB Quests exporter. Reads a Cobblemon.jar the visitor picks, and builds a
 * zip of FTB Quests chapter files. Everything runs in the browser; nothing is uploaded.
 */
import { useState, type ChangeEvent } from "react";
import JSZip from "jszip";
import { ExportUtils } from "./ExportUtils";
import { NationalDex } from "./NationalDex";
import { GroupDataWriter } from "./GroupDataWriter";
import { TypeGroupWriter } from "./TypeGroupWriter";
import { PokedexGroupWriter } from "./PokedexGroupWriter";
import { FarmGroupWriter } from "./FarmGroupWriter";
import { HealGroupWriter } from "./HealGroupWriter";
import { MiscGroupWriter } from "./MiscGroupWriter";
import { PokeMart } from "./Pokemart";
import dexText from "./data/master_national_dex.txt?raw";
import iconText from "./data/icon.txt?raw";

/** Each optional quest set: its checkbox label and the writer that produces its chapter files. */
const QUEST_SETS = {
  type: { label: "Type Quests", write: () => TypeGroupWriter.writeTypeChapters() },
  gen: { label: "Gen Quests", write: () => PokedexGroupWriter.writePokedexChapters() },
  farm: { label: "Farm Quests", write: () => FarmGroupWriter.writeFarmChapters() },
  heal: { label: "Heal Quests", write: () => HealGroupWriter.writeHealChapters() },
  misc: { label: "Misc Quests", write: () => MiscGroupWriter.writeMiscChapters() },
  shop: { label: "Shop Quests", write: () => PokeMart.writeShopChapters() },
} satisfies Record<string, { label: string; write: () => Record<string, string> }>;

type QuestSet = keyof typeof QUEST_SETS;

function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

async function buildZip(selected: Record<QuestSet, boolean>): Promise<Blob> {
  ExportUtils.resetOffsets();

  const zip = new JSZip();
  const quests = zip.folder("ftbquests/quests")!;
  const chapters = quests.folder("chapters")!;

  chapters.file("national_dex.snbt", NationalDex.reset(false, dexText));

  // Only the Pokedex and Type sets have their own chapter groups.
  const activeGroups: string[] = [];
  if (selected.gen) activeGroups.push("pokedex");
  if (selected.type) activeGroups.push("type");
  const groupFiles = GroupDataWriter.writeChapterGroups(activeGroups);
  quests.file("chapter_groups.snbt", groupFiles.chapterGroups);
  quests.file("data.snbt", groupFiles.data);

  for (const key of Object.keys(QUEST_SETS) as QuestSet[]) {
    if (!selected[key]) continue;
    for (const [fileName, fileData] of Object.entries(QUEST_SETS[key].write())) {
      chapters.file(fileName, fileData);
    }
  }

  return zip.generateAsync({ type: "blob" });
}

export default function Exporter() {
  const [jarCount, setJarCount] = useState<number | null>(null);
  const [selected, setSelected] = useState<Record<QuestSet, boolean>>({
    type: false,
    gen: false,
    farm: false,
    heal: false,
    misc: false,
    shop: false,
  });
  const [busy, setBusy] = useState(false);

  async function loadJar(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const contents = await new JSZip().loadAsync(file);
    let count = 0;
    contents.folder("assets/cobblemon/textures/pokemon/")?.forEach((relPath, entry) => {
      if (entry.dir && relPath.replace(/\/$/, "").split("_").length > 1) count++;
    });
    setJarCount(count);
  }

  async function runExport() {
    setBusy(true);
    try {
      downloadBlob(await buildZip(selected), "cobblemon_quests.zip");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="cobblemon">
      <pre className="cobblemon-icon" aria-hidden="true">
        {iconText}
      </pre>

      <section className="panel">
        <h2>Upload Cobblemon.jar</h2>
        <p>
          <input type="file" accept=".jar" onChange={loadJar} />
        </p>
        {jarCount !== null && <p>Found {jarCount} Pokemon in JAR!</p>}
      </section>

      <section className="panel">
        <h2>Customise Which Quests Generate</h2>
        <ul className="cobblemon-options">
          {(Object.keys(QUEST_SETS) as QuestSet[]).map((key) => (
            <li key={key}>
              <label>
                <input
                  type="checkbox"
                  checked={selected[key]}
                  onChange={(e) => setSelected((s) => ({ ...s, [key]: e.target.checked }))}
                />{" "}
                Load {QUEST_SETS[key].label}
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>Download</h2>
        <p>
          <button type="button" className="button" onClick={runExport} disabled={busy}>
            {busy ? "Building..." : "Make ZIP"}
          </button>
        </p>
      </section>
    </div>
  );
}
