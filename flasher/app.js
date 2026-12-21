// AntFlash 32 flasher guards.
// House protocol: a manifest marked stub, or with no seated parts, is refused
// visibly and never written. The install button activates only when the
// manifest carries a real seated binary.

async function guardManifest(row) {
  const path = row.dataset.manifest;
  const status = row.querySelector(".seat-status");
  const button = row.querySelector("esp-web-install-button");
  try {
    const res = await fetch(path, { cache: "no-store" });
    if (!res.ok) throw new Error("manifest " + res.status);
    const manifest = await res.json();
    const builds = manifest.builds || [];
    const seated = manifest.stub !== true && builds.length > 0 &&
      builds.every((b) => Array.isArray(b.parts) && b.parts.length > 0);
    if (!seated) {
      if (button) button.remove();
      status.classList.add("refused");
      status.textContent = "Live slot wired — binary not seated yet. Install activates when the house build pipeline seats it. Refused for now: nothing to write.";
      return;
    }
    status.textContent = "Binary seated (" + (manifest.version || "version in manifest") + "). The chip-family guard reads your silicon before any write, and the boot check must pass before the flash counts as done.";
  } catch (err) {
    if (button) button.remove();
    status.classList.add("refused");
    status.textContent = "Manifest could not be loaded from the house catalog. Refused: the flasher never falls back to a third-party manifest.";
  }
}

document.querySelectorAll(".install-row").forEach(guardManifest);

// Catalog filters.
const search = document.getElementById("f-search");
const collection = document.getElementById("f-collection");
const statusSel = document.getElementById("f-status");
const chip = document.getElementById("f-chip");
const count = document.getElementById("count");
const cards = Array.from(document.querySelectorAll(".card"));

function applyFilters() {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  for (const card of cards) {
    const ok =
      (!q || card.dataset.search.includes(q)) &&
      (!collection.value || card.dataset.collection === collection.value) &&
      (!statusSel.value || card.dataset.status === statusSel.value) &&
      (!chip.value || (" " + card.dataset.chips + " ").includes(" " + chip.value + " ") ||
        (chip.value === "ESP32" && card.dataset.chips.split(" ").includes("ESP32")));
    card.classList.toggle("hidden", !ok);
    if (ok) shown++;
  }
  count.textContent = shown + " of " + cards.length + " packages shown · 79 manifests in the index of record.";
}
[search, collection, statusSel, chip].forEach((el) => el.addEventListener("input", applyFilters));
applyFilters();
