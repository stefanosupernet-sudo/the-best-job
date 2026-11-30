from pathlib import Path
import re
p = Path("index.html")
t = p.read_text(encoding="utf-8")

def once(old, new, label):
    global t
    c = t.count(old)
    print(label, c)
    if c != 1:
        raise SystemExit("bad count " + label + " " + str(c))
    t = t.replace(old, new)

desk = """      <li class=\"nav-item\">
        <a href=\"/italia-polonia/\" aria-expanded=\"false\" aria-haspopup=\"true\">Italia\u2013Polonia <span class=\"chev\">\u25be</span></a>
        <div class=\"dropdown\" role=\"menu\">
          <a href=\"/italia-polonia/\">Hub consulenza Italia\u2013Polonia</a>
          <a href=\"/aprire-attivita-polonia/\">Aprire attivit\u00e0 in Polonia</a>
          <a href=\"/internazionalizzazione-polonia/\">Internazionalizzazione</a>
          <a href=\"/temporary-manager-polonia/\">Temporary manager</a>
          <a href=\"/ricerca-mercato-polonia/\">Ricerca di mercato</a>
          <a href=\"/sviluppo-commerciale-polonia/\">Sviluppo commerciale</a>
          <a href=\"/espansione-italia/\">Entrare nel mercato italiano</a>
          <a href=\"/digital-transformation/\">Digital transformation</a>
          <a href=\"/intelligenza-artificiale-aziende/\">AI per aziende</a>
        </div>
      </li>
"""
marker = '      <li><a id="nav-solutions" href="#soluzioni">Soluzioni</a></li>'
once(marker, desk + marker, "desk-nav")

mob = """    <div class=\"mm-acc\">
      <button type=\"button\" onclick=\"this.parentElement.classList.toggle('open')\">Italia\u2013Polonia</button>
      <div class=\"mm-panel\">
        <a href=\"/italia-polonia/\" onclick=\"closeMM()\">Hub consulenza Italia\u2013Polonia</a>
        <a href=\"/aprire-attivita-polonia/\" onclick=\"closeMM()\">Aprire attivit\u00e0 in Polonia</a>
        <a href=\"/internazionalizzazione-polonia/\" onclick=\"closeMM()\">Internazionalizzazione</a>
        <a href=\"/temporary-manager-polonia/\" onclick=\"closeMM()\">Temporary manager</a>
        <a href=\"/ricerca-mercato-polonia/\" onclick=\"closeMM()\">Ricerca di mercato</a>
        <a href=\"/sviluppo-commerciale-polonia/\" onclick=\"closeMM()\">Sviluppo commerciale</a>
        <a href=\"/espansione-italia/\" onclick=\"closeMM()\">Entrare nel mercato italiano</a>
        <a href=\"/digital-transformation/\" onclick=\"closeMM()\">Digital transformation</a>
        <a href=\"/intelligenza-artificiale-aziende/\" onclick=\"closeMM()\">AI per aziende</a>
      </div>
    </div>
"""
mm = """    <div class=\"mm-acc\">
      <button type=\"button\" onclick=\"this.parentElement.classList.toggle('open')\">Servizi</button>"""
once(mm, mob + mm, "mobile-nav")
once(
    '<a class="stat stat-link" href="#servizio-startup-polonia"',
    '<a class="stat stat-link" href="/italia-polonia/"',
    "stat1-href",
)
old2 = '<div class="stat"><div class="icon" aria-hidden="true">\U0001f1ee\U0001f1f9</div><span id="stat2">Espansione in Italia</span></div>'
new2 = '<a class="stat stat-link" href="/espansione-italia/" style="text-decoration:none;color:inherit;display:block"><div class="icon" aria-hidden="true">\U0001f1ee\U0001f1f9</div><span id="stat2">Espansione in Italia</span></a>'
once(old2, new2, "stat2-link")
once(
    '<a class="stat stat-link stat-link-ai" href="#impatto-ai"',
    '<a class="stat stat-link stat-link-ai" href="/digital-transformation/"',
    "stat3-href",
)
old4 = """        <!-- Nascosto per ora \u2014 riattivare quando serve
        <div class=\"stat\"><div class=\"icon\" aria-hidden=\"true\">\U0001f4ca</div><span id=\"stat4\">Risultati misurabili</span></div>
        -->"""
new4 = """        <a class=\"stat stat-link\" href=\"/temporary-manager-polonia/\" style=\"text-decoration:none;color:inherit;display:block\"><div class=\"icon\" aria-hidden=\"true\">\U0001f91d</div><span id=\"stat4\">Temporary management</span></a>"""
once(old4, new4, "stat4")
paths = """      <p class=\"hero-paths\" style=\"margin-top:14px;display:flex;flex-wrap:wrap;gap:8px 14px;font-size:.85rem\">
        <a href=\"/italia-polonia/\">Italia\u2013Polonia</a>
        <a href=\"/aprire-attivita-polonia/\">Aprire attivit\u00e0</a>
        <a href=\"/internazionalizzazione-polonia/\">Internazionalizzazione</a>
        <a href=\"/sviluppo-commerciale-polonia/\">Sviluppo commerciale</a>
        <a href=\"/intelligenza-artificiale-aziende/\">AI per aziende</a>
      </p>
"""
faq = '      <a class="faq-link-hero" id="hero-faq-link" href="#faq">'
once(faq, paths + faq, "hero-paths")

m = re.search(r"it:\s*\{", t)
start = m.start()
i = t.find("{", start)
depth = 0
end = None
for j in range(i, len(t)):
    if t[j] == "{":
        depth += 1
    elif t[j] == "}":
        depth -= 1
        if depth == 0:
            end = j
            break
block = t[start:end]
pairs = {
    "stat1": "Espansione internazionale",
    "stat2": "Mercato italiano",
    "stat3": "Digital & AI",
    "stat4": "Temporary management",
}
for key, val in pairs.items():
    pat = rf'("{key}":\s*")(?:(?:\\.|[^"\\])*)(")'
    if not re.search(pat, block):
        raise SystemExit("i18n missing " + key)
    block = re.sub(pat, rf"\1{val}\2", block, count=1)
    print("i18n", key)
t = t[:start] + block + t[end:]
p.write_text(t, encoding="utf-8")
print("patched", len(t), t.count("/italia-polonia/"))
