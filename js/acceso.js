(function () {
  const CLAVE = "puente-acceso";
  const PASS = "Armada2026*";
  const MUJERES = [/helena/i, /sabina/i, /paulina/i, /m[oó]nica/i, /elvira/i, /laura/i, /sof[ií]a/i, /camila/i, /luc[ií]a/i, /isabel/i, /carmen/i, /female/i, /mujer/i];
  const HOMBRES = [/pablo/i, /jorge/i, /ra[uú]l/i, /diego/i, /[aá]lvaro/i, /enrique/i, /carlos/i, /\bmale\b/i];

  function abierto() {
    try {
      return sessionStorage.getItem(CLAVE) === "1";
    } catch (error) {
      return false;
    }
  }

  function marcarAbierto() {
    try {
      sessionStorage.setItem(CLAVE, "1");
    } catch (error) {
      /* la página sigue abierta en esta visita */
    }
  }

  const estilo = document.createElement("style");
  estilo.textContent = [
    "#puente-acceso { position: fixed; inset: 0; z-index: 40; display: grid; place-items: center; padding: 24px;",
    "background: rgba(7, 17, 14, 0.72); color: #f4efe4; font-family: Outfit, Segoe UI, sans-serif; }",
    "#puente-acceso form { width: min(420px, 100%); padding: 28px 26px 22px; border-radius: 20px; background: rgba(7, 17, 14, 0.94); box-shadow: 0 18px 50px rgba(0,0,0,.35); }",
    "#puente-acceso p { margin: 0 0 8px; }",
    "#puente-acceso h2 { margin: 0 0 10px; font-family: Newsreader, Georgia, serif; font-size: 36px; font-weight: 550; letter-spacing: -0.02em; }",
    "#puente-acceso .marca { margin: 0 0 4px; color: #e2a122; font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; }",
    "#puente-acceso label { display: block; margin: 14px 0 6px; font-size: 14px; }",
    "#puente-acceso input { width: 100%; box-sizing: border-box; padding: 12px 14px; border: 1px solid rgba(244,239,228,.28); border-radius: 12px; background: rgba(244,239,228,.08); color: #f4efe4; font: inherit; font-size: 16px; }",
    "#puente-acceso button { margin-top: 14px; border: 0; border-radius: 999px; padding: 10px 16px; background: #f4efe4; color: #17211c; font: inherit; font-weight: 600; cursor: pointer; }",
    "#puente-acceso .error { min-height: 1.2em; margin: 10px 0 0; color: #ffb4a8; font-size: 14px; }",
    "html.puente-locked body > #app { filter: blur(10px); pointer-events: none; user-select: none; }"
  ].join("");
  document.head.appendChild(estilo);

  if (!abierto()) document.documentElement.classList.add("puente-locked");

  function elegirVoz(lista) {
    const espanol = lista.filter((voz) => /^es([-_]|$)/i.test(voz.lang));
    for (let i = 0; i < MUJERES.length; i += 1) {
      const hallada = espanol.find((voz) => MUJERES[i].test(voz.name));
      if (hallada) return hallada;
    }
    return espanol.find((voz) => !HOMBRES.some((patron) => patron.test(voz.name))) || espanol[0] || null;
  }

  function vocesDisponibles() {
    return new Promise((resolve) => {
      const actuales = window.speechSynthesis ? speechSynthesis.getVoices() : [];
      if (actuales.length || !window.speechSynthesis) {
        resolve(actuales);
        return;
      }
      speechSynthesis.addEventListener("voiceschanged", () => resolve(speechSynthesis.getVoices()), { once: true });
      setTimeout(() => resolve(speechSynthesis.getVoices()), 700);
    });
  }

  window.puenteVoz = {
    decir(texto) {
      if (!window.speechSynthesis || !texto) return;
      vocesDisponibles().then((lista) => {
        speechSynthesis.cancel();
        const frase = new SpeechSynthesisUtterance(texto);
        const voz = elegirVoz(lista);
        frase.lang = voz ? voz.lang : "es-ES";
        if (voz) frase.voice = voz;
        frase.rate = 0.96;
        frase.pitch = 1.05;
        speechSynthesis.speak(frase);
      });
    },
    explicar(item) {
      if (!item) return;
      const tech = (window.PUENTE_TECH || {})[item.id] || [];
      const detalle = tech.length
        ? " Datos técnicos. " + tech.map(([term, definition]) => term + ": " + definition).join(" ")
        : "";
      this.decir(item.title + ". " + item.body + detalle + " " + item.say);
    },
    callar() {
      if (window.speechSynthesis) speechSynthesis.cancel();
    }
  };

  function montar() {
    if (abierto()) return;
    const capa = document.createElement("div");
    capa.id = "puente-acceso";
    capa.innerHTML = [
      "<form>",
      "<p class=\"marca\">Puente de mando</p>",
      "<h2>Acceso</h2>",
      "<p>Escribe la contraseña para entrar al recorrido.</p>",
      "<label for=\"puente-clave\">Contraseña</label>",
      "<input id=\"puente-clave\" type=\"password\" autocomplete=\"current-password\" required>",
      "<button type=\"submit\">Entrar</button>",
      "<p class=\"error\" role=\"alert\"></p>",
      "</form>"
    ].join("");
    document.body.appendChild(capa);
    const form = capa.querySelector("form");
    const campo = capa.querySelector("input");
    const error = capa.querySelector(".error");
    campo.focus();
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (campo.value !== PASS) {
        error.textContent = "La contraseña no coincide.";
        campo.select();
        return;
      }
      marcarAbierto();
      document.documentElement.classList.remove("puente-locked");
      capa.remove();
    });
  }

  if (document.body) montar();
  else document.addEventListener("DOMContentLoaded", montar);
})();
