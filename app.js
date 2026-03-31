const CARD_POOL = [ ///Initia; cardpool set incase server down
  { name: "Lightning Bolt", color: "R", type: "Instant", mv: 1, rarity: "U" },
  { name: "Giant Growth", color: "G", type: "Instant", mv: 1, rarity: "C" },
  { name: "Counterspell", color: "U", type: "Instant", mv: 2, rarity: "U" },
  { name: "Serra Angel", color: "W", type: "Creature", mv: 5, rarity: "U" },
  { name: "Doom Blade", color: "B", type: "Instant", mv: 2, rarity: "U" },
  { name: "Shock", color: "R", type: "Instant", mv: 1, rarity: "C" },
  { name: "Llanowar Elves", color: "G", type: "Creature", mv: 1, rarity: "C" },
  { name: "Air Elemental", color: "U", type: "Creature", mv: 5, rarity: "C" },
  { name: "Baneslayer Angel", color: "W", type: "Creature", mv: 5, rarity: "M" },
  { name: "Murder", color: "B", type: "Instant", mv: 3, rarity: "C" },
  { name: "Wrath of God", color: "W", type: "Sorcery", mv: 4, rarity: "R" },
  { name: "Tarmogoyf", color: "G", type: "Creature", mv: 2, rarity: "M" },
  { name: "Snapcaster Mage", color: "U", type: "Creature", mv: 2, rarity: "M" },
  { name: "Thoughtseize", color: "B", type: "Sorcery", mv: 1, rarity: "R" },
  { name: "Goblin Guide", color: "R", type: "Creature", mv: 1, rarity: "R" },
  { name: "Path to Exile", color: "W", type: "Instant", mv: 1, rarity: "R" },
  { name: "Birds of Paradise", color: "G", type: "Creature", mv: 1, rarity: "R" },
  { name: "Dark Confidant", color: "B", type: "Creature", mv: 2, rarity: "R" },
  { name: "Ponder", color: "U", type: "Sorcery", mv: 1, rarity: "C" },
  { name: "Bloodbraid Elf", color: "R/G", type: "Creature", mv: 4, rarity: "U" },
  { name: "Swords to Plowshares", color: "W", type: "Instant", mv: 1, rarity: "U" },
  { name: "Primeval Titan", color: "G", type: "Creature", mv: 6, rarity: "M" },
  { name: "Jace's Ingenuity", color: "U", type: "Instant", mv: 5, rarity: "C" },
  { name: "Damnation", color: "B", type: "Sorcery", mv: 4, rarity: "R" },
  { name: "Inferno Titan", color: "R", type: "Creature", mv: 6, rarity: "M" },
  { name: "Elite Vanguard", color: "W", type: "Creature", mv: 1, rarity: "C" },
  { name: "Kitchen Finks", color: "G/W", type: "Creature", mv: 3, rarity: "U" },
  { name: "Vendilion Clique", color: "U", type: "Creature", mv: 3, rarity: "R" },
  { name: "Nighthawk Scavenger", color: "B", type: "Creature", mv: 3, rarity: "R" },
  { name: "Monastery Swiftspear", color: "R", type: "Creature", mv: 1, rarity: "U" },
  { name: "Sun Titan", color: "W", type: "Creature", mv: 6, rarity: "M" },
  { name: "Collected Company", color: "G", type: "Instant", mv: 4, rarity: "R" },
  { name: "Mystic Confluence", color: "U", type: "Instant", mv: 5, rarity: "R" },
  { name: "Fatal Push", color: "B", type: "Instant", mv: 1, rarity: "U" },
  { name: "Chandra, Torch of Defiance", color: "R", type: "Planeswalker", mv: 4, rarity: "M" },
  { name: "Blade Splicer", color: "W", type: "Creature", mv: 3, rarity: "U" },
  { name: "Scavenging Ooze", color: "G", type: "Creature", mv: 2, rarity: "R" },
  { name: "Cryptic Command", color: "U", type: "Instant", mv: 4, rarity: "R" },
  { name: "Kalitas, Traitor of Ghet", color: "B", type: "Creature", mv: 4, rarity: "M" },
  { name: "Seasoned Pyromancer", color: "R", type: "Creature", mv: 3, rarity: "R" }
];

    /// Setup for Boooster opening
const BOOSTER_SIZE = 15;
const COMMON_SLOTS = 9;
const UNCOMMON_SLOTS = 4;
const RARE_SLOTS = 1;
const LAND_SLOTS = 1;
const MYTHIC_RATE = 1 / 8;
const FOIL_CHANCE = 0.15;
const SCRYFALL_SETS_URL = "https://api.scryfall.com/sets";
const RARITY_WEIGHT = { C: 1, U: 2, R: 4, M: 6 };
const TYPE_BONUS = { Creature: 1, Instant: 1.4, Sorcery: 1.2, Planeswalker: 2 };
const BASIC_LANDS = [
  { name: "Plains", color: "W", type: "Land", mv: 0, rarity: "C" },
  { name: "Island", color: "U", type: "Land", mv: 0, rarity: "C" },
  { name: "Swamp", color: "B", type: "Land", mv: 0, rarity: "C" },
  { name: "Mountain", color: "R", type: "Land", mv: 0, rarity: "C" },
  { name: "Forest", color: "G", type: "Land", mv: 0, rarity: "C" }
];

/** Pack grid: higher rarity first.. */
const PACK_RARITY_ORDER = { M: 0, R: 1, U: 2, C: 3 };

function compareCardsByRarityThenName(a, b) {
  const ra = PACK_RARITY_ORDER[a.rarity];
  const rb = PACK_RARITY_ORDER[b.rarity];
  const oa = ra === undefined ? 99 : ra;
  const ob = rb === undefined ? 99 : rb;
  if (oa !== ob) return oa - ob;
  return a.name.localeCompare(b.name);
}

const state = {
  player: { name: "Player#0000", pack: [], decks: [[], [], [], [], []] },
  selectedSetCode: "",
  setPools: {},
  locked: false
};

const previewNav = {
  instanceIds: [],
  index: 0
};

const els = {
  playerName: document.getElementById("playerName"),
  setCode: document.getElementById("setCode"),
  openPacksBtn: document.getElementById("openPacksBtn"),
  usePresetPoolBtn: document.getElementById("usePresetPoolBtn"),
  packStatus: document.getElementById("packStatus"),
  deckBuildingSection: document.getElementById("deckBuildingSection"),
  builder: document.getElementById("builder"),
  matchOptions: document.getElementById("matchOptions"),
  matchLockRow: document.getElementById("matchLockRow"),
  lockRandomBtn: document.getElementById("lockRandomBtn"),
  lockFriendBtn: document.getElementById("lockFriendBtn"),
  unlockDecksBtn: document.getElementById("unlockDecksBtn"),
  opponentTag: document.getElementById("opponentTag"),
  queueSection: document.getElementById("queueSection"),
  queueStatus: document.getElementById("queueStatus"),
  queueDetail: document.getElementById("queueDetail"),
  cardPreview: document.getElementById("cardPreview"),
  cardPreviewNav: document.getElementById("cardPreviewNav"),
  cardPreviewPrev: document.getElementById("cardPreviewPrev"),
  cardPreviewNext: document.getElementById("cardPreviewNext"),
  cardPreviewCounter: document.getElementById("cardPreviewCounter"),
  cardPreviewImg: document.getElementById("cardPreviewImg"),
  cardPreviewFallback: document.getElementById("cardPreviewFallback")
};

/** @returns {{ display: string, code: string, full: string } | null} */
function parsePlayerTag(raw) {
  const trimmed = raw.trim();
  const m = trimmed.match(/^(.+?)#([a-zA-Z0-9]+)$/);
  if (!m) return null;
  const display = m[1].trim();
  if (!display) return null;
  return { display, code: m[2], full: `${display}#${m[2]}` };
}

function getDeckBuildPayload() {
  const { player } = state;
  return {
    version: 1,
    setCode: state.selectedSetCode || null,
    decks: player.decks.map((deck) =>
      deck.map((c) => ({
        instanceId: c.instanceId,
        name: c.name,
        rarity: c.rarity,
        foil: Boolean(c.foil)
      }))
    )
  };
}

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeRarity(rarity) {
  return { common: "C", uncommon: "U", rare: "R", mythic: "M" }[rarity] || null;
}

function toPoolCard(card) {
  const rarity = normalizeRarity(card.rarity);
  if (!rarity) return null;
  const typeLine = card.type_line || "Unknown";
  const type =
    ["Creature", "Instant", "Sorcery", "Planeswalker", "Land"].find((candidate) =>
      typeLine.includes(candidate)
    ) || "Other";
  return {
    name: card.name,
    color: (card.colors && card.colors.length ? card.colors.join("/") : "C"),
    type,
    mv: card.cmc ?? 0,
    rarity,
    imageUrl: card.image_uris?.normal || card.card_faces?.[0]?.image_uris?.normal || ""
  };
}

async function fetchSetCards(setCode) {
  const encodedCode = encodeURIComponent(setCode);
  let nextUrl = `https://api.scryfall.com/cards/search?order=set&q=e%3A${encodedCode}+game%3Apaper+-is%3Atoken`;
  const cards = [];

  while (nextUrl) {
    const resp = await fetch(nextUrl);
    if (!resp.ok) throw new Error(`Failed to fetch cards for set ${setCode}`);
    const json = await resp.json();
    cards.push(...json.data);
    nextUrl = json.has_more ? json.next_page : null;
  }

  return cards.map(toPoolCard).filter(Boolean);
}

async function populateSetOptions() {
  try {
    const resp = await fetch(SCRYFALL_SETS_URL);
    if (!resp.ok) throw new Error("Failed to load Scryfall set list.");
    const json = await resp.json();
    const draftableSetTypes = ["expansion", "core", "masters"];
    const playableSets = json.data
      .filter((set) => set.card_count > 0 && draftableSetTypes.includes(set.set_type))
      .sort((a, b) => (a.released_at < b.released_at ? 1 : -1));

    els.setCode.innerHTML = playableSets
      .map((set) => `<option value="${set.code}">${set.name} (${set.code.toUpperCase()})</option>`)
      .join("");

    const defaultSet = playableSets.find((set) => set.code === "fdn") || playableSets[0];
    if (defaultSet) {
      els.setCode.value = defaultSet.code;
      state.selectedSetCode = defaultSet.code;
      els.packStatus.textContent = `Ready. Selected set: ${defaultSet.name}.`;
    }
  } catch (error) {
    els.setCode.innerHTML = `<option value="">Set loading failed</option>`;
    els.packStatus.textContent = "Could not load sets from Scryfall. Retry or use the preset pool.";
    els.usePresetPoolBtn.classList.remove("hidden");
  }
}

async function getCardPool() {
  const setCode = els.setCode.value || state.selectedSetCode;
  if (!setCode) throw new Error("No set selected");
  state.selectedSetCode = setCode;

  if (state.setPools[setCode]) return state.setPools[setCode];

  const pool = await fetchSetCards(setCode);
  if (!pool.length) throw new Error(`No cards found for set ${setCode}`);
  state.setPools[setCode] = pool;
  return pool;
}

function openBooster(cardPool) {
  let foil = 0;
  const byRarity = {
    C: cardPool.filter((card) => card.rarity === "C"),
    U: cardPool.filter((card) => card.rarity === "U"),
    R: cardPool.filter((card) => card.rarity === "R"),
    M: cardPool.filter((card) => card.rarity === "M")
  };
  const setLands = cardPool.filter((card) => card.type === "Land");

  const pack = [];
  let instanceCounter = 0;
  const addPackCard = (card, extras = {}) => {
    pack.push({
      ...card,
      ...extras,
      instanceId: `card-${Date.now()}-${instanceCounter}`
    });
    instanceCounter += 1;
  };
  if (Math.random() < FOIL_CHANCE) {
    const foilPool = cardPool.filter((card) => !pack.some((picked) => picked.name === card.name));
    const foilPick = shuffle(foilPool)[0];
    if (foilPick) addPackCard(foilPick, { foil: true });
    foil = 1;
  }
  for (let i = 0; i < COMMON_SLOTS - foil; i += 1) {
    addPackCard(shuffle(byRarity.C)[0]);
  }
  for (let i = 0; i < UNCOMMON_SLOTS; i += 1) {
    addPackCard(shuffle(byRarity.U)[0]);
  }

  const rarePool = Math.random() < MYTHIC_RATE ? byRarity.M : byRarity.R;
  shuffle(rarePool)
    .slice(0, RARE_SLOTS)
    .forEach((card) => addPackCard(card));
  shuffle(setLands.length ? setLands : BASIC_LANDS)
    .slice(0, LAND_SLOTS)
    .forEach((card) => addPackCard(card));

  return sortPack(pack).slice(0, BOOSTER_SIZE);
}

function sortPack(pack){
  const sorted = [];
  for (const card of pack) {
    if (card.rarity === "M" || card.rarity === "R") sorted.splice(0,0,(card));
    else if (card.rarity === "U") sorted.splice(1,0,(card));
    else if (card.rarity === "C") sorted.splice(2,0,(card));
  }
  
  return sorted;
}

function syncMatchLockButtons() {
  if (state.locked) return;
  const ready = validateDecks(state.player);
  els.lockRandomBtn.disabled = !ready;
  els.lockFriendBtn.disabled = !ready;
}

function updateMatchUiForLockState() {
  if (state.locked) {
    els.matchLockRow.classList.add("hidden");
    els.unlockDecksBtn.classList.remove("hidden");
    els.opponentTag.disabled = true;
    els.lockRandomBtn.disabled = true;
    els.lockFriendBtn.disabled = true;
  } else {
    els.matchLockRow.classList.remove("hidden");
    els.unlockDecksBtn.classList.add("hidden");
    els.opponentTag.disabled = false;
    syncMatchLockButtons();
  }
}

function openMatchFromPool(cardPool, statusText) {
  state.player.pack = openBooster(cardPool);
  state.player.decks = [[], [], [], [], []];
  state.locked = false;
  els.queueSection.classList.add("hidden");
  els.queueDetail.textContent = "";
  renderBuilder();
  els.deckBuildingSection.classList.remove("hidden");
  updateMatchUiForLockState();
  els.packStatus.textContent = statusText;
}

function rarityLabel(rarity) {
  return { C: "Common", U: "Uncommon", R: "Rare", M: "Mythic" }[rarity] || rarity;
}

function cardToText(card) {
  const foilText = card.foil ? ", Foil" : "";
  return `${card.name} [${card.color}] (${card.type}, MV ${card.mv}, ${rarityLabel(card.rarity)}${foilText})`;
}

function cardImageUrl(card) {
  return card.imageUrl || "";
}

function renderCardFace(card, classes = "") {
  const imgUrl = cardImageUrl(card);
  if (imgUrl) {
    return `<img class="card-face ${classes}" src="${imgUrl}" alt="${card.name}" draggable="false" />`;
  }
  return `<div class="card-face fallback ${classes}">${card.name}</div>`;
}

function findDeckIndexContaining(player, instanceId) {
  for (let i = 0; i < player.decks.length; i += 1) {
    if (player.decks[i].some((c) => c.instanceId === instanceId)) return i;
  }
  return null;
}

function findCardByInstanceId(instanceId) {
  const { player } = state;
  const fromPack = player.pack.find((c) => c.instanceId === instanceId);
  if (fromPack) return fromPack;
  for (const deck of player.decks) {
    const found = deck.find((c) => c.instanceId === instanceId);
    if (found) return found;
  }
  return null;
}

function getAvailablePackCardsSorted(player) {
  return player.pack
    .filter(
      (card) => !player.decks.some((deck) => deck.some((picked) => picked.instanceId === card.instanceId))
    )
    .sort(compareCardsByRarityThenName);
}

function applyPreviewCardContent(card) {
  if (!card) return;
  const url = cardImageUrl(card);
  if (url) {
    els.cardPreviewImg.src = url;
    els.cardPreviewImg.alt = card.name;
    els.cardPreviewImg.classList.remove("hidden");
    els.cardPreviewFallback.classList.add("hidden");
  } else {
    els.cardPreviewImg.classList.add("hidden");
    els.cardPreviewImg.removeAttribute("src");
    els.cardPreviewFallback.textContent = card.name;
    els.cardPreviewFallback.classList.remove("hidden");
  }
}

function updatePreviewNavUi() {
  const n = previewNav.instanceIds.length;
  const showNav = n > 1;
  els.cardPreviewNav.classList.toggle("hidden", !showNav);
  if (!showNav) {
    els.cardPreviewCounter.textContent = "";
    return;
  }
  els.cardPreviewCounter.textContent = `${previewNav.index + 1} / ${n}`;
  els.cardPreviewPrev.disabled = previewNav.index === 0;
  els.cardPreviewNext.disabled = previewNav.index === n - 1;
}

function openPreviewNavigation(instanceIds, startIndex) {
  if (!instanceIds.length) return;
  previewNav.instanceIds = instanceIds;
  previewNav.index = Math.max(0, Math.min(startIndex, instanceIds.length - 1));
  const card = findCardByInstanceId(instanceIds[previewNav.index]);
  applyPreviewCardContent(card);
  updatePreviewNavUi();
  els.cardPreview.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function previewStep(delta) {
  const n = previewNav.instanceIds.length;
  if (n <= 1) return;
  const next = previewNav.index + delta;
  if (next < 0 || next >= n) return;
  previewNav.index = next;
  const card = findCardByInstanceId(previewNav.instanceIds[previewNav.index]);
  applyPreviewCardContent(card);
  updatePreviewNavUi();
}

function closeCardPreview() {
  previewNav.instanceIds = [];
  previewNav.index = 0;
  els.cardPreview.classList.add("hidden");
  els.cardPreviewNav.classList.add("hidden");
  els.cardPreviewImg.classList.add("hidden");
  els.cardPreviewImg.removeAttribute("src");
  els.cardPreviewFallback.classList.add("hidden");
  document.body.style.overflow = "";
}

function renderBuilder() {
  const { player } = state;
  const isLocked = state.locked;
  const availableCards = getAvailablePackCardsSorted(player);

  const cardsHtml = availableCards
    .map(
      (card) => `
        <div class="pack-card ${isLocked ? "disabled" : ""}" draggable="${isLocked ? "false" : "true"}" data-drag-card="true" data-player="${player.name}" data-instance-id="${card.instanceId}" title="${cardToText(card)}">
          ${renderCardFace(card)}
        </div>
      `
    )
    .join("");

  const deckHtml = player.decks
    .map((deck, deckIndex) => {
      const deckCards = deck
        .map(
          (card, idx) => `
            <div class="deck-card ${isLocked ? "disabled" : ""}" draggable="${isLocked ? "false" : "true"}" data-drag-card="true" data-player="${player.name}" data-instance-id="${card.instanceId}" style="--card-index:${idx}" title="${cardToText(card)}">
              ${renderCardFace(card)}
            </div>
          `
        )
        .join("");
      const full = deck.length === 3;
      return `
        <div class="deck-box ${full || isLocked ? "full" : ""}" data-drop-deck-index="${deckIndex}" data-player="${player.name}">
          <strong>Deck ${deckIndex + 1}</strong>
          <div class="deck-dropzone ${full || isLocked ? "disabled" : ""}">
            <div class="deck-stack">${deckCards || "<div class='empty-slot'><em>Drop card here</em></div>"}</div>
          </div>
        </div>`;
    })
    .join("");

  els.builder.innerHTML = `
    <h3>${player.name}</h3>
    <h4>Pack</h4>
    <div class="pack-list ${isLocked ? "locked" : ""}" data-drop-pack="true" data-player="${player.name}">${cardsHtml || "<div class='empty-slot'><em>No cards left in pack</em></div>"}</div>
    <h4>Decks</h4>
    <div class="deck-grid">${deckHtml}</div>
  `;
}

function validateDecks(player) {
  return player.decks.every((deck) => deck.length === 3);
}

async function onOpenPacks() {
  els.openPacksBtn.disabled = true;
  els.usePresetPoolBtn.classList.add("hidden");
  els.packStatus.textContent = "Loading selected set cards...";

  state.player.name = els.playerName.value.trim() || "Player";
  try {
    const cardPool = await getCardPool();
    openMatchFromPool(
      cardPool,
      `Booster opened from set ${state.selectedSetCode.toUpperCase()}. Build your five decks.`
    );
  } catch (error) {
    els.packStatus.textContent = "Scryfall is unavailable right now. You can try again or use the preset pool.";
    els.usePresetPoolBtn.classList.remove("hidden");
  } finally {
    els.openPacksBtn.disabled = false;
  }
}

function onUsePresetPool() {
  state.player.name = els.playerName.value.trim() || "Player";
  openMatchFromPool(CARD_POOL, "Booster opened from preset local pool. Build your five decks.");
  els.usePresetPoolBtn.classList.add("hidden");
}

/** Add from pack pool, or move between deck boxes (same card instance). */
function moveOrAddCardToDeck(playerName, targetDeckIndex, cardInstanceId) {
  if (state.locked) return false;
  const { player } = state;
  if (player.name !== playerName) return false;
  const card = player.pack.find((c) => c.instanceId === cardInstanceId);
  if (!card) return false;

  const sourceDeckIndex = findDeckIndexContaining(player, cardInstanceId);

  if (sourceDeckIndex === null) {
    if (player.decks[targetDeckIndex].length >= 3) return false;
    player.decks[targetDeckIndex].push(card);
  } else {
    if (sourceDeckIndex === targetDeckIndex) return false;
    if (player.decks[targetDeckIndex].length >= 3) return false;
    const srcDeck = player.decks[sourceDeckIndex];
    const idx = srcDeck.findIndex((c) => c.instanceId === cardInstanceId);
    if (idx === -1) return false;
    srcDeck.splice(idx, 1);
    player.decks[targetDeckIndex].push(card);
  }

  renderBuilder();
  syncMatchLockButtons();
  return true;
}

function removeCardFromDeck(playerName, cardInstanceId) {
  if (state.locked) return false;
  const { player } = state;
  if (player.name !== playerName) return false;

  let removed = false;
  player.decks.forEach((deck) => {
    const idx = deck.findIndex((card) => card.instanceId === cardInstanceId);
    if (idx !== -1) {
      deck.splice(idx, 1);
      removed = true;
    }
  });

  if (!removed) return false;

  renderBuilder();
  syncMatchLockButtons();
  return true;
}

function onDeckBuildingDragStart(evt) {
  if (state.locked) return;
  const cardEl = evt.target.closest("[data-drag-card='true']");
  if (!cardEl || !evt.dataTransfer) return;
  evt.dataTransfer.setData(
    "text/plain",
    JSON.stringify({
      playerName: cardEl.dataset.player,
      cardInstanceId: cardEl.dataset.instanceId
    })
  );
  evt.dataTransfer.effectAllowed = "move";
}

function onDeckBuildingDragOver(evt) {
  if (state.locked) return;
  const dropZone = evt.target.closest("[data-drop-deck-index], [data-drop-pack='true']");
  if (!dropZone) return;
  evt.preventDefault();
  if (evt.dataTransfer) evt.dataTransfer.dropEffect = "move";
}

function onDeckBuildingDrop(evt) {
  if (state.locked) return;
  const targetDeck = evt.target.closest("[data-drop-deck-index]");
  const targetPack = evt.target.closest("[data-drop-pack='true']");
  if ((!targetDeck && !targetPack) || !evt.dataTransfer) return;
  evt.preventDefault();

  let dragData;
  try {
    dragData = JSON.parse(evt.dataTransfer.getData("text/plain"));
  } catch {
    return;
  }
  if (!dragData?.playerName || !dragData?.cardInstanceId) return;

  if (targetDeck) {
    if (targetDeck.dataset.player !== dragData.playerName) return;
    const deckIndex = Number(targetDeck.dataset.dropDeckIndex);
    moveOrAddCardToDeck(dragData.playerName, deckIndex, dragData.cardInstanceId);
    return;
  }

  if (targetPack.dataset.player !== dragData.playerName) return;
  removeCardFromDeck(dragData.playerName, dragData.cardInstanceId);
}

function onCardDoubleClick(evt) {
  const packCard = evt.target.closest(".pack-card");
  const deckCard = evt.target.closest(".deck-card");
  if (packCard) {
    const instanceId = packCard.dataset.instanceId;
    if (!instanceId) return;
    const ids = getAvailablePackCardsSorted(state.player).map((c) => c.instanceId);
    const index = ids.indexOf(instanceId);
    openPreviewNavigation(ids, index >= 0 ? index : 0);
    return;
  }
  if (deckCard) {
    const instanceId = deckCard.dataset.instanceId;
    if (!instanceId) return;
    const deckBox = deckCard.closest("[data-drop-deck-index]");
    const deckIndex = deckBox ? Number(deckBox.dataset.dropDeckIndex) : NaN;
    if (Number.isNaN(deckIndex) || !state.player.decks[deckIndex]) return;
    const ids = state.player.decks[deckIndex].map((c) => c.instanceId);
    const index = ids.indexOf(instanceId);
    openPreviewNavigation(ids, index >= 0 ? index : 0);
  }
}

function lockAndQueue(mode) {
  const { player } = state;
  if (state.locked) return;
  if (!validateDecks(player)) return;

  const selfTag = parsePlayerTag(els.playerName.value);
  if (!selfTag) {
    window.alert(
      "For online play, set your tag in section 1 like Name#1234 (name, #, then letters or numbers)."
    );
    return;
  }

  let opponentParsed = null;
  if (mode === "direct") {
    opponentParsed = parsePlayerTag(els.opponentTag.value);
    if (!opponentParsed) {
      window.alert("Enter your friend’s tag exactly, e.g. Alex#2840.");
      return;
    }
    if (opponentParsed.full.toLowerCase() === selfTag.full.toLowerCase()) {
      window.alert("You can’t challenge your own tag.");
      return;
    }
  }

  state.player.name = selfTag.full;
  state.locked = true;
  updateMatchUiForLockState();

  const deckBuild = getDeckBuildPayload();
  matchmaking.start({
    mode,
    selfTag: selfTag.full,
    opponentTag: mode === "direct" ? opponentParsed.full : null,
    deckBuild
  });

  els.queueSection.classList.remove("hidden");
  if (mode === "random") {
    els.queueStatus.textContent = `${selfTag.full} — in the random queue. Waiting for any opponent…`;
    els.queueDetail.textContent =
      "Your server should pair you with the next available player. Until then this screen stays open.";
  } else {
    els.queueStatus.textContent = `${selfTag.full} — waiting for ${opponentParsed.full}…`;
    els.queueDetail.textContent =
      "Your server should notify them or complete the match when they also queue or accept. (Not wired yet — see matchmaking.js.)";
  }

  renderBuilder();
}

function onUnlockDecks() {
  if (!state.locked) return;
  matchmaking.cancel();
  state.locked = false;
  els.queueSection.classList.add("hidden");
  els.queueDetail.textContent = "";
  updateMatchUiForLockState();
  renderBuilder();
}

function onPreviewBackdropClick(evt) {
  if (evt.target.dataset.closePreview === "true") {
    closeCardPreview();
  }
}

els.openPacksBtn.addEventListener("click", onOpenPacks);
els.builder.addEventListener("dragstart", onDeckBuildingDragStart);
els.builder.addEventListener("dragover", onDeckBuildingDragOver);
els.builder.addEventListener("drop", onDeckBuildingDrop);
els.builder.addEventListener("dblclick", onCardDoubleClick);
els.lockRandomBtn.addEventListener("click", () => lockAndQueue("random"));
els.lockFriendBtn.addEventListener("click", () => lockAndQueue("direct"));
els.unlockDecksBtn.addEventListener("click", onUnlockDecks);
els.usePresetPoolBtn.addEventListener("click", onUsePresetPool);
els.cardPreview.addEventListener("click", onPreviewBackdropClick);
els.cardPreviewPrev.addEventListener("click", (e) => {
  e.stopPropagation();
  previewStep(-1);
});
els.cardPreviewNext.addEventListener("click", (e) => {
  e.stopPropagation();
  previewStep(1);
});
els.setCode.addEventListener("change", () => {
  state.selectedSetCode = els.setCode.value;
  if (state.selectedSetCode) {
    els.packStatus.textContent = `Selected set: ${state.selectedSetCode.toUpperCase()}. Open a booster when ready.`;
    els.usePresetPoolBtn.classList.add("hidden");
  }
});

document.addEventListener("keydown", (evt) => {
  if (els.cardPreview.classList.contains("hidden")) return;
  if (evt.key === "Escape") {
    closeCardPreview();
    return;
  }
  if (previewNav.instanceIds.length > 1) {
    if (evt.key === "ArrowLeft") {
      evt.preventDefault();
      previewStep(-1);
    } else if (evt.key === "ArrowRight") {
      evt.preventDefault();
      previewStep(1);
    }
  }
});

syncMatchLockButtons();
populateSetOptions();
