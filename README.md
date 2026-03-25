# Technical Challenge: File Validation Service

## Kontext

Du baust einen Service für eine Multi-Tenant SaaS-Plattform, über die Unternehmen sensible Dokumente hochladen (Ausweise, Verträge, Gehaltsnachweise). Hochgeladene Dateien müssen **vor der Weiterverarbeitung** validiert werden — bevor sie gespeichert oder an externe Services weitergegeben werden.

Dieser Service ist die **erste Verteidigungslinie** gegen ungültige, manipulierte oder potenziell gefährliche Uploads.

---

## Deine Aufgabe

### Teil 1: Implementation (~25 Min)

Implementiere den `FileValidationService` in `src/services/file-validation.service.ts`.

Der Service soll folgende Prüfungen durchführen:

1. **Empty File Check** — Leere Dateien (0 Bytes) ablehnen.
2. **Magic Byte Validation** — Den tatsächlichen Dateityp anhand der Magic Bytes erkennen, **nicht** anhand der Dateiendung. Eine `malware.exe` umbenannt zu `bewerbung.pdf` muss erkannt werden.
3. **MIME Type Allowlist** — Nur konfigurierte MIME Types zulassen.
4. **File Size Limit** — Dateien über dem konfigurierten Limit ablehnen.
5. **Image Dimension Check** _(optional, wenn in Config gesetzt)_ — Bei Bilddateien die Dimensionen gegen konfigurierte Limits prüfen.

**Wichtige Anforderungen:**

- Die Konfiguration (`ValidationConfig`) wird von außen injiziert — keine hardcodierten Werte.
- Alle Validierungsfehler sollen gesammelt werden (nicht beim ersten Fehler abbrechen).
- Fehler müssen maschinenlesbar (Error Code) **und** menschenlesbar (Message) sein.
- Der Service soll einfach um neue Validierungen erweiterbar sein.

Die Interfaces findest du in `src/types/index.ts`, eine Magic-Bytes-Referenz in `src/reference/magic-bytes.ts`.

### Teil 2: Tests (~15 Min)

Schreibe Tests für deinen Service in `tests/file-validation.test.ts`. Ein Beispieltest ist bereits vorhanden.

Wir erwarten keine 100% Coverage — aber wir wollen sehen **wie** du testest:

- Welche Szenarien sind dir wichtig?
- Wie gehst du mit Edge Cases um?
- Testest du Verhalten oder Implementation?

### Teil 3: Design-Diskussion (~20 Min)

Nach der Implementation besprechen wir:

- **Erweiterbarkeit**: Morgen kommt die Anforderung, PDF-Seitenanzahl zu limitieren oder einen Virus-Scan einzubauen. Wie würdest du deinen Service erweitern ohne bestehenden Code zu ändern?
- **Integration**: Wie würde dieser Service in eine größere Upload-Pipeline eingebettet? Denke an: Wo wird gespeichert, wer ruft den Service auf, was passiert bei Fehlern?
- **Security**: Welche Angriffsvektoren siehst du bei File Uploads generell? Was deckt dieser Service ab, was nicht?
- **Multi-Tenancy**: Verschiedene Mandanten sollen unterschiedliche Upload-Limits haben. Wie würdest du das abbilden?

---

## Projektstruktur

```
file-validation-challenge/
├── src/
│   ├── types/
│   │   └── index.ts              # Interfaces (vorgegeben)
│   ├── reference/
│   │   └── magic-bytes.ts        # Magic Bytes Referenz (vorgegeben)
│   └── services/
│       └── file-validation.service.ts   # ← Hier implementierst du
├── tests/
│   └── file-validation.test.ts   # ← Hier testest du
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

## Setup

```bash
npm install
npm test         # Tests ausführen
npm run test:watch  # Tests im Watch-Mode
npm run typecheck   # Type-Check ohne Build
```

## Hinweise

- Du darfst die vorgegebenen Interfaces erweitern, aber nicht ihre bestehenden Properties ändern.
- Du darfst zusätzliche Dateien/Module anlegen wenn du willst.
- Externe npm-Packages sind erlaubt wenn du sie begründen kannst — aber die Aufgabe ist bewusst ohne lösbar.
- Es geht uns nicht um Perfektion in 25 Minuten, sondern um deine Herangehensweise, Codequalität und Denkweise.
