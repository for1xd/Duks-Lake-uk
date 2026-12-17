# Brief: «Облік ресурсів» redesign (Витратні матеріали + Інвентар)

Worktree: `/Users/ihorholovnov/Documents/DucksLake/.claude/worktrees/res-redesign` (branch `claude/res-redesign`, base master `e31d4f4`).
Edit **only `index.html`**. Then run `python3 tools/split_src.py` to regenerate `src/`, and update `docs/consumables.md` (the «Наявність» section). All UI text is Ukrainian. Line numbers below are for `index.html` at `e31d4f4`.

## 1. Problem and concept
The owner's complaint: «Наявність» is one wide text table (Назва | Категорія (emoji) | Од. | Залишок | Мін. | Статус | Остання операція), so it's hard to see what is where. Category icons are emoji.
Fix: **group items into blocks, one block per category. Each item is a card. Use SVG icon tiles instead of emoji.**

- **Group header** (one look in both tabs): a full-width tinted band that works like the cleaning building header (`.cl-bh`, commit e31d4f4). It has a 36px gradient icon tile (`.uk-ic.sm`, the same as the Facility module tiles), the full category name, a count chip, a warning chip («2 закінчуються» / «1 на ремонт») when needed, and a collapse chevron. Collapsed state is kept in `S`.
- **Item card** (consumables): name, then a **big quantity + unit**, then a **level bar against the minimum** (with a marker at the min), then the status, then **«де лежить»** (pin icon + place) and the date of the last operation. Low-stock cards get an amber left edge and a light tint, and cards with nothing left get a red one. Inside each group, cards are sorted `none → low → ok`, then by name, so problems come first.
- **Grouping switch** `Категорії | Місця` (a small `.sg`). It's cheap because both modes use the same renderer and only the group key changes. In «Місця» mode, groups use the free-text `place` (see §4) with a pin tile, and each card shows a small coloured category icon instead of the place chip.
- Keep the search, the category and status filters, the 4 KPI cards (the «Закінчуються» KPI still toggles the `low` filter), the action bar and the state line.
- **Inventory gets the same treatment.** It already has groups (`inv-g2/inv-gh/inv-cards`), but with emoji headers and plain text meta. Swap in the shared group header and SVG icons, and show kind / condition / owner / place as **chips**. Keep its KPI cards and its two chart cards; their emoji are replaced too.

## 2. Reuse (do not reinvent)
| Need | Use | Where |
|---|---|---|
| Icon tile | `.uk-ic` + `.uk-ic.sm` (36px, r10, gradient `--c1→--c2`, white stroke, coloured shadow) | CSS 2003-2004, 3552; markup `el('span',{class:'uk-ic sm',style:'--c1:..;--c2:..'},svg(ic))` |
| Group band look | `.cl-bh`, `.cl-bhn`, `.cl-bhc`, `.cl-bhc.un` (warn chip), `.cl-bhv` (chevron), `--c` tint | CSS 3470-3480 (added in e31d4f4); pattern `clLocHead()` ~line 8900 |
| Filter chips | `div.dz-fsel` holding `select.dz-bsel` (+ class `on` when active). `fancySel()` (line 11296) turns them into pill dropdowns automatically | CSS 2065, 2228-2229; example `clRevsView` (cdaaaba) |
| Segmented | `.sg sm`, `aria-pressed` | CSS 883, 2157 |
| Status dot text | `.cs-st.ok/.low/.none` (keep) | CSS 3631-3632 |
| Chips/pills | `.pill` with `t-ok/t-info/t-warn/t-mute`, or `--pc` for a custom colour (owner) | CSS 2124-2127 (dark variants already exist) |
| Phone primary action | `.cl-fabw > .btn.cl-fab` (sticky above the tab bar ≤899px) | CSS 3467, 3527-3529 |
| Icons | `svg(inner)`: viewBox 24, `fill:none`, `stroke:currentColor`, width 2, round caps/joins (line 4034) | |
| Tokens | `--surface`, `--surface-2`, `--fg`, `--muted`, `--line`, `--accent`, `--shadow`, `--ok`, `--warn`, `--warn-soft`, `--amber`, `--amber-soft`, `--display`; dark via `:root[data-theme="dark"]` and `prefers-color-scheme` (lines 62-82). JS theme check: `dzDark()` | |

Note: this branch has **no Graphite Glass (`html.gg`) block**. Use the base tokens only. `html.v2` and `html.ios` have no overrides for `cs-*`/`inv-*`, but check `html.v2` visually once. Existing `.inv-groups` has two conflicting rules (2171 grid vs 3388 flex!important); the new markup should not use `inv-groups`.

## 3. Icon set (replaces the emoji)
Add one map after `CONS_CATS` (line 5929) and one after `INV_CATS` (line 5905). **Don't change the arrays themselves.** Index `[2]` (the emoji) stays as unused data, and the regex at `[3]` is still used by `consGuessCat`.
```js
const RES_PIN='<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>';
const CONS_IC={
 chem:['#0E8C9B','#3CC3D0','<path d="M9 9h6l1 3v8a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-8z"/><path d="M10 9V6h4v3"/><path d="M10 6V4h5l3 2"/><path d="M10.5 15h3"/>'],
 salt:['#3E7BD6','#6FA8F0','<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="m9.5 4.5 2.5 2 2.5-2M9.5 19.5l2.5-2 2.5 2"/>'],
 bags:['#2E8B5E','#7BC47F','<path d="M9 7c-3 2.2-5 5.7-5 8.5A4.5 4.5 0 0 0 8.5 20h7a4.5 4.5 0 0 0 4.5-4.5c0-2.8-2-6.3-5-8.5"/><path d="M9 7h6"/><path d="m9.5 7-1-3 3.5 1.5L15.5 4l-1 3"/>'],
 paper:['#C2416B','#EA7E9E','<ellipse cx="7.5" cy="9" rx="3.5" ry="5"/><path d="M7.5 4H17c1.9 0 3.5 2.2 3.5 5v11h-10V9"/><path d="M7.5 9h.01"/>'],
 tools:['#B0742A','#E2A75A','<path d="M12 3v10"/><path d="M7 13h10l2 8H5z"/><path d="M9.5 16.5 9 21M14.5 16.5 15 21M12 16.5V21"/>'],
 other:['#5F6F7A','#93A4AE','<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>']};
const INV_IC={
 tech:['#2E8B5E','#7BC47F','<path d="M3 4l4.5 9"/><rect x="6" y="11" width="14" height="5" rx="1.5"/><circle cx="8.5" cy="18.5" r="2"/><circle cx="17.5" cy="18.5" r="2"/>'],
 attach:['#6250D6','#9085E9','<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>'],
 hand:['#B0742A','#E2A75A','<path d="M12 3v11"/><path d="M5 14h14"/><path d="M6 14v5M9.5 14v5M14.5 14v5M18 14v5"/>'],
 home:['#3E8FD6','#2BB3C9','<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4.5"/><path d="M8 6.5h.01M11 6.5h5"/>'],
 furn:['#E07A2E','#F2A65A','<path d="M3 11a9 9 0 0 1 18 0z"/><path d="M12 11v9"/><path d="M12 2v1"/><path d="M8 21h8"/>'],
 light:['#E0A21A','#F2C14E','<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>'],
 elec:['#D03B3B','#EC835A','<path d="M9 2v5M15 2v5"/><path d="M6 7h12v4a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>'],
 clim:['#1F8FB8','#5CC6E6','<path d="M3 8h10a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h6"/>'],
 sec:['#E5484D','#F28B8E','<path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'],
 eng:['#1F6F78','#3AA7A0','<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>'],
 decor:['#C2416B','#EA7E9E','<path d="M12 2 6.5 10h3L5 16h14l-4.5-6h3z"/><path d="M12 16v5"/>'],
 other:['#5F6F7A','#93A4AE','<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>']};
```
All 19 icons plus the pin were rendered and checked in a browser (white on the gradient, and alone as a coloured 20px glyph). Preview: `/private/tmp/claude-501/s/360807469276/scratchpad/harness/out/icons.html`. Place-group tile colours: `#1F6F78 → #3AA7A0`.
Helpers (put them next to `consCat`):
- `resTile(m,cls)` returns `el('span',{class:'uk-ic sm'+(cls?' '+cls:''),style:'--c1:'+m[0]+';--c2:'+m[1],'aria-hidden':'true'},svg(m[2]))`.
- `resGlyph(m)` returns `el('span',{class:'cs-gly',style:'color:'+(dzDark()?m[1]:m[0]),'aria-hidden':'true'},svg(m[2]))`.
- `consIc(k)` returns `CONS_IC[k]||CONS_IC.other`, and `invIc(k)` returns `INV_IC[k]||INV_IC.other`.

**Every place where the category emoji (`[2]`) is shown. Change all of them:**
| Line | Where | Change to |
|---|---|---|
| 6001 | `consStockView` category filter options | `c[1]` only (this select becomes a `dz-bsel`) |
| 6005 | table «Категорія» cell | removed together with the table |
| 6014 | `consItemSheet` header `span.cs-ic` | `resTile(consIc(x.cat))` |
| 6025 | `consEdit` category select | `c[1]` |
| 6107 | `consRManual` new-item category select | `c[1]` |
| 6312 | `invView` «За категоріями» bars `em.inv-e` | `resGlyph(invIc(x.c[0]))` |
| 6326 | `invView` category chips row | replaced by a `dz-bsel` select with `c[1]` text (§5) |
| 6330 | `invView` group header `span.inv-gi` | the shared group header (§4) |
| 6338 | `invInfo` subtitle | row: `resTile(invIc(r.cat))` + `c[1]` |
| 6344 | `invEdit` category select | `c[1]` |
| 6378 | `invImport` preview summary label | `c[1]` |
| 7304 | `mtCons` investor-report bars (screen and PDF) | `n:c[1]` |
| 7313 | `mtInv` investor-report bars | `n:n` (drop `e`) |

Excel (`consExportStock` 6280, `consExportRep` 6286, `invExport` 6357) already writes `[1]` names with no emoji. **Leave them as they are.** The plain-text filter selects in Журнал/Звіт (6236, 6257) already use `c[1]`.

## 4. Consumables «Наявність»: `consStockView(can)` (lines 5995-6010)
Keep the empty-store state as it is (5996-5997). Replace everything after it:
1. **Toolbar** `div.cs-tbar`: the search input (keep id `csQ` and the focus-restoring code; the search now also matches `place` and `note`), then `div.dz-fsel` with `select.dz-bsel` ×2 (`csCatF` «Усі категорії», `csStF` «Усі статуси»; add class `on` when set), then `div.sg.sm.cs-grpsw` with two buttons, «Категорії» / «Місця» → `S.consGrp='cat'|'place'` (default `'cat'`). Show a «✕ Скинути» `btn ghost sm` when any filter is active.
2. **Groups.** For `'cat'`, go through `CONS_CATS` in order and skip empty ones. For `'place'`, use the key `lc(String(x.place||'').trim().replace(/\s+/g,' '))` and label it with the first original spelling. Sort the groups with `localeCompare(…,'uk')`. Put the empty place last, labelled «Місце не вказано». (`consPlaces()` at 5941 is the building list for **operations** (`bld`), not for `place`; `place` is free text in `consEdit`, placeholder «напр. Склад Буд. 2».)
3. **Shared header** `csGroupHead({tile,title,n,nWord,warn,collapsed,toggle})` returns `button.cl-bh.cs-gh` with `aria-expanded`, `style --c:<c1>`, children `[resTile(tile), span.cl-bhn(title), span.cl-bhc(n + span.cs-ghl(' '+plural word)), warn?span.cl-bhc.un(warn):null, span.cl-bhv(chevron)]`. Chevron paths: `<path d="m6 9 6 6 6-6"/>` (open) and `<path d="m9 6 6 6-6 6"/>` (closed), as in `clLocHead`. For consumables, `warn` is `k+' '+plural(k,'закінчується','закінчуються','закінчуються')` where k counts `low` + `none`. Collapse state lives in `S.consColl[grp+'|'+key]` (init with `S.consColl=S.consColl||{}`).
4. **Card** `button.cs-tile.<ok|low|none>` (opens `consItemSheet(x.id)`; Enter and Space come free with a button). Children:
   - `div.cs-tt`: `b.cs-tn` (name, 2-line clamp) + `span.cs-st.<st>` (text from `CONS_ST`).
   - `div.cs-tq`: `b` (`cq(x.qty)`, `var(--display)`, 26px, tabular-nums) + `span` unit + `small.muted` «мін. N unit» (only if min is set).
   - `div.cs-lv` (only if `min>0`): `scale=Math.max(min*2,qty)`; `i` width `qty/scale*100%`; `em` marker at `min/scale*100%`. Fill is `var(--ok)` / `#E08A1E` / `#E5484D` by status. Track is `color-mix(in srgb,var(--fg) 10%,transparent)`. Use `role="meter"` with aria-valuenow/min/max and an aria-label («Залишок N з мінімуму M»).
   - `div.cs-tf`: in `'cat'` mode, `span.cs-plc` = `svg(RES_PIN)` + place, or `span.cs-plc.none` «Місце не вказано». In `'place'` mode, `resGlyph(consIc(x.cat))` + category name instead. Then `small.muted` with the last operation date (`dm(lastOpDate)` or «ще не було»).
   - Inside a group, sort by `{none:0,low:1,ok:2}[consSt(x)]`, then by name.
5. **Phone primary action**: keep `cs-bar`, but on ≤899px wrap «Видати» in `.cl-fabw` (sticky above the tab bar) so it sits under the thumb; hide that copy on desktop (the same trick as `cl-rh-btn` / `cl-fabw`). Only render it when `can` is true.
6. Remove the table and the old mobile list from this view. The CSS `.cs-tw/.cs-tbl/.cs-cards/.cs-cr` (3626-3636) can go only if nothing else uses it (grep first; `consRepView` may use `.cs-tbl`, so keep it if it does). The dead legacy CSS at ~3680-3740 (`.cs-grid .cs-it .cs-q .cs-lvl .cs-acts .cs-low*`, with 0 JS uses) can be deleted. That's optional, but **don't reuse those names**.

## 5. Inventory: `invView()` (lines 6297-6337)
- Keep: the header row (date, Excel/Оновити, + Позиція), the 4 KPI cards, and both chart cards (bars now use `resGlyph`). Clicking a category bar still sets `S.invCat` and scrolls to `.inv-list`.
- Replace the chips row at 6326 with the same `cs-tbar` as consumables: search, `dz-fsel` (`select.dz-bsel` category bound to `S.invCat`), the existing `sg sm` Усі/В роботі/Склад, the owner «✕» chip, and the `Категорії | Місця` switch (`S.invGrp`).
- Groups (6329-6335): use `csGroupHead` with `resTile(invIc(c[0]))`, n = positions, warn = `fix` count as «N на ремонт», and collapse state in `S.invColl`. The body is the same `.cs-tiles` grid.
- Card `button.inv-tile` (keep the `inv-c fix` behaviour: an amber edge when `cond==='fix'`; it opens `can?invEdit(r):invInfo(r)`):
  - Top: name (clamp 2) + qty (`inv-cq`).
  - Optional `qtyText`/`note` line (muted, 1-line ellipsis; the note in `--amber-ink`).
  - `div.inv-chips`: `pill t-ok`/`t-info` «В роботі»/«На складі», then `pill t-warn` «Потребує ремонту» or `pill t-mute` «Списано» when cond≠ok, then the owner as `pill` with `style --pc:invOwnCol(owner)`, then `span.cs-plc` pin + place. **Remove the `📍` emoji.**
- Data (`inv/main.rows`), `invEdit`/`invInfo` logic and `invExport` columns stay the same.

## 6. CSS to add (next to the cs block, after line 3748; both themes via tokens)
```
.cs-tbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.cs-tbar>input[type=search]{flex:2 1 240px;min-width:0;margin:0}
.cs-grps{display:flex;flex-direction:column;gap:18px}.cs-grp{display:flex;flex-direction:column;gap:10px}
.cs-gh{min-height:52px;padding:8px 12px;border-radius:16px}.cs-gh .cl-bhn{font-size:16px}
.cs-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
@media (max-width:899px){.cs-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.cs-tiles{grid-template-columns:1fr;gap:8px}}
.cs-tile,.inv-tile{display:flex;flex-direction:column;gap:8px;padding:14px;border:0;border-radius:16px;background:var(--surface);box-shadow:var(--shadow);color:inherit;font:inherit;text-align:left;cursor:pointer;min-width:0;transition:transform .15s ease,box-shadow .15s ease}
@media (hover:hover){.cs-tile:hover,.inv-tile:hover{transform:translateY(-1px);box-shadow:0 0 0 1.5px var(--accent),var(--shadow)}}
.cs-tile:focus-visible,.inv-tile:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cs-tile,.inv-tile{transition:none}.cs-tile:hover,.inv-tile:hover{transform:none}}
.cs-tile.low{background:color-mix(in srgb,#E08A1E 7%,var(--surface));box-shadow:inset 4px 0 0 #E08A1E,var(--shadow)}
.cs-tile.none{background:color-mix(in srgb,#E5484D 7%,var(--surface));box-shadow:inset 4px 0 0 #E5484D,var(--shadow)}
.inv-tile.fix{box-shadow:inset 4px 0 0 #E8892C,var(--shadow)}
.cs-tt{display:flex;align-items:flex-start;gap:8px}.cs-tn{flex:1;min-width:0;font-size:14.5px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.cs-tq{display:flex;align-items:baseline;gap:6px}.cs-tq b{font-family:var(--display);font-size:26px;line-height:1;font-variant-numeric:tabular-nums}.cs-tq span{font-weight:700;color:var(--muted)}.cs-tq small{margin-left:auto;font-size:12px;font-weight:600}
.cs-tile.low .cs-tq b{color:#C46F0C}.cs-tile.none .cs-tq b{color:#D9483B}
.cs-lv{position:relative;height:6px;border-radius:3px;background:color-mix(in srgb,var(--fg) 10%,transparent)}.cs-lv i{display:block;height:100%;border-radius:3px;background:var(--ok)}
.cs-tile.low .cs-lv i{background:#E08A1E}.cs-tile.none .cs-lv i{background:#E5484D}.cs-lv em{position:absolute;top:-3px;width:2px;height:12px;border-radius:1px;background:var(--fg);opacity:.55}
.cs-tf{display:flex;align-items:center;gap:8px;margin-top:auto;font-size:12px}.cs-tf small{margin-left:auto;white-space:nowrap}
.cs-plc{display:inline-flex;align-items:center;gap:4px;min-width:0;padding:3px 8px;border-radius:999px;background:var(--surface-2);font-weight:700;color:var(--fg);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-plc svg,.cs-gly svg{width:14px;height:14px;flex:none}.cs-plc.none{color:var(--muted);font-weight:600}
.cs-gly{display:inline-grid;place-items:center;flex:none}.inv-e svg{width:16px;height:16px}
.inv-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}
@media (max-width:560px){.cs-tile,.inv-tile{padding:12px}.cs-tq b{font-size:22px}.cs-gh .cl-bhn{font-size:15px}.cs-ghl{display:none}.cs-tbar .dz-fsel{flex:1 1 100%}}
```
In dark mode, the low/none text colours `#C46F0C` and `#D9483B` are too dark. Add `:root[data-theme="dark"]` rules plus the `prefers-color-scheme` variant (see line 70) using `#F2BD4B` / `#FF8B8B`, the same values `.pill.t-warn` and `.pill.t-law` use at line 2127. All touch targets must be ≥44px (`.cs-gh` 52px; cards are larger).

## 7. Must NOT change
- The Firestore-like data and its writes: `consItems`, `consOps`, `consHist`, and `inv/main` (field names, `consCommit`, `consNewItem`, `consEdit` save logic, `invEdit` writes).
- Permissions: `consCanIssue`, `consCanStorno`, `canW`, the `CONS_ISSUE_ROLES` gating of buttons.
- Issue, receipt, adjust, import, invoice and storno flows (`consIssue`, `consReceipt*`, `consPreview`, `consOpSheet`, `consStorno`, `invImport`), apart from the select-label emoji in 6107 and 6378.
- The Журнал / Звіт / Історія tabs (`consLogView`, `consRepView`, `consHistView`) and the KPI logic. All Excel outputs (columns, sheets, file names). The investor report, apart from the emoji in the bar labels.
- `resView` tabs and the low badge on the «Витратні матеріали» tab.

## 8. Verify locally (harness, already tested against e31d4f4)
Harness files: `/private/tmp/claude-501/s/360807469276/scratchpad/harness/{stub.js,build.py}` (copy them anywhere outside the repo, or into the worktree's `tools/harness/` if the owner wants to keep them).
- `stub.js` is an in-memory `window.claude`. It covers `use('db')` with `collection().onSnapshot/add/get/where/orderBy/limit/doc`, `doc().get/set/update (deep-merge, null deletes a key)/delete/onSnapshot`, and `getAll`, plus `use('user')` with `me()` and `profiles()`. Other `use()` calls reject; the app handles that.
- Seed data: a director `staff` record (the test user), 20 consumables across all 6 categories (some low, some at zero, some without place or min), 2 ops, and 20 inventory rows across all 12 categories (including `fix`/`off` and 3 owners).
- `build.py` injects the stub as the first `<head>` script. It also adds `window.__app={S,render,openSheet,closeSheet}` at the start of `boot()`, because the whole app is wrapped in an IIFE and has no globals.
```
python3 <harness>/build.py index.html <out_dir>              # writes <out_dir>/index.html
cd <out_dir> && python3 -m http.server 8765 --bind 127.0.0.1  # run in background
```
Open `http://127.0.0.1:8765/` in the Browser pane. Browser-tool JS runs in an isolated world, so drive the app through the stub's event bridge:
`document.dispatchEvent(new CustomEvent('h-eval',{detail:"const S=__app.S;S.tab='uk';S.fg='obl';S.ukSec='res';S.resTab='cons';__app.render()"}))`. The result appears in `document.body.dataset.hout`.
- Use `S.resTab='inv'` for inventory and `S.consGrp='place'` / `S.invGrp='place'` for the place grouping.
- Read-only check: `__H.DB.staff.s1.role='engineer';__H.fire('staff')`. The user can view but can't issue.
- Themes: `document.documentElement.dataset.theme='light'|'dark'` then `__app.render()`.
- Take screenshots at **375×812** and **≥1280 wide** in **both themes**, for both tabs, both groupings and one collapsed group.

## 9. Acceptance checklist
- [ ] No emoji category icons anywhere in the UI (grep `c\[2\]` / `x.c\[2\]` / `\[2\]+' '` finds nothing in render code); the `📍` is gone.
- [ ] «Наявність» shows category blocks with an SVG tile, name, count, a warn chip when needed, and a working collapse that persists across `render()`.
- [ ] Cards show name, big qty + unit, min level bar with marker, status, place chip and last-op date; low/none cards stand out and sort first.
- [ ] `Категорії | Місця` works in both tabs; empty place goes to «Місце не вказано», last.
- [ ] Search, category and status filters, the «Закінчуються» KPI toggle and «Скинути» all still work, and the search keeps focus while typing.
- [ ] Tapping a card opens the same item sheet (consumables) or `invEdit`/`invInfo` (inventory), and the sheet header uses the SVG tile.
- [ ] 375px: one column, no horizontal scroll, every target ≥44px, «Видати» is reachable at the bottom (when allowed). 561-899px: 2 columns. ≥900px: 3 columns.
- [ ] Light and dark both readable (status colours, tinted bands, owner pills).
- [ ] The read-only role sees no Видати/Надходження/edit buttons, as before. The Журнал/Звіт/Історія tabs look the same as before. Excel files are byte-for-byte the same in structure.
- [ ] Investor report («Нарада») category bars show names without emoji.
- [ ] `python3 tools/split_src.py` has been run; `docs/consumables.md` describes the new «Наявність» layout; no console errors in the harness.
