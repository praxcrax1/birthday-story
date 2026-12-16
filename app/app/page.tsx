import fs from "node:fs";
import path from "node:path";
import { Story } from "@/components/Story";
import { ASSETS, PHOTOS, type AssetManifest } from "@/config/assets.config";

const root = path.join(process.cwd(), "public", "assets");
const url = (file: string) => `/assets/${file}`;
const exists = (file: string) => fs.existsSync(path.join(root, file));

export default function Page() {
  const photo = (id: keyof typeof PHOTOS) => exists(`photos/${PHOTOS[id].file}`) ? PHOTOS[id] : null;
  const manifest: AssetManifest = {
    audio: exists(ASSETS.audio) ? url(ASSETS.audio) : null,
    table: photo(ASSETS.table),
    still: exists(ASSETS.still) ? url(ASSETS.still) : null,
    still2: exists(ASSETS.still2) ? url(ASSETS.still2) : null,
    apology: photo(ASSETS.apology),
    memory: photo(ASSETS.memory),
    birthday: photo(ASSETS.birthday),
  };
  return <Story manifest={manifest} />;
}
