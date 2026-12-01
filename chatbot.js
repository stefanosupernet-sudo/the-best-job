/* The Best Job — chatbot di orientamento (locale, nessuna chiamata esterna) */
(function () {
  if (window.__tbjChatLoaded) return;
  window.__tbjChatLoaded = true;

  var path = location.pathname || "/";
  var lang = (document.documentElement.getAttribute("lang") || "it").slice(0, 2).toLowerCase();
  if (path.indexOf("/en/") === 0 || path === "/en" || path === "/en/") lang = "en";
  if (path.indexOf("/pl/") === 0 || path === "/pl" || path === "/pl/") lang = "pl";

  var copy = {
    it: {
      title: "The Best Job",
      placeholder: "Scrivi la tua domanda…",
      send: "Invia",
      hint: "Ti oriento sulle pagine del sito. Per costi, contratti e dettagli tecnici o commerciali scrivici direttamente.",
      welcome: "Ciao. Posso indicarti la pagina giusta su Polonia, temporary manager, commerciale o digitale. Per preventivi, condizioni e aspetti tecnici del vostro progetto è meglio parlarne insieme.",
      contactCta: "Contattaci",
      contactUrl: "https://thebestjob.org/contatti/",
      email: "info@thebestjob.org",
      phone: "+48 788 403 091",
      commercial: "Su costi, preventivi, condizioni commerciali e dettagli tecnici (fiscali, contrattuali, operativi sul vostro caso) non indico cifre né procedure: dipendono dal progetto. Scriveteci e ne parliamo direttamente.",
      fallback: "Non entro nel dettaglio tecnico o commerciale da qui. Se vuoi un orientamento generale, chiedimi di apertura in Polonia, temporary manager, internazionalizzazione, ricerca di mercato, sviluppo commerciale o digitale e AI. Per il vostro caso concreto, contattateci.",
      more: "Per il vostro caso concreto — tempi, perimetro e condizioni — contattateci direttamente."
    },
    en: {
      title: "The Best Job",
      placeholder: "Ask a question…",
      send: "Send",
      hint: "I point you to the right page. For fees, contracts and technical or commercial detail, contact us directly.",
      welcome: "Hello. I can point you to the right page on Poland, temporary management, sales or digital. Quotes, terms and technical detail of your project are best discussed with us directly.",
      contactCta: "Contact us",
      contactUrl: "https://thebestjob.org/en/contact/",
      email: "info@thebestjob.org",
      phone: "+48 788 403 091",
      commercial: "I do not quote fees, commercial terms or technical detail (tax, contracts, operations on your case) here: they depend on the project. Please contact us and we will go through it together.",
      fallback: "I do not go into technical or commercial detail here. For a general orientation, ask about opening in Poland, temporary management, market entry, commercial development or digital and AI. For your specific case, contact us.",
      more: "For your specific case — timing, scope and terms — please contact us directly."
    },
    pl: {
      title: "The Best Job",
      placeholder: "Zadaj pytanie…",
      send: "Wyślij",
      hint: "Wskazuję właściwą stronę. Koszty, umowy i szczegóły techniczne lub handlowe omawiamy bezpośrednio.",
      welcome: "Dzień dobry. Mogę wskazać stronę o Polsce, temporary managerze, sprzedaży lub cyfryzacji. Wyceny, warunki i szczegóły techniczne projektu najlepiej omówić z nami bezpośrednio.",
      contactCta: "Kontakt",
      contactUrl: "https://thebestjob.org/pl/kontakt/",
      email: "info@thebestjob.org",
      phone: "+48 788 403 091",
      commercial: "Nie podaję tu cen, warunków handlowych ani szczegółów technicznych (podatki, umowy, operacje w Waszym przypadku): zależą od projektu. Napiszcie do nas, omówimy to bezpośrednio.",
      fallback: "Nie wchodzę tu w szczegóły techniczne ani handlowe. Ogólnie mogę wskazać strony o otwarciu firmy, temporary managerze, internacjonalizacji, sprzedaży lub AI. W Waszej sprawie — kontakt bezpośredni.",
      more: "W Waszej konkretnej sprawie — terminy, zakres i warunki — prosimy o kontakt bezpośredni."
    }
  };
  var t = copy[lang] || copy.it;

  var pages = {
    it: [
      { keys: ["aprire", "apertura", "costituire", "societa", "società", "sp z", "krs", "nip", "sede legale", "startup"], title: "Aprire un'attività in Polonia", urls: [["Guida apertura", "https://thebestjob.org/aprire-attivita-polonia/"], ["FAQ apertura", "https://thebestjob.org/faq-startup-polonia/"]] },
      { keys: ["temporary", "manager temporaneo", "temporary manager"], title: "Temporary manager in Polonia", urls: [["Servizio completo", "https://thebestjob.org/servizi/temporary-manager-espansione-polonia/"], ["FAQ temporary manager", "https://thebestjob.org/faq-startup-polonia/temporary-manager/"]] },
      { keys: ["internazional", "ingresso", "espansione in polonia", "mercato polacco"], title: "Internazionalizzazione in Polonia", urls: [["Panoramica", "https://thebestjob.org/internazionalizzazione-polonia/"], ["Guida per imprese italiane", "https://thebestjob.org/internazionalizzazione-aziende-italiane-polonia/"]] },
      { keys: ["ricerca di mercato", "analisi di mercato", "market research", "domanda"], title: "Ricerca di mercato in Polonia", urls: [["Ricerca di mercato", "https://thebestjob.org/ricerca-mercato-polonia/"]] },
      { keys: ["sviluppo commerciale", "vendite", "pipeline", "clienti", "distribut"], title: "Sviluppo commerciale in Polonia", urls: [["Sviluppo commerciale", "https://thebestjob.org/sviluppo-commerciale-polonia/"]] },
      { keys: ["italia", "mercato italiano", "espansione in italia"], title: "Espansione in Italia", urls: [["Espansione in Italia", "https://thebestjob.org/espansione-italia/"], ["Per aziende polacche", "https://thebestjob.org/espansione-aziende-polacche-italia/"]] },
      { keys: ["intelligenza artificiale", "ai ", " ai", "assistente"], title: "Intelligenza artificiale per aziende", urls: [["AI per aziende", "https://thebestjob.org/intelligenza-artificiale-aziende/"], ["FAQ AI", "https://thebestjob.org/faq-ai-trasformazione-digitale/"]] },
      { keys: ["digital", "trasformazione digitale", "crm", "automazione", "qr"], title: "Digital transformation", urls: [["Digital transformation", "https://thebestjob.org/digital-transformation/"], ["Pilastro digitale e AI", "https://thebestjob.org/intelligenza-artificiale-trasformazione-digitale-pmi/"]] },
      { keys: ["consulenza", "partner", "varsavia", "italia polonia", "italia-polonia"], title: "Consulenza Italia–Polonia", urls: [["Hub Italia–Polonia", "https://thebestjob.org/italia-polonia/"]] }
    ],
    en: [
      { keys: ["open a company", "set up", "incorporate", "krs", "nip", "startup", "legal address"], title: "Opening a business in Poland", urls: [["Poland startup", "https://thebestjob.org/en/poland-startup/"], ["FAQ", "https://thebestjob.org/en/faq-startup-poland/"]] },
      { keys: ["temporary manager", "interim"], title: "Temporary manager in Poland", urls: [["Temporary manager", "https://thebestjob.org/en/services/temporary-manager-poland/"]] },
      { keys: ["market entry", "international"], title: "Market entry in Poland", urls: [["Market entry strategy", "https://thebestjob.org/en/services/market-entry-strategy-poland/"], ["Poland", "https://thebestjob.org/en/poland-startup/"]] },
      { keys: ["italy", "italian market"], title: "Expansion into Italy", urls: [["Italy expansion", "https://thebestjob.org/en/italy-expansion/"]] },
      { keys: ["artificial intelligence", " ai", "ai ", "assistant"], title: "AI for companies", urls: [["Digital & AI", "https://thebestjob.org/en/digital-ai/"], ["AI FAQ", "https://thebestjob.org/en/faq-ai-digital-transformation/"]] },
      { keys: ["digital", "crm", "automation", "qr"], title: "Digital transformation", urls: [["Digital & AI", "https://thebestjob.org/en/digital-ai/"]] }
    ],
    pl: [
      { keys: ["otworzy", "spółk", "spolka", "krs", "nip", "startup", "siedzib"], title: "Wejście na rynek / startup", urls: [["Startup Polska", "https://thebestjob.org/pl/startup-polska/"], ["FAQ", "https://thebestjob.org/pl/faq-startup-polska/"]] },
      { keys: ["temporary", "manager"], title: "Temporary manager", urls: [["Temporary manager", "https://thebestjob.org/pl/uslugi/temporary-manager-polska/"]] },
      { keys: ["włoch", "wloch", "rynek włoski", "ekspans"], title: "Ekspansja do Włoch", urls: [["Ekspansja Włochy", "https://thebestjob.org/pl/ekspansja-wlochy/"]] },
      { keys: ["sztuczn", " ai", "ai ", "asystent"], title: "AI dla firm", urls: [["Cyfryzacja i AI", "https://thebestjob.org/pl/cyfryzacja-ai/"], ["FAQ AI", "https://thebestjob.org/pl/faq-ai-transformacja-cyfrowa/"]] },
      { keys: ["cyfr", "crm", "automatyz", "qr"], title: "Transformacja cyfrowa", urls: [["Cyfryzacja i AI", "https://thebestjob.org/pl/cyfryzacja-ai/"]] },
      { keys: ["strateg", "wejś", "wejs"], title: "Strategia wejścia", urls: [["Strategia wejścia", "https://thebestjob.org/pl/uslugi/strategia-wejscia-na-rynek/"]] }
    ]
  };

  var commercial = [
    "costo", "costi", "prezzo", "prezzi", "preventivo", "tariffa", "tariffe", "quanto costa", "quanto cost",
    "fee", "price", "pricing", "quote", "quotation", "budget", "sconto", "invoice", "fattura",
    "contratto", "contratti", "clausol", "sla", "condizioni commercial", "commercial terms", "umow", "cena", "ceny", "koszt", "wycen",
    "fiscale", "fiscali", "tassaz", "tasse", "iva ", "vat", "cit ", "pit ", "contabilit", "payroll", "busta paga", "zus",
    "roi", "margine", "day rate", "compenso", "onorario", "parcella",
    "come si registra", "passo passo", "procedura", "adempiment", "licenza specifica", "permesso specific",
    "integrazion", "api ", "codice sorgente", "implementaz", "architettura", "gdpr tecnico",
    "assunzione", "contratto di lavoro", "personale", "stipend",
    "nel nostro caso", "per la nostra azienda", "per il nostro progetto"
  ];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&", "<": "<", ">": ">", '"': """, "'": "&#39;" })[c];
    });
  }

  function isCommercial(q) {
    return commercial.some(function (k) { return q.indexOf(k) !== -1; });
  }

  function findPage(q) {
    var list = pages[lang] || pages.it;
    for (var i = 0; i < list.length; i++) {
      for (var j = 0; j < list[i].keys.length; j++) {
        if (q.indexOf(list[i].keys[j]) !== -1) return list[i];
      }
    }
    return null;
  }

  function linksHtml(urls) {
    return urls.map(function (u) {
      return '<a href="' + esc(u[1]) + '" style="display:inline-block;margin:4px 6px 0 0;padding:4px 8px;border-radius:999px;background:#f3f5fb;border:1px solid #e2e8f0;color:#312e81;text-decoration:none;font-weight:600;font-size:.82rem">' + esc(u[0]) + "</a>";
    }).join("");
  }

  function contactBlock() {
    return '<div style="margin-top:8px"><a href="' + esc(t.contactUrl) + '" style="display:inline-block;background:#0e9bb8;color:#fff;text-decoration:none;font-weight:700;border-radius:999px;padding:6px 12px;font-size:.85rem">' + esc(t.contactCta) + '</a><div style="margin-top:6px;font-size:.8rem;color:#5c6578"><a href="mailto:' + t.email + '">' + t.email + "</a> · <a href=\"tel:+48788403091\">" + t.phone + "</a></div></div>";
  }

  function answer(q) {
    if (isCommercial(q)) {
      return "<p>" + esc(t.commercial) + "</p>" + contactBlock();
    }
    var page = findPage(q);
    if (page) {
      return "<p><strong>" + esc(page.title) + ".</strong> " + esc(t.more) + "</p>" + linksHtml(page.urls) + contactBlock();
    }
    var faqs = window.tbjPageFaqs || [];
    for (var i = 0; i < faqs.length; i++) {
      var fq = String(faqs[i].q || "").toLowerCase();
      var fa = String(faqs[i].a || "");
      var words = q.split(/\s+/);
      var hit = words.some(function (w) { return w.length > 3 && (fq.indexOf(w) !== -1 || fa.toLowerCase().indexOf(w) !== -1); });
      if (hit && !isCommercial(fa.toLowerCase())) {
        return "<p>" + esc(fa) + "</p><p>" + esc(t.more) + "</p>" + contactBlock();
      }
    }
    return "<p>" + esc(t.fallback) + "</p>" + contactBlock();
  }

  var root = document.createElement("div");
  root.innerHTML =
    '<div id="tbj-chat" style="display:none;position:fixed;bottom:84px;right:20px;z-index:1000;width:340px;max-width:92vw;background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.18);border:1px solid #dce3f0;font-family:system-ui,sans-serif;flex-direction:column;max-height:520px">' +
      '<div style="background:#312e81;color:#fff;padding:12px 16px;border-radius:16px 16px 0 0;display:flex;justify-content:space-between;align-items:center"><strong>' + esc(t.title) + '</strong><button type="button" id="tbj-chat-x" aria-label="Close" style="background:none;border:0;color:#fff;font-size:1.3rem;cursor:pointer;line-height:1">×</button></div>' +
      '<div id="tbj-msgs" style="overflow-y:auto;padding:12px;font-size:.9rem;max-height:320px;background:#fafbff;line-height:1.45"></div>' +
      '<div style="padding:6px 10px 0;font-size:.72rem;color:#5c6578">' + esc(t.hint) + "</div>" +
      '<div style="padding:8px;display:flex;gap:6px"><input id="tbj-input" placeholder="' + esc(t.placeholder) + '" style="flex:1;padding:8px 10px;border:1px solid #dce3f0;border-radius:8px;font-size:.9rem"><button type="button" id="tbj-send" style="background:#0e9bb8;color:#fff;border:0;border-radius:8px;padding:8px 12px;font-weight:600;cursor:pointer">' + esc(t.send) + "</button></div>" +
    "</div>" +
    '<button id="tbj-chat-btn" type="button" aria-label="Chat" style="position:fixed;bottom:20px;right:20px;z-index:999;background:#312e81;color:#fff;border:0;border-radius:50%;width:56px;height:56px;font-size:1.5rem;cursor:pointer;box-shadow:0 4px 16px rgba(49,46,129,.35)">💬</button>';
  document.body.appendChild(root);

  var panel = document.getElementById("tbj-chat");
  var msgs = document.getElementById("tbj-msgs");
  var input = document.getElementById("tbj-input");
  var opened = false;

  function bubble(html, mine) {
    var d = document.createElement("div");
    d.style.margin = "6px 0";
    d.style.textAlign = mine ? "right" : "left";
    var s = document.createElement("span");
    s.style.cssText = "display:inline-block;max-width:100%;padding:8px 10px;border-radius:12px;text-align:left;" + (mine ? "background:#eef2ff" : "background:#fff;border:1px solid #e6ebf5");
    if (mine) s.textContent = html; else s.innerHTML = html;
    d.appendChild(s);
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function openChat() {
    panel.style.display = "flex";
    if (!opened) {
      opened = true;
      bubble("<p>" + esc(t.welcome) + "</p>" + contactBlock(), false);
    }
    input.focus();
  }

  document.getElementById("tbj-chat-btn").addEventListener("click", openChat);
  document.getElementById("tbj-chat-x").addEventListener("click", function () { panel.style.display = "none"; });
  function ask() {
    var raw = (input.value || "").trim();
    if (!raw) return;
    bubble(raw, true);
    input.value = "";
    bubble(answer(raw.toLowerCase()), false);
  }
  document.getElementById("tbj-send").addEventListener("click", ask);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") ask(); });
})();
