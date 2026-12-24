/* Para cambiar precios, textos o fotos, edita la lista R: b marca, n nombre, p precio, m resumen, i fotos, f ficha técnica, d detalles, c cómo funciona */
{
  const R = [
    {
      id: "citizen-1",
      b: "Citizen",
      n: "Zenshin Automatic Blue Dial",
      p: 639,
      m: "Automático · 40,5 mm · Hombre",
      i: [
        ["citizen_zenshin_1.1.webp", "#fefefe"],
        ["citizen_zenshin_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "40,5 mm"],
        ["Cristal", "Zafiro"],
        ["Material de la caja", "Super Titanium"],
        ["Correa o brazalete", "Brazalete de Super Titanium"],
        ["Para", "Hombre"],
        ["Mecanismo", "Automático"],
        ["Esfera", "Azul"],
      ],
      d: [
        "Super Titanium con tratamiento Duratect, 40,5 mm",
        "Cristal de zafiro",
        "Automático calibre 8213 (21 rubíes), 42 h de reserva y segundero de parada",
        "Segundero pequeño y fecha a las 3",
        "Resistencia al agua: 100 m (10 bar)",
      ],
      c: "Un rotor interno gira con el movimiento de la muñeca y carga el reloj, así que no usa pila. Si pasa varios días sin usarse se detiene y solo hay que ponerlo en hora.",
    },
    {
      id: "citizen-2",
      b: "Citizen",
      n: "Tsuyosa Shore Ice Blue",
      p: 539,
      m: "40 mm · Hombre",
      i: [
        ["citizen_tsuyosa_1.1.webp", "#ffffff"],
        ["citizen_tsuyosa_1.2.webp", "#fefefe"],
      ],
      f: [
        ["Tamaño de la caja", "40 mm"],
        ["Cristal", "Zafiro"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Brazalete de acero integrado"],
        ["Para", "Hombre"],
        ["Esfera", "Celeste"],
      ],
      d: [],
      c: "",
    },
    {
      id: "citizen-3",
      b: "Citizen",
      n: "Eco-Drive Black Dial Men's Watch",
      p: 279,
      m: "Eco-Drive solar · Hombre",
      i: [
        ["citizen_EcoDrive_1.1.webp", "#ffffff"],
        ["citizen_EcoDrive_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Correa o brazalete", "Correa de cuero"],
        ["Para", "Hombre"],
        ["Mecanismo", "Eco-Drive solar"],
        ["Esfera", "Negra"],
      ],
      d: [],
      c: "Se carga con cualquier luz, natural o artificial, y no necesita cambio de pila.",
    },
    {
      id: "citizen-4",
      b: "Citizen",
      n: "Tsuyosa Small Seconds Olive",
      p: 599,
      m: "40 mm · Hombre",
      i: [
        ["citizen_tsuyosaOlive_1.1.webp", "#fefefe"],
        ["citizen_tsuyosaOlive_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "40 mm"],
        ["Cristal", "Zafiro con antirreflejo"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Brazalete de acero integrado"],
        ["Para", "Hombre"],
        ["Esfera", "Oliva"],
      ],
      d: [],
      c: "",
    },
    {
      id: "citizen-5",
      b: "Citizen",
      n: "Tsuyosa Automatic Ice Blue",
      p: 479,
      m: "Automático · 40 mm · Hombre",
      i: [
        ["citizen_tsuyosaAutomatic_1.1.webp", "#fefefe"],
        ["citizen_tsuyosaAutomatic_1.2.webp", "#fefefe"],
      ],
      f: [
        ["Tamaño de la caja", "40 mm"],
        ["Cristal", "Zafiro"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Brazalete de acero integrado"],
        ["Para", "Hombre"],
        ["Mecanismo", "Automático"],
        ["Esfera", "Celeste"],
      ],
      d: ["Caja de 40 mm con brazalete integrado de acero", "Mecanismo automático"],
      c: "Un rotor interno gira con el movimiento de la muñeca y carga el reloj, así que no usa pila. Si pasa varios días sin usarse se detiene y solo hay que ponerlo en hora.",
    },
    {
      id: "seiko-1",
      b: "Seiko",
      n: "5 Sports SRPK33",
      p: 379,
      m: "38 mm · Unisex",
      i: [
        ["seiko_SRPK33_1.1.webp", "#ffffff"],
        ["seiko_SRPK33_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "38 mm"],
        ["Cristal", "Hardlex"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Brazalete de acero"],
        ["Para", "Unisex"],
      ],
      d: [],
      c: "",
    },
    {
      id: "seiko-2",
      b: "Seiko",
      n: "5 Sports SRPD71K2",
      p: 379,
      m: "42,5 mm · Hombre",
      i: [
        ["seiko_SRPD71K2_1.1.webp", "#ffffff"],
        ["seiko_SRPD71K2_1.2.webp", "#fefefe"],
      ],
      f: [
        ["Tamaño de la caja", "42,5 mm"],
        ["Cristal", "Hardlex"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Correa de silicona"],
        ["Para", "Hombre"],
      ],
      d: [],
      c: "",
    },
    {
      id: "seiko-3",
      b: "Seiko",
      n: "Chronograph Quartz Green Dial",
      p: 369,
      m: "Cuarzo",
      i: [
        ["seiko_chronographGreen_1.1.webp", "#ffffff"],
        ["seiko_chronographGreen_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Correa o brazalete", "Brazalete de acero"],
        ["Mecanismo", "Cuarzo"],
        ["Esfera", "Verde"],
      ],
      d: [],
      c: "Funciona con una pila: es muy preciso y de bajo mantenimiento.",
    },
    {
      id: "seiko-4",
      b: "Seiko",
      n: "5 Sports GMT “Bruce Wayne”",
      p: 799,
      m: "42,5 mm · Hombre",
      i: [
        ["seiko_GMTBruceWayne_1.1.webp", "#ffffff"],
        ["seiko_GMTBruceWayne_1.2.webp", "#fefefe"],
      ],
      f: [
        ["Tamaño de la caja", "42,5 mm"],
        ["Cristal", "Hardlex"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Brazalete de acero"],
        ["Para", "Hombre"],
      ],
      d: [
        "Caja de acero de 42,5 mm y 13,6 mm de grosor",
        "Cristal Hardlex",
        "Automático calibre 4R34, unas 41 h de reserva (también se carga a mano)",
        "Aguja roja GMT de 24 h que se ajusta de forma independiente",
        "Brazalete de acero estilo jubilee",
        "Resistencia al agua: 100 m",
      ],
      c: "",
    },
    {
      id: "seiko-5",
      b: "Seiko",
      n: "Prospex Speedtimer Panda",
      p: 979,
      m: "39 mm · Hombre",
      i: [
        ["seiko_speedtimerPanda_1.1.webp", "#fefefe"],
        ["seiko_speedtimerPanda_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "39 mm"],
        ["Cristal", "Zafiro curvo"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Brazalete de acero"],
        ["Para", "Hombre"],
        ["Esfera", "Blanca con subesferas negras"],
      ],
      d: [
        "Caja de acero de 39 mm y 13,3 mm de grosor",
        "Cristal de zafiro curvo con antirreflejo",
        "Solar calibre V192: unos 6 meses de autonomía con carga completa",
        "Cronógrafo de 60 min, aguja de 24 h, indicador de carga y fecha",
        "Luminiscencia LumiBrite",
        "Resistencia al agua: 100 m",
      ],
      c: "",
    },
    {
      id: "seiko-6",
      b: "Seiko",
      n: "Chronograph Quartz Champagne Dial",
      p: 319,
      m: "Cuarzo",
      i: [
        ["seiko_chronographChampagne_1.1.webp", "#fefefe"],
        ["seiko_chronographChampagne_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Correa o brazalete", "Correa de cuero"],
        ["Mecanismo", "Cuarzo"],
        ["Esfera", "Champán"],
      ],
      d: [],
      c: "Funciona con una pila: es muy preciso y de bajo mantenimiento.",
    },
    {
      id: "seiko-7",
      b: "Seiko",
      n: "5 Automatic Silver Dial",
      p: 319,
      m: "Automático",
      i: [
        ["seiko_5Automatic_1.1.webp", "#ffffff"],
        ["seiko_5Automatic_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Correa o brazalete", "Brazalete de acero"],
        ["Mecanismo", "Automático"],
        ["Esfera", "Plateada"],
      ],
      d: [],
      c: "Un rotor interno gira con el movimiento de la muñeca y carga el reloj, así que no usa pila. Si pasa varios días sin usarse se detiene y solo hay que ponerlo en hora.",
    },
    {
      id: "orient-1",
      b: "Orient",
      n: "Arab Classic Automatic Ivory Dial",
      p: 359,
      m: "Automático · 40,5 mm · Hombre",
      i: [
        ["orient_arabClassic_1.1.webp", "#fefefe"],
        ["orient_arabClassic_1.2.webp", "#fefefe"],
      ],
      f: [
        ["Tamaño de la caja", "40,5 mm"],
        ["Cristal", "Mineral abombado"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Correa de cuero"],
        ["Para", "Hombre"],
        ["Mecanismo", "Automático"],
        ["Esfera", "Marfil"],
      ],
      d: [],
      c: "Un rotor interno gira con el movimiento de la muñeca y carga el reloj, así que no usa pila. Si pasa varios días sin usarse se detiene y solo hay que ponerlo en hora.",
    },
    {
      id: "orient-2",
      b: "Orient",
      n: "Bambino Automatic Green Dial",
      p: 379,
      m: "Automático · 40,5 mm · Hombre",
      i: [
        ["orient_bambino_1.1.webp", "#fefefe"],
        ["orient_bambino_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "40,5 mm"],
        ["Cristal", "Mineral abombado"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Malla de acero"],
        ["Para", "Hombre"],
        ["Mecanismo", "Automático"],
        ["Esfera", "Verde"],
      ],
      d: [],
      c: "Un rotor interno gira con el movimiento de la muñeca y carga el reloj, así que no usa pila. Si pasa varios días sin usarse se detiene y solo hay que ponerlo en hora.",
    },
    {
      id: "orient-3",
      b: "Orient",
      n: "Open Heart Automatic Blue Dial",
      p: 449,
      m: "Automático",
      i: [
        ["orient_openHeart_1.1.webp", "#ffffff"],
        ["orient_openHeart_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Correa o brazalete", "Brazalete de acero"],
        ["Mecanismo", "Automático"],
        ["Esfera", "Azul"],
      ],
      d: ["Mecanismo automático", "Ventana de corazón abierto que deja ver el mecanismo"],
      c: "Un rotor interno gira con el movimiento de la muñeca y carga el reloj, así que no usa pila. Si pasa varios días sin usarse se detiene y solo hay que ponerlo en hora.",
    },
    {
      id: "tissot-1",
      b: "Tissot",
      n: "PRX Quartz Blue Dial",
      p: 459,
      m: "Cuarzo · 40 mm · Hombre",
      i: [
        ["tissot_PRXQuartz_1.1.webp", "#ffffff"],
        ["tissot_PRXQuartz_1.2.webp", "#fefefe"],
      ],
      f: [
        ["Tamaño de la caja", "40 mm"],
        ["Cristal", "Zafiro"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Brazalete de acero"],
        ["Para", "Hombre"],
        ["Mecanismo", "Cuarzo"],
        ["Esfera", "Azul"],
      ],
      d: [
        "Caja y brazalete de acero inoxidable",
        "Cristal de zafiro",
        "Cuarzo, referencia T137.410",
        "Fecha a las 3",
        "Resistencia al agua: 100 m (10 bar)",
      ],
      c: "Funciona con una pila: es muy preciso y de bajo mantenimiento.",
    },
    {
      id: "tissot-2",
      b: "Tissot",
      n: "PRX Powermatic 80 Automatic Blue Dial",
      p: 979,
      m: "Automático · 40 mm · Hombre",
      i: [
        ["tissot_PRXPowermatic80_1.1.webp", "#ffffff"],
        ["tissot_PRXPowermatic80_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "40 mm"],
        ["Cristal", "Zafiro con antirreflejo"],
        ["Material de la caja", "Acero inoxidable 316L"],
        ["Correa o brazalete", "Brazalete de acero"],
        ["Para", "Hombre"],
        ["Mecanismo", "Automático"],
        ["Esfera", "Azul"],
      ],
      d: [],
      c: "Un rotor interno gira con el movimiento de la muñeca y carga el reloj, así que no usa pila. Si pasa varios días sin usarse se detiene y solo hay que ponerlo en hora.",
    },
    {
      id: "tissot-3",
      b: "Tissot",
      n: "Carson Powermatic 80 Automatic Silver Dial",
      p: 599,
      m: "Automático · 40 mm · Hombre",
      i: [
        ["tissot_carson_1.1.webp", "#fefefe"],
        ["tissot_carson_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "40 mm"],
        ["Cristal", "Zafiro abombado con antirreflejo"],
        ["Material de la caja", "Acero inoxidable 316L"],
        ["Correa o brazalete", "Brazalete de acero"],
        ["Para", "Hombre"],
        ["Mecanismo", "Automático"],
        ["Esfera", "Plateada"],
      ],
      d: [],
      c: "Un rotor interno gira con el movimiento de la muñeca y carga el reloj, así que no usa pila. Si pasa varios días sin usarse se detiene y solo hay que ponerlo en hora.",
    },
    {
      id: "hamilton-1",
      b: "Hamilton",
      n: "Khaki Field Quartz Black Dial",
      p: 549,
      m: "Cuarzo · 38 mm · Hombre",
      i: [
        ["hamilton_khakiField_1.1.jpg", "#ffffff"],
        ["hamilton_khakiField_1.2.jpg", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "38 mm"],
        ["Cristal", "Zafiro"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Correa textil NATO"],
        ["Para", "Hombre"],
        ["Mecanismo", "Cuarzo"],
        ["Esfera", "Negra"],
      ],
      d: [
        "Caja de acero de 38 mm y 8,3 mm de grosor",
        "Cristal de zafiro",
        "Cuarzo calibre F06.105",
        "Luminiscencia Super-LumiNova",
        "Resistencia al agua: 50 m (5 bar) · Swiss Made",
      ],
      c: "Funciona con una pila: es muy preciso y de bajo mantenimiento.",
    },
    {
      id: "timex-1",
      b: "Timex",
      n: "Harborside Coast Quartz Blue Dial",
      p: 199,
      m: "Cuarzo · 43 mm · Hombre",
      i: [
        ["timex_harborside_1.1.webp", "#ffffff"],
        ["timex_harborside_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "43 mm"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Correa de silicona"],
        ["Para", "Hombre"],
        ["Mecanismo", "Cuarzo"],
        ["Esfera", "Azul"],
      ],
      d: [],
      c: "Funciona con una pila: es muy preciso y de bajo mantenimiento.",
    },
    {
      id: "timex-2",
      b: "Timex",
      n: "Marlin Chronograph Quartz",
      p: 209,
      m: "Cuarzo · 40 mm · Hombre",
      i: [
        ["timex_marlin_1.1.webp", "#fefefe"],
        ["timex_marlin_1.2.webp", "#fefefe"],
      ],
      f: [
        ["Tamaño de la caja", "40 mm"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Correa de cuero"],
        ["Para", "Hombre"],
        ["Mecanismo", "Cuarzo"],
      ],
      d: [],
      c: "Funciona con una pila: es muy preciso y de bajo mantenimiento.",
    },
    {
      id: "timex-3",
      b: "Timex",
      n: "Navi XL Quartz Black Dial",
      p: 159,
      m: "Cuarzo · 41 mm · Hombre",
      i: [
        ["timex_navi_1.1.webp", "#fefefe"],
        ["timex_navi_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "41 mm"],
        ["Correa o brazalete", "Correa de tela"],
        ["Para", "Hombre"],
        ["Mecanismo", "Cuarzo"],
        ["Esfera", "Negra"],
      ],
      d: [],
      c: "Funciona con una pila: es muy preciso y de bajo mantenimiento.",
    },
    {
      id: "casio-1",
      b: "Casio",
      n: "MDV-106-1A",
      p: 99,
      m: "44 mm aprox. · Hombre",
      i: [
        ["casio_MDV106_1.1.webp", "#ffffff"],
        ["casio_MDV106_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "44 mm aprox."],
        ["Cristal", "Mineral"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Correa de resina"],
        ["Para", "Hombre"],
      ],
      d: [],
      c: "",
    },
    {
      id: "casio-2",
      b: "Casio",
      n: "MTP-1302D-7A2V",
      p: 79,
      m: "38,5 mm · Hombre",
      i: [
        ["casio_MTP1302D_1.1.webp", "#ffffff"],
        ["casio_MTP1302D_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Tamaño de la caja", "38,5 mm"],
        ["Cristal", "Mineral"],
        ["Material de la caja", "Acero inoxidable"],
        ["Correa o brazalete", "Brazalete de acero"],
        ["Para", "Hombre"],
      ],
      d: [],
      c: "",
    },
    {
      id: "casio-3",
      b: "Casio",
      n: "LTP-V005G-7B",
      p: 60,
      m: "Mujer",
      i: [
        ["casio_LTPV005G_1.1.webp", "#fefefe"],
        ["casio_LTPV005G_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Material de la caja", "Acero dorado"],
        ["Correa o brazalete", "Brazalete de acero dorado"],
        ["Para", "Mujer"],
      ],
      d: [],
      c: "",
    },
    {
      id: "casio-4",
      b: "Casio",
      n: "MTP-1183G-7A",
      p: 59,
      m: "38,5 mm · Hombre",
      i: [
        ["casio_MTP1183G_1.1.webp", "#fefefe"],
        ["casio_MTP1183G_1.2.webp", "#fefefe"],
      ],
      f: [
        ["Tamaño de la caja", "38,5 mm"],
        ["Cristal", "Mineral"],
        ["Material de la caja", "Acero inoxidable bicolor"],
        ["Correa o brazalete", "Brazalete de acero bicolor"],
        ["Para", "Hombre"],
      ],
      d: [],
      c: "",
    },
    {
      id: "casio-5",
      b: "Casio",
      n: "MTP-V001L-1B",
      p: 39,
      m: "Hombre",
      i: [
        ["casio_MTPV001L_1.1.webp", "#fefefe"],
        ["casio_MTPV001L_1.2.webp", "#ffffff"],
      ],
      f: [
        ["Correa o brazalete", "Correa de cuero"],
        ["Para", "Hombre"],
      ],
      d: [],
      c: "",
    },
  ];
  const $ = (i) => document.getElementById(i),
    TEL = "593985557158";
  const marcas = [...new Set(R.map((r) => r.b))],
    slug = (b) => b.toLowerCase(),
    nom = (n) => n + (n === 1 ? " reloj" : " relojes");
  const wa = (t) => `https://wa.me/${TEL}?text=${encodeURIComponent(t)}`;
  const foto = ([f, g], alt, lazy) =>
    `<img src="img/${f}" alt="${alt}" class="${g ? "" : "lleno"}" ${g ? `style="background:${g}"` : ""} ${lazy ? 'loading="lazy"' : ""} draggable="false">`;
  const raton = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const card = (r) =>
    `<a class="card" href="#${r.id}"><div class="foto">${foto(r.i[0], r.b + " " + r.n, 1)}${raton ? foto(r.i[1], "", 1) : ""}</div><h3>${r.n}</h3><p>${r.b} · ${r.m}</p><p class="precio">$${r.p}</p></a>`;
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = wa(a.dataset.wa);
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Pantalla de carga: se puede saltar con un toque o una tecla
  const carga = $("carga"),
    fin = () => carga.remove();
  carga.addEventListener("animationend", (e) => {
    if (e.animationName === "fuera") fin();
  });
  carga.addEventListener("click", fin);
  addEventListener("keydown", fin, { once: true });

  // Coverflow de la portada: un reloj por marca. Centro de frente; lados a 45° y escala 0,8
  const quieto = matchMedia("(prefers-reduced-motion:reduce)");
  const cinta = $("cinta"),
    CF = ["orient-1", "timex-3", "citizen-5", "tissot-3", "seiko-2", "hamilton-1", "casio-3"].map((i) =>
      R.find((r) => r.id === i),
    );
  cinta.innerHTML = CF.map(
    (r) =>
      `<div><a href="#${r.id}" aria-label="${r.b} ${r.n}, $${r.p}"><img src="img/${r.i[0][0]}" alt="" draggable="false"><i></i></a></div>`,
  ).join("");
  const caras = [...cinta.children].map((el) => ({ el, a: el.firstChild, s: el.querySelector("i") }));
  let centro = 3,
    pend = 0,
    visto = -1;
  const paso = () => caras[0].el.getBoundingClientRect().width;
  function pinta() {
    pend = 0;
    const p = paso();
    if (!p) return;
    const x = cinta.scrollLeft / p,
      w = caras[0].a.offsetWidth;
    caras.forEach(({ el, a, s }, k) => {
      const d = k - x,
        m = Math.min(1, Math.abs(d)),
        g = Math.sign(d),
        lejos = Math.max(0, Math.abs(d) - 1);
      a.style.transform = `translateX(${(-g * lejos * w * 0.2).toFixed(1)}px) perspective(1100px) rotateY(${(-g * m * 45).toFixed(2)}deg) scale(${(1 - m * 0.2).toFixed(4)})`;
      s.style.opacity = Math.min(0.62, m * 0.28 + lejos * 0.17).toFixed(3);
      el.style.zIndex = 100 - Math.round(Math.abs(d) * 10);
    });
    centro = Math.max(0, Math.min(CF.length - 1, Math.round(x)));
    if (centro !== visto) {
      visto = centro;
      const r = CF[centro];
      $("cf-t").innerHTML = `<span>${r.b}</span><b>${r.n}</b><span>$${r.p}</span>`;
      $("cf-a").disabled = !centro;
      $("cf-s").disabled = centro === CF.length - 1;
    }
  }
  const cfIr = (k, suave) =>
    cinta.scrollTo({
      left: Math.max(0, Math.min(CF.length - 1, k)) * paso(),
      behavior: suave && !quieto.matches ? "smooth" : "instant",
    });
  cinta.addEventListener(
    "scroll",
    () => {
      pend = pend || requestAnimationFrame(pinta);
    },
    { passive: true },
  );
  const cfTam = new ResizeObserver(() => {
    if (cinta.clientWidth) {
      cfIr(centro);
      pinta();
    }
  });
  cfTam.observe(cinta);
  // Con teclado el cambio es inmediato; con clic, animado
  $("cf-a").onclick = (e) => cfIr(centro - 1, e.detail);
  $("cf-s").onclick = (e) => cfIr(centro + 1, e.detail);
  cinta.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) {
      e.preventDefault();
      cfIr(centro + d);
      const c = caras[Math.max(0, Math.min(CF.length - 1, centro + d))];
      c.a.focus({ preventScroll: true });
    }
  });
  let jalo = null,
    movio = false;
  cinta.addEventListener("click", (e) => {
    const k = caras.findIndex((c) => c.el.contains(e.target));
    if (movio || (k >= 0 && k !== centro && e.detail)) {
      e.preventDefault();
      if (!movio) cfIr(k, 1);
    }
    movio = false;
  });
  cinta.addEventListener("pointerdown", (e) => {
    movio = false;
    if (e.pointerType === "mouse" && !e.button)
      jalo = { x: e.clientX, s: cinta.scrollLeft, c: centro, t: e.timeStamp };
  });
  addEventListener("pointermove", (e) => {
    if (!jalo) return;
    const d = e.clientX - jalo.x;
    if (!movio && Math.abs(d) < 5) return;
    movio = true;
    cinta.classList.add("arr");
    cinta.scrollLeft = jalo.s - d;
  });
  const suelta = (e) => {
    if (!jalo) return;
    const d = e.clientX - jalo.x,
      v = Math.abs(d) / (e.timeStamp - jalo.t || 1),
      c = jalo.c;
    jalo = null;
    if (!movio) return;
    cfIr(v > 0.11 && centro === c ? c - Math.sign(d) : centro, 1);
    setTimeout(() => {
      if (!jalo) cinta.classList.remove("arr");
      movio = false;
    }, 450);
  };
  addEventListener("pointerup", suelta);
  addEventListener("pointercancel", suelta);

  // Colección
  let marca = "";
  $("marcas").innerHTML =
    marcas
      .map(
        (b) =>
          `<a href="#${slug(b)}"><img src="img/${slug(b)}.png" alt="${b}">${nom(R.filter((r) => r.b === b).length)}</a>`,
      )
      .join("") + `<a href="#coleccion"><b>Todas</b>${nom(R.length)}</a>`;
  function lista() {
    const o = +$("orden").value,
      l = R.filter((r) => !marca || r.b === marca);
    if (o) l.sort((a, b) => o * (a.p - b.p));
    $("relojes").innerHTML =
      l.map(card).join("") +
      `<a class="duda" href="${wa("Hola, quiero ver el catálogo")}" target="_blank" rel="noopener"><h3>¿No sabes cuál elegir?</h3><span>Abrir WhatsApp →</span></a>`;
    $("cuenta").textContent = marca ? `${marca}: ${nom(l.length)}` : nom(l.length);
    [...$("marcas").children].forEach((a, i) =>
      (marcas[i] || "") === marca
        ? a.setAttribute("aria-current", "true")
        : a.removeAttribute("aria-current"),
    );
  }
  $("orden").addEventListener("change", lista);

  // Ficha de cada reloj
  function ficha(r) {
    const t = r.b + " " + r.n,
      c = wa(`Hola, quiero información del ${t}`),
      otros = R.filter((x) => x.b === r.b && x !== r).slice(0, 4);
    $("ficha").innerHTML =
      `<div class="w"><a class="volver" href="#${slug(r.b)}">← ${r.b}</a><div class="fg"><div class="gal"><div class="esc"><div class="pista" tabindex="0" aria-label="Fotos de ${t}">${r.i.map((f, k) => `<div class="foto">${foto(f, `${t}, foto ${k + 1}`)}</div>`).join("")}</div>
<button class="fl" data-d="-1" aria-label="Foto anterior"><svg viewBox="0 0 20 20"><path d="M12 4L6 10L12 16"/></svg></button><button class="fl" data-d="1" aria-label="Foto siguiente"><svg viewBox="0 0 20 20"><path d="M8 4L14 10L8 16"/></svg></button></div>
<div class="mini">${r.i.map((f, k) => `<button aria-label="Foto ${k + 1}"><div class="foto">${foto(f, "")}</div></button>`).join("")}</div></div>
<div class="inf"><p class="de">${r.b}</p><h1 tabindex="-1">${r.n}</h1><p class="precio">$${r.p}</p><a class="btn wine" href="${c}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
<h2>Ficha técnica</h2><dl>${r.f.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
${r.d.length ? `<h2>Detalles</h2><ul>${r.d.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}${r.c ? `<h2>Cómo funciona</h2><p>${r.c}</p>` : ""}</div></div>
${otros.length ? `<section class="mas"><h2>Más de ${r.b}</h2><div class="rej">${otros.map(card).join("")}</div></section>` : ""}</div>
<div id="pie-compra"><b>$${r.p}</b><a class="btn wine" href="${c}" target="_blank" rel="noopener">Consultar</a></div>`;
    const p = $("ficha").querySelector(".pista"),
      m = [...$("ficha").querySelectorAll(".mini button")],
      n = m.length;
    const en = () => Math.round(p.scrollLeft / (p.clientWidth || 1)),
      ir = (k, e) =>
        p.scrollTo({
          left: ((k + n) % n) * p.clientWidth,
          behavior: quieto.matches || !e.detail ? "instant" : "smooth",
        });
    const pon = () =>
      m.forEach((b, k) =>
        k === en() ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"),
      );
    p.addEventListener("scroll", pon, { passive: true });
    pon();
    m.forEach((b, k) => (b.onclick = (e) => ir(k, e)));
    $("ficha")
      .querySelectorAll(".fl")
      .forEach((b) => (b.onclick = (e) => ir(en() + +b.dataset.d, e)));
  }

  // Navegación por #: portada, marca o reloj
  let guardado = 0,
    enFicha = false;
  addEventListener(
    "scroll",
    () => {
      if (!enFicha) guardado = scrollY;
    },
    { passive: true },
  );
  function ruta() {
    const id = location.hash.slice(1),
      r = R.find((x) => x.id === id),
      b = marcas.find((x) => slug(x) === id),
      venia = enFicha,
      y = guardado;
    if (id === "contacto") {
      $("contacto").scrollIntoView();
      return;
    }
    enFicha = !!r;
    $("portada").hidden = enFicha;
    $("ficha").hidden = !enFicha;
    document.title = r ? `${r.b} ${r.n}` : "C&O Relojes";
    if (r) {
      ficha(r);
      scrollTo({ top: 0, behavior: "instant" });
      if (carga.isConnected === false) $("ficha").querySelector("h1").focus({ preventScroll: true });
      return;
    }
    const antes = marca;
    if (b || id === "coleccion" || !id) marca = b || "";
    if (antes !== marca || !$("relojes").children.length) lista();
    if (venia && (b || id === "coleccion") && y > 200 && antes === marca)
      scrollTo({ top: y, behavior: "instant" });
    else if (b) $("marcas").scrollIntoView();
    else if (id && $(id)) $(id).scrollIntoView();
    else scrollTo({ top: 0, behavior: "instant" });
  }
  addEventListener("hashchange", ruta);
  ruta();

  // Marca en el menú la sección que se está viendo
  const menu = [...document.querySelectorAll(".top nav a")];
  const dentro = {};
  function aqui() {
    const s = enFicha ? "coleccion" : ["contacto", "nosotros", "coleccion"].find((i) => dentro[i]);
    menu.forEach((a) =>
      a.hash === "#" + s ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"),
    );
  }
  const mira = new IntersectionObserver(
    (es) => {
      es.forEach((e) => (dentro[e.target.id] = e.isIntersecting));
      aqui();
    },
    { rootMargin: "-40% 0px -59% 0px" },
  );
  ["inicio", "coleccion", "nosotros", "contacto"].forEach((i) => mira.observe($(i)));
  addEventListener("hashchange", aqui);
}
