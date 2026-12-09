const watchlist = [
  { symbol: "EUR/USD", name: "Euro / US Dollar", price: "1.08426", change: "+0.18%", up: true },
  { symbol: "GBP/USD", name: "British Pound / US Dollar", price: "1.27140", change: "+0.09%", up: true },
  { symbol: "XAU/USD", name: "Gold / US Dollar", price: "2,648.30", change: "-0.32%", up: false },
  { symbol: "BTC/USD", name: "Bitcoin / US Dollar", price: "97,420.00", change: "+1.24%", up: true },
  { symbol: "US100", name: "Nasdaq 100", price: "21,382.6", change: "-0.11%", up: false },
];

const candles = [
  [38, 57, 28, 48], [48, 68, 39, 61], [61, 72, 46, 53], [53, 64, 35, 41],
  [41, 55, 30, 49], [49, 62, 43, 58], [58, 77, 52, 70], [70, 83, 61, 66],
  [66, 75, 48, 53], [53, 68, 42, 62], [62, 79, 57, 74], [74, 88, 67, 82],
  [82, 91, 70, 76], [76, 84, 60, 65], [65, 78, 54, 72], [72, 89, 64, 85],
  [85, 94, 74, 80], [80, 88, 68, 73], [73, 86, 60, 82], [82, 96, 75, 91],
  [91, 98, 78, 84], [84, 92, 70, 76], [76, 89, 66, 86], [86, 98, 80, 93],
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080e18] text-slate-100">
      <header className="flex h-16 items-center justify-between border-b border-white/10 px-5 md:px-8">
        <a href="#" className="flex items-center gap-3 font-semibold tracking-wide">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-400 text-lg font-black text-slate-950">T</span>
          <span>TRADE<span className="text-cyan-400">SCOPE</span></span>
        </a>
        <div className="hidden text-xs text-slate-500 md:block">MARKET WORKSPACE <span className="px-2">·</span> DEMO DATA</div>
        <div className="rounded-full border border-white/10 px-3 py-2 text-xs text-slate-400">APERÇU DU MARCHÉ</div>
      </header>

      <div className="mx-auto grid max-w-[1500px] gap-5 p-4 md:p-7 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="min-w-0 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.22em] text-cyan-400">Votre espace d’analyse</p>
            <h1 className="mt-2 text-2xl font-semibold md:text-3xl">Marchés, en un seul endroit.</h1>
            <p className="mt-2 text-sm text-slate-400">Une première base pour observer les actifs et préparer vos analyses.</p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[["ACTIF SÉLECTIONNÉ", "EUR / USD"], ["DERNIER PRIX", "1.08426"], ["VARIATION", "+0.18%"], ["UNITÉ DE TEMPS", "1H"]].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-[#101a29] p-4">
                <p className="text-[10px] font-semibold tracking-wider text-slate-500">{label}</p>
                <p className="mt-2 text-lg font-semibold">{value}</p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl border border-white/10 bg-[#101a29] p-4 md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><p className="text-xs text-slate-500">FOREX · DÉMONSTRATION</p><h2 className="mt-1 text-xl font-semibold">EUR/USD <span className="text-sm font-normal text-slate-500">· 1 heure</span></h2></div>
              <div className="flex gap-1 rounded-lg bg-slate-900 p-1 text-xs">{["15m", "1H", "4H", "1D"].map((tf) => <button key={tf} className={tf === "1H" ? "rounded-md bg-cyan-400 px-3 py-2 font-semibold text-slate-950" : "px-3 py-2 text-slate-400"}>{tf}</button>)}</div>
            </div>
            <div className="mt-5 flex h-[290px] items-end gap-1 border-b border-l border-white/10 px-2 pb-2 pt-5 md:h-[390px]">
              {candles.map(([open, high, low, close], i) => {
                const rising = close >= open;
                const color = rising ? "bg-emerald-400" : "bg-rose-400";
                const top = 100 - high;
                const height = high - low;
                const bodyTop = 100 - Math.max(open, close);
                const bodyHeight = Math.max(3, Math.abs(close - open));
                return <div key={i} className="relative h-full flex-1">
                  <span className={`absolute left-1/2 w-px -translate-x-1/2 ${color}`} style={{ top: `${top}%`, height: `${height}%` }} />
                  <span className={`absolute left-1/2 w-[65%] -translate-x-1/2 rounded-[1px] ${color}`} style={{ top: `${bodyTop}%`, height: `${bodyHeight}%` }} />
                </div>;
              })}
            </div>
            <div className="mt-3 flex justify-between text-[10px] text-slate-500"><span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span></div>
            <p className="mt-4 text-xs text-amber-300/80">Graphique illustratif : les chandeliers et prix affichés sont des données fictives, pas des cotations en direct.</p>
          </section>
        </section>

        <aside className="rounded-2xl border border-white/10 bg-[#101a29] p-4">
          <div className="flex items-center justify-between"><h2 className="font-semibold">Liste de surveillance</h2><span className="text-xs text-slate-500">5 actifs</span></div>
          <p className="mt-1 text-xs text-slate-500">Instruments suivis · données de démonstration</p>
          <div className="mt-5 space-y-1">
            {watchlist.map((item) => <div key={item.symbol} className="flex items-center justify-between gap-2 rounded-xl px-2 py-3 hover:bg-white/5">
              <div className="min-w-0"><p className="text-sm font-semibold">{item.symbol}</p><p className="truncate text-[11px] text-slate-500">{item.name}</p></div>
              <div className="text-right"><p className="text-sm tabular-nums">{item.price}</p><p className={item.up ? "text-xs text-emerald-400" : "text-xs text-rose-400"}>{item.change}</p></div>
            </div>)}
          </div>
          <div className="mt-5 rounded-xl border border-dashed border-white/15 p-3 text-xs leading-5 text-slate-500">Prochaine évolution : connecter une source de marché fiable, puis rendre la sélection des actifs et des unités de temps interactive.</div>
        </aside>
      </div>
      <footer className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-600">TradeScope · Projet éducatif indépendant · Données fictives de démonstration</footer>
    </main>
  );
}
