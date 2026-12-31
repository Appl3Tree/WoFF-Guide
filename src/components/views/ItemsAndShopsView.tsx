import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Gem,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ABILITY_SEEDS,
  MIRAJEWELS,
  WOFF_ITEMS,
  WOFF_SHOPS,
} from '../../data/itemsAndShops';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText } from '../../lib/spoiler';
import type {
  AbilitySeedEntry,
  ActiveView,
  ItemEntry,
  MirajewelEntry,
} from '../../types/guide';
import { MirajewelEmporiumIcon } from '../ui/GameIcons';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';
import {
  handleTabListKeyDown,
  scheduleAnchorFocus,
  type NavigationRequest,
} from '../ui/tabListNav';
import {
  resolveMiragesFromBoardSource,
  resolveMiragesFromItemDrops,
} from './mirageBoardLookup';

interface ItemsAndShopsViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
  onNavigateToTarget: (view: ActiveView, anchorId?: string) => void;
}

type ItemsTab = 'mirajewels' | 'items' | 'seeds' | 'shops';
const ITEMS_TABS: readonly ItemsTab[] = ['mirajewels', 'items', 'seeds', 'shops'];
const PAGE_SIZE = 40;
const INITIAL_DROP_CHIPS = 8;

function fold(raw: string): string {
  return raw
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .toLowerCase();
}

export function ItemsAndShopsView({
  pendingNav,
  onConsumeNav,
  onNavigateToTarget,
}: ItemsAndShopsViewProps) {
  const { state } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;

  const [activeTab, setActiveTab] = useState<ItemsTab>('mirajewels');
  const [query, setQuery] = useState('');
  const [jewelCat, setJewelCat] = useState<'All' | MirajewelEntry['category']>('All');
  const [itemCat, setItemCat] = useState<'All' | ItemEntry['category']>('All');
  const [seedCat, setSeedCat] = useState<'All' | AbilitySeedEntry['category']>('All');
  const [currencyFilter, setCurrencyFilter] = useState<'All' | 'Gil' | 'Arma Gems'>('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [expandedDropItems, setExpandedDropItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!pendingNav || pendingNav.view !== 'items') return;
    const anchor = pendingNav.anchorId;

    if (anchor) {
      setQuery('');
      if (anchor.startsWith('jewel-')) {
        setActiveTab('mirajewels');
        setJewelCat('All');
        const idx = MIRAJEWELS.findIndex((j) => j.id === anchor);
        if (idx >= 0) {
          setVisibleCount((prev) => Math.max(prev, Math.ceil((idx + 1) / PAGE_SIZE) * PAGE_SIZE));
        }
      } else if (anchor.startsWith('item-')) {
        setActiveTab('items');
        setItemCat('All');
        const idx = WOFF_ITEMS.findIndex((i) => i.id === anchor);
        if (idx >= 0) {
          setVisibleCount((prev) => Math.max(prev, Math.ceil((idx + 1) / PAGE_SIZE) * PAGE_SIZE));
        }
      } else if (anchor.startsWith('seed-')) {
        setActiveTab('seeds');
        setSeedCat('All');
        const idx = ABILITY_SEEDS.findIndex((s) => s.id === anchor);
        if (idx >= 0) {
          setVisibleCount((prev) => Math.max(prev, Math.ceil((idx + 1) / PAGE_SIZE) * PAGE_SIZE));
        }
      } else if (anchor.startsWith('shop-')) {
        setActiveTab('shops');
        setCurrencyFilter('All');
      }
      return scheduleAnchorFocus(anchor, onConsumeNav);
    }

    onConsumeNav();
  }, [pendingNav, onConsumeNav]);

  const tokens = useMemo(() => {
    const f = fold(query.trim());
    return f ? f.split(/\s+/) : [];
  }, [query]);

  const jewelBoardLinks = useMemo(
    () => MIRAJEWELS.map((j) => resolveMiragesFromBoardSource(j.source)),
    [],
  );

  const itemDropLinks = useMemo(
    () => WOFF_ITEMS.map((item) => resolveMiragesFromItemDrops(item.sources)),
    [],
  );

  const indexedJewels = useMemo(
    () =>
      MIRAJEWELS.map((j, idx) => ({
        jewel: j,
        linkedMirages: jewelBoardLinks[idx]!,
        foldedHaystack: fold(
          cleanSpoilerText(
            `${j.name} ${j.category} ${j.effect} ${j.source} ${j.twinRestriction ?? ''} ${j.notes ?? ''}`,
            spoilerSafe,
          ),
        ),
      })),
    [jewelBoardLinks, spoilerSafe],
  );

  const indexedItems = useMemo(
    () =>
      WOFF_ITEMS.map((i, idx) => ({
        item: i,
        droppedBy: itemDropLinks[idx]!,
        foldedHaystack: fold(
          cleanSpoilerText(
            `${i.name} ${i.category} ${i.effect} ${i.buyPrice ?? ''} ${i.sellPrice ?? ''} ${i.sources} ${i.notes ?? ''}`,
            spoilerSafe,
          ),
        ),
      })),
    [itemDropLinks, spoilerSafe],
  );

  const indexedSeeds = useMemo(
    () =>
      ABILITY_SEEDS.map((s) => ({
        seed: s,
        foldedHaystack: fold(
          cleanSpoilerText(
            `${s.name} ${s.category} ${s.effect} ${s.source} ${s.cost ?? ''}`,
            spoilerSafe,
          ),
        ),
      })),
    [spoilerSafe],
  );

  const indexedShops = useMemo(
    () =>
      WOFF_SHOPS.map((shop) => ({
        shop,
        headerHaystack: fold(
          cleanSpoilerText(
            `${shop.shopName} ${shop.location} ${shop.currency} ${shop.unlockPhase} ${shop.notes}`,
            spoilerSafe,
          ),
        ),
        indexedRows: shop.items.map((row) => ({
          row,
          foldedHaystack: fold(
            cleanSpoilerText(`${row.item} ${row.type} ${row.cost} ${row.available}`, spoilerSafe),
          ),
        })),
      })),
    [spoilerSafe],
  );

  const filteredJewels = useMemo(() => {
    if (activeTab !== 'mirajewels') return [];
    return indexedJewels.filter(({ jewel, foldedHaystack }) => {
      if (jewelCat !== 'All' && jewel.category !== jewelCat) return false;
      if (tokens.length === 0) return true;
      return tokens.every((t) => foldedHaystack.includes(t));
    });
  }, [activeTab, indexedJewels, jewelCat, tokens]);

  const filteredItems = useMemo(() => {
    if (activeTab !== 'items') return [];
    return indexedItems.filter(({ item, foldedHaystack }) => {
      if (itemCat !== 'All' && item.category !== itemCat) return false;
      if (tokens.length === 0) return true;
      return tokens.every((t) => foldedHaystack.includes(t));
    });
  }, [activeTab, indexedItems, itemCat, tokens]);

  const filteredSeeds = useMemo(() => {
    if (activeTab !== 'seeds') return [];
    return indexedSeeds
      .filter(({ seed, foldedHaystack }) => {
        if (seedCat !== 'All' && seed.category !== seedCat) return false;
        if (tokens.length === 0) return true;
        return tokens.every((t) => foldedHaystack.includes(t));
      })
      .map(({ seed }) => seed);
  }, [activeTab, indexedSeeds, seedCat, tokens]);

  const filteredShops = useMemo(() => {
    if (activeTab !== 'shops') return [];
    const results: { shop: (typeof WOFF_SHOPS)[number]; rows: (typeof WOFF_SHOPS)[number]['items'] }[] =
      [];
    for (const entry of indexedShops) {
      if (currencyFilter !== 'All' && entry.shop.currency !== currencyFilter) continue;
      if (tokens.length === 0 || tokens.every((t) => entry.headerHaystack.includes(t))) {
        results.push({ shop: entry.shop, rows: entry.shop.items });
        continue;
      }
      const matchingRows = entry.indexedRows
        .filter(({ foldedHaystack }) => tokens.every((t) => foldedHaystack.includes(t)))
        .map(({ row }) => row);
      if (matchingRows.length > 0) {
        results.push({ shop: entry.shop, rows: matchingRows });
      }
    }
    return results;
  }, [activeTab, indexedShops, currencyFilter, tokens]);

  const handleTabChange = (next: ItemsTab) => {
    setActiveTab(next);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="space-y-6">
      <section className="woff-folio p-5 sm:p-6">
        <span className="woff-chapter-ribbon mb-1.5">
          <MirajewelEmporiumIcon className="h-4 w-4 shrink-0" />
          <span>Chocolatte’s Emporium &amp; Jewels</span>
        </span>
        <h2 className="font-storybook text-2xl font-bold text-[var(--text-primary)]">
          Mirajewels, Items, Ability Seeds &amp; Shops
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Find out where to get 125 Mirajewels, 67 items, and 94 Ability Seeds. The 8 shop lists
          cover 300 offers, and you can jump straight to a Mirage that drops an item.
        </p>

        <div
          role="tablist"
          aria-label="Items and Shops tabs"
          onKeyDown={(e) =>
            handleTabListKeyDown(e, ITEMS_TABS, activeTab, handleTabChange, 'items')
          }
          className="mt-4 grid grid-cols-2 gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1.5 sm:grid-cols-4"
        >
          {[
            { id: 'mirajewels' as const, label: 'Mirajewels (125)' },
            { id: 'items' as const, label: 'Items (67)' },
            { id: 'seeds' as const, label: 'Ability Seeds (94)' },
            { id: 'shops' as const, label: 'Shops (8 · 300)' },
          ].map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`items-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`items-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => handleTabChange(tab.id)}
                className={`woff-touch rounded-md px-3 py-2 text-xs font-bold transition-colors ${
                  selected
                    ? 'woff-btn-active'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-folio)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div className="relative min-w-[220px] flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              maxLength={100}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search EXP Boost, Stealth, Treasure Tracker, Ultima Seed, Chocolatte…"
              aria-label="Filter items, Mirajewels, Ability Seeds, and shops"
              className="woff-control w-full py-2.5 pl-9 pr-3 text-sm"
            />
          </div>
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="woff-btn-ghost woff-touch inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </section>

      {/* MIRAJEWELS TAB */}
      {activeTab === 'mirajewels' && (
        <section
          id="items-panel-mirajewels"
          role="tabpanel"
          aria-labelledby="items-tab-mirajewels"
          className="space-y-4"
        >
          <div className="woff-callout-prism flex items-start gap-2.5 p-4 text-xs text-[var(--text-primary)] sm:text-sm">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-prism-strong)]"
              aria-hidden="true"
            />
            <p>
              <strong>Hard 99-Mirajewel Inventory Cap:</strong> Your bag holds at most 99
              Mirajewels at once. Discard duplicate low-tier elemental or stat jewels before
              mastering boards or claiming Noctis’s Champion Jewel!
            </p>
          </div>

          <div className="woff-folio flex flex-wrap items-center justify-between gap-2 p-3.5">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter Mirajewel category">
              {(['All', 'Active', 'Passive', 'Stat Boost', 'Champion Jewel'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={jewelCat === cat}
                  onClick={() => {
                    setJewelCat(cat);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                    jewelCat === cat ? 'woff-btn-active' : 'woff-btn-ghost'
                  }`}
                >
                  {cat === 'All' ? 'All (125)' : cat}
                </button>
              ))}
            </div>
            <span className="text-xs text-[var(--text-muted)]">
              Showing {Math.min(visibleCount, filteredJewels.length)} of {filteredJewels.length}
            </span>
          </div>

          {filteredJewels.length === 0 ? (
            <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)]">
              No Mirajewels match your current filter.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredJewels.slice(0, visibleCount).map(({ jewel, linkedMirages }) => (
                <article key={jewel.id} id={jewel.id} className="woff-folio space-y-2 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="inline-flex items-center gap-1.5 font-storybook text-base font-bold text-[var(--text-primary)]">
                      <Gem
                        className="h-4 w-4 shrink-0 text-[var(--accent-royal-strong)]"
                        aria-hidden="true"
                      />
                      <span>
                        <SpoilerText text={jewel.name} />
                      </span>
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      <span className="woff-badge-prism rounded-md px-2 py-0.5 text-[11px] font-bold">
                        {jewel.category}
                      </span>
                      {jewel.twinRestriction && jewel.twinRestriction !== 'Either' && (
                        <span className="woff-badge-royal rounded-md px-2 py-0.5 text-[11px] font-bold">
                          {jewel.twinRestriction} Only
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs font-medium text-[var(--text-primary)]">
                    <SpoilerText text={jewel.effect} />
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Where to Get It: </strong>
                    <SpoilerText text={jewel.source} />
                  </p>

                  {/* Clickable View Mirage Board -> Mirage Manual Jump Chips */}
                  {linkedMirages.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {linkedMirages.map((mir) => (
                        <button
                          key={mir.id}
                          type="button"
                          onClick={() => onNavigateToTarget('mirages', mir.id)}
                          className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-[var(--accent-royal-strong)]"
                        >
                          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>
                            View{' '}
                            <SpoilerText
                              safeText={mir.spoilerSafeName ?? mir.name}
                              realText={mir.name}
                            />{' '}
                            Board → Mirage Manual
                          </span>
                          <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}

                  {jewel.notes && (
                    <p className="border-t border-[var(--border-subtle)] pt-1.5 text-xs text-[var(--text-muted)]">
                      <SpoilerText text={jewel.notes} />
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}

          {visibleCount < filteredJewels.length && (
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="woff-btn-primary woff-touch px-5 py-2.5 text-sm"
              >
                Load {Math.min(PAGE_SIZE, filteredJewels.length - visibleCount)} More Mirajewels
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredJewels.length)}
                className="woff-btn-ghost woff-touch px-4 py-2.5 text-sm font-semibold"
              >
                Show All ({filteredJewels.length})
              </button>
            </div>
          )}
        </section>
      )}

      {/* ITEMS TAB */}
      {activeTab === 'items' && (
        <section
          id="items-panel-items"
          role="tabpanel"
          aria-labelledby="items-tab-items"
          className="space-y-4"
        >
          <div className="woff-folio flex flex-wrap items-center justify-between gap-2 p-3.5">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter item category">
              {(['All', 'Consumable', 'Combat Item', 'Prism & Key', 'NG+ / Maxima'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={itemCat === cat}
                    onClick={() => {
                      setItemCat(cat);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                      itemCat === cat ? 'woff-btn-active' : 'woff-btn-ghost'
                    }`}
                  >
                    {cat === 'All' ? 'All (67)' : cat}
                  </button>
                ),
              )}
            </div>
            <span className="text-xs text-[var(--text-muted)]">
              Showing {Math.min(visibleCount, filteredItems.length)} of {filteredItems.length}
            </span>
          </div>

          {filteredItems.length === 0 ? (
            <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)]">
              No items match your current filter.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredItems.slice(0, visibleCount).map(({ item, droppedBy }) => {
                const isExpanded = Boolean(expandedDropItems[item.id]);
                const visibleDrops = isExpanded
                  ? droppedBy
                  : droppedBy.slice(0, INITIAL_DROP_CHIPS);
                const hiddenDropCount = droppedBy.length - visibleDrops.length;

                return (
                  <article key={item.id} id={item.id} className="woff-folio space-y-1.5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                        <SpoilerText text={item.name} />
                      </h3>
                      <span className="woff-badge-royal rounded-md px-2 py-0.5 text-[11px] font-bold">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[var(--text-primary)]">
                      <SpoilerText text={item.effect} />
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs text-[var(--text-muted)]">
                      {item.buyPrice && <span>Buy: {item.buyPrice}</span>}
                      {item.sellPrice && <span>Sell: {item.sellPrice}</span>}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">Where to Get It: </strong>
                      <SpoilerText text={item.sources} />
                    </p>

                    {/* Clickable Dropped By -> Mirage Manual Jump Chips (uncapped via inline expand) */}
                    {droppedBy.length > 0 && (
                      <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                          Dropped By ({droppedBy.length}{' '}
                          {droppedBy.length === 1 ? 'Mirage' : 'Mirages'})
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {visibleDrops.map(({ mirage, nightmareOnly }) => (
                            <button
                              key={mirage.id}
                              type="button"
                              onClick={() => onNavigateToTarget('mirages', mirage.id)}
                              className="woff-btn-ghost woff-touch inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-[var(--accent-royal-strong)]"
                            >
                              <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>
                                <SpoilerText
                                  safeText={mirage.spoilerSafeName ?? mirage.name}
                                  realText={mirage.name}
                                />
                                {nightmareOnly ? ' (Nightmare)' : ''}
                              </span>
                              <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                            </button>
                          ))}
                          {droppedBy.length > INITIAL_DROP_CHIPS && (
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() =>
                                setExpandedDropItems((prev) => ({
                                  ...prev,
                                  [item.id]: !prev[item.id],
                                }))
                              }
                              className="woff-badge-prism woff-touch rounded-md px-2.5 py-1 text-[11px] font-bold transition-opacity hover:opacity-90"
                            >
                              {isExpanded ? 'Show fewer' : `+${hiddenDropCount} more`}
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {item.notes && (
                      <p className="border-t border-[var(--border-subtle)] pt-1.5 text-xs text-[var(--text-muted)]">
                        <SpoilerText text={item.notes} />
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {visibleCount < filteredItems.length && (
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="woff-btn-primary woff-touch px-5 py-2.5 text-sm"
              >
                Load More Items
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredItems.length)}
                className="woff-btn-ghost woff-touch px-4 py-2.5 text-sm font-semibold"
              >
                Show All ({filteredItems.length})
              </button>
            </div>
          )}
        </section>
      )}

      {/* ABILITY SEEDS TAB */}
      {activeTab === 'seeds' && (
        <section
          id="items-panel-seeds"
          role="tabpanel"
          aria-labelledby="items-tab-seeds"
          className="space-y-4"
        >
          <div className="woff-folio flex flex-wrap items-center justify-between gap-2 p-3.5">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter seed category">
              {(['All', 'Magic', 'Physical', 'Support', 'Resistance', 'Stat'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={seedCat === cat}
                    onClick={() => {
                      setSeedCat(cat);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                      seedCat === cat ? 'woff-btn-active' : 'woff-btn-ghost'
                    }`}
                  >
                    {cat === 'All' ? 'All (94)' : cat}
                  </button>
                ),
              )}
            </div>
            <span className="text-xs text-[var(--text-muted)]">
              Showing {Math.min(visibleCount, filteredSeeds.length)} of {filteredSeeds.length}
            </span>
          </div>

          {filteredSeeds.length === 0 ? (
            <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)]">
              No Ability Seeds match your current filter.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredSeeds.slice(0, visibleCount).map((seed) => (
                <article key={seed.id} id={seed.id} className="woff-folio space-y-1.5 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                      <SpoilerText text={seed.name} />
                    </h3>
                    <div className="flex gap-1.5">
                      <span className="woff-badge-muted rounded-md px-2 py-0.5 text-[11px] font-medium">
                        {seed.category}
                      </span>
                      {seed.cost && (
                        <span className="woff-badge-prism rounded-md px-2 py-0.5 text-[11px] font-bold">
                          {seed.cost}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs font-medium text-[var(--text-primary)]">
                    <SpoilerText text={seed.effect} />
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Where to Get It: </strong>
                    <SpoilerText text={seed.source} />
                  </p>
                </article>
              ))}
            </div>
          )}

          {visibleCount < filteredSeeds.length && (
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="woff-btn-primary woff-touch px-5 py-2.5 text-sm"
              >
                Load More Seeds
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredSeeds.length)}
                className="woff-btn-ghost woff-touch px-4 py-2.5 text-sm font-semibold"
              >
                Show All ({filteredSeeds.length})
              </button>
            </div>
          )}
        </section>
      )}

      {/* SHOPS TAB */}
      {activeTab === 'shops' && (
        <section
          id="items-panel-shops"
          role="tabpanel"
          aria-labelledby="items-tab-shops"
          className="space-y-4"
        >
          <div className="woff-folio flex flex-wrap gap-1.5 p-3.5" role="group" aria-label="Filter shop currency">
            {(['All', 'Gil', 'Arma Gems'] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                aria-pressed={currencyFilter === curr}
                onClick={() => setCurrencyFilter(curr)}
                className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                  currencyFilter === curr ? 'woff-btn-active' : 'woff-btn-ghost'
                }`}
              >
                {curr === 'All' ? 'All Shops (8)' : `${curr} Shops`}
              </button>
            ))}
          </div>

          {filteredShops.length === 0 ? (
            <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)]">
              No shops or items match your current filter.
            </div>
          ) : (
            filteredShops.map(({ shop, rows }) => (
              <article key={shop.id} id={shop.id} className="woff-folio space-y-3 p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="inline-flex items-center gap-2 font-storybook text-lg font-bold text-[var(--text-primary)]">
                      <ShoppingBag
                        className="h-4 w-4 text-[var(--accent-prism-strong)]"
                        aria-hidden="true"
                      />
                      <span>
                        <SpoilerText text={shop.shopName} />
                      </span>
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {shop.location} · {shop.unlockPhase}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="woff-badge-prism rounded-md px-2 py-0.5 text-xs font-bold">
                      {shop.currency}
                    </span>
                    <span className="woff-badge-muted rounded-md px-2 py-0.5 text-xs font-semibold">
                      {rows.length} {rows.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[var(--text-secondary)]">
                  <SpoilerText text={shop.notes} />
                </p>

                <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-primary)]">
                        <th scope="col" className="px-3 py-2 font-bold">
                          Item
                        </th>
                        <th scope="col" className="px-3 py-2 font-bold">
                          Category
                        </th>
                        <th scope="col" className="px-3 py-2 font-bold">
                          Cost
                        </th>
                        <th scope="col" className="px-3 py-2 font-bold">
                          Availability
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {rows.map((row, idx) => (
                        <tr key={`${row.item}-${idx}`} className="bg-[var(--bg-folio)]">
                          <td className="px-3 py-2 font-semibold text-[var(--text-primary)]">
                            <SpoilerText text={row.item} />
                          </td>
                          <td className="px-3 py-2 text-[var(--text-secondary)]">{row.type}</td>
                          <td className="px-3 py-2 font-semibold tabular-nums text-[var(--accent-prism-strong)]">
                            {row.cost}
                          </td>
                          <td className="px-3 py-2 text-[var(--text-secondary)]">
                            <SpoilerText text={row.available} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            ))
          )}
        </section>
      )}

      <ScratchpadBox
        noteKey="items-notes"
        label="Mirajewels, Seeds & Shopping Notes"
        placeholder="Keep track of duplicate Mirajewels to discard, desired Ability Seeds, or Gil / Arma Gem totals…"
      />
    </div>
  );
}

export default ItemsAndShopsView;
