/* =========================================================
   MODO NATALINO — liga/desliga em js/config.js (natal: true/false)
   Faixa de Boas Festas + pisca-pisca no menu + neve leve.
   ========================================================= */
(function () {
  if (typeof CONFIG === "undefined" || !CONFIG.natal) return;

  const css = `
  .natal-faixa{background:linear-gradient(90deg,#8E0E16,#C8161F 50%,#8E0E16);color:#fff;text-align:center;font-family:Barlow,sans-serif;font-weight:600;font-size:14px;letter-spacing:.04em;padding:8px 16px;line-height:1.35}
  .natal-faixa b{color:#FFD54A;font-weight:800}
  header.nav{overflow:visible}
  .natal-luzes{position:absolute;left:0;right:0;bottom:-15px;height:22px;pointer-events:none;overflow:hidden;z-index:2}
  .natal-luzes:before{content:"";position:absolute;left:0;right:0;top:3px;height:2px;background:#1E3A2A}
  .natal-luzes i{position:absolute;top:4px;width:9px;height:13px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;animation:natalPisca 1.6s ease-in-out infinite}
  .natal-luzes i:before{content:"";position:absolute;left:2px;top:-3px;width:5px;height:4px;background:#2B2B2B;border-radius:1px}
  .natal-luzes i.c0{background:#FF2D2D;box-shadow:0 2px 10px 2px rgba(255,45,45,.75)}
  .natal-luzes i.c1{background:#F5B300;box-shadow:0 2px 10px 2px rgba(245,179,0,.75);animation-delay:.4s}
  .natal-luzes i.c2{background:#2ED15A;box-shadow:0 2px 10px 2px rgba(46,209,90,.75);animation-delay:.8s}
  .natal-luzes i.c3{background:#3FA9FF;box-shadow:0 2px 10px 2px rgba(63,169,255,.75);animation-delay:1.2s}
  @keyframes natalPisca{0%,100%{opacity:1}50%{opacity:.25;box-shadow:none}}
  .natal-neve{position:fixed;inset:0;pointer-events:none;z-index:45}
  @media (max-width:680px){.natal-faixa{font-size:12.5px;padding:7px 12px}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* 1. Faixa de Boas Festas (acima da barra do topo) */
  const ano = new Date().getFullYear() + (new Date().getMonth() === 11 ? 1 : 0);
  const faixa = document.createElement("div");
  faixa.className = "natal-faixa";
  faixa.innerHTML = `🎄 A <b>DDP Elétrica</b> deseja a todos um <b>Feliz Natal</b> e um próspero ${ano}! ✨`;
  document.body.insertBefore(faixa, document.querySelector(".topbar") || document.body.firstChild);

  /* 2. Pisca-pisca pendurado embaixo do menu */
  const nav = document.getElementById("nav");
  if (nav) {
    const luzes = document.createElement("div");
    luzes.className = "natal-luzes";
    const monta = () => {
      const n = Math.ceil(window.innerWidth / 34);
      luzes.innerHTML = Array.from({ length: n }, (_, k) => `<i class="c${k % 4}" style="left:${k * 34 + 12}px"></i>`).join("");
    };
    monta(); window.addEventListener("resize", monta);
    nav.appendChild(luzes);
  }

  /* menu do celular: abre logo abaixo do cabeçalho (a faixa muda a altura do topo) */
  const burger = document.getElementById("burger"), mm = document.getElementById("mmenu");
  if (burger && mm && nav) burger.addEventListener("click", () => { mm.style.top = Math.max(0, nav.getBoundingClientRect().bottom) + "px"; });

  /* 3. Neve leve (desligada para quem prefere menos movimento) */
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.createElement("canvas");
  cv.className = "natal-neve"; cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");
  let W, H, flocos = [];
  const novo = (topo) => ({ x: Math.random() * W, y: topo ? -10 : Math.random() * H, r: 1 + Math.random() * 2.6, v: .35 + Math.random() * .9, d: Math.random() * Math.PI * 2, a: .45 + Math.random() * .45 });
  const tam = () => {
    W = cv.width = window.innerWidth; H = cv.height = window.innerHeight;
    const qtd = Math.min(90, Math.round(W / 16));
    flocos = Array.from({ length: qtd }, () => novo(false));
  };
  tam(); window.addEventListener("resize", tam);
  (function anima() {
    ctx.clearRect(0, 0, W, H);
    for (const f of flocos) {
      f.y += f.v; f.d += .01; f.x += Math.sin(f.d) * .4;
      if (f.y > H + 10) Object.assign(f, novo(true));
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${f.a})`; ctx.shadowColor = "rgba(150,180,210,.6)"; ctx.shadowBlur = 3; ctx.fill();
    }
    requestAnimationFrame(anima);
  })();
})();
