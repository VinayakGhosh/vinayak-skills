# One bespoke widget

Add a widget only when one slice has a rule the reader learns faster by poking it than by reading it: a picker that filters a list, a check that fails when two copies drift, an id that is built from parts. One per page; more dilutes the slices.

## How the built page works

`build.mjs` writes one HTML file. Its main script renders the whole page from the inline JSON into `<main id="main">` synchronously, and the file ends with that `</script>`. Anything you append after it runs once the page exists, so a widget is a `<style>` plus a `<script>` added at the very end of the built file.

Each slice is `<section id="<slice id>" style="--c:…">`. Inside it, `.wrap` holds the slice content; `.panel` and `.callout` are the card styles. Level visibility is plain classes: `l2` shows from level 2, `l3` only at level 3, `l1only` only at level 1.

## Pattern

```html
<style>
.bx{margin-top:24px}
.bx .opts{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
.bx button{border:1px solid var(--line);background:var(--sunk);border-radius:999px;padding:4px 12px}
.bx button[aria-pressed="true"]{background:var(--c);color:var(--surface);border-color:var(--c)}
.bx .out{transition:opacity .3s}
@media (prefers-reduced-motion:reduce){.bx .out{transition:none}}
</style>
<script>
(function(){
  const host=document.querySelector('#expiry .wrap');      // the slice this belongs to
  if(!host) return;
  const el=document.createElement('div');
  el.className='panel bx l2';                              // shows from level 2
  el.innerHTML=`<h4>Try it: when does a link stop working?</h4>
    <div class="opts" role="group" aria-label="Days since sent">
      ${[1,6,7,8,30].map(d=>`<button aria-pressed="false" data-d="${d}">Day ${d}</button>`).join('')}
    </div><p class="out muted" aria-live="polite">Pick a day.</p>`;
  host.appendChild(el);
  el.addEventListener('click',e=>{
    const b=e.target.closest('button[data-d]'); if(!b) return;
    el.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    const d=+b.dataset.d;
    el.querySelector('.out').textContent=d<=7?`Day ${d}: accepted.`:`Day ${d}: 410, expired.`;
  });
})();
</script>
```

## Rules

- Use the page's tokens (`--c` is the slice colour; `--surface`, `--sunk`, `--line`, `--muted`, `--ok`, `--bad`) so it follows light and dark mode.
- Real buttons with `aria-pressed`, an `aria-live` result, and no motion under `prefers-reduced-motion`.
- The widget's logic must match the code it teaches; cite the source in the slice's level-2 or level-3 content.
- Same synthetic-data rule as the rest of the page.
- A rebuild overwrites the HTML, so add the widget last; keep its snippet in the out-dir so you can re-append it after a rebuild.
