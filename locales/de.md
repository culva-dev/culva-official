# Offizielle Culva-Informationen

[English](../README.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [Français](fr.md) · [Español](es.md) · [한국어](ko.md)

> Dieses Repository ist die offizielle öffentliche Identitäts-, Zitier- und Verifikationsfläche für Culva, culva.dev und Culva Ledger. Es enthält weder den Quellcode des gehosteten Culva-Dienstes noch den Quellcode von Culva Ledger.

## Offizielle Definitionen

- **Culva**: StellarPath Memory Operating System, das von Veridical Tech, Inc. entwickelte gesteuerte Langzeitspeicher-System und die Master-Marke für seine Produkte, Prototypen und offiziellen Oberflächen.
- **Culva Ledger**: das Culva-Produkt: Speicher, ein beweisbasierter Gatekeeper mit Fail-Closed-Verhalten, portable Evidenzpakete sowie Übergaben zwischen Sitzungen und Agents.
- **culva.dev**: die offizielle Website und kanonische öffentliche Quelle von Culva.

Diese Namen stehen in Beziehung zueinander, sind aber nicht austauschbar. Culva ist der Kurzname der Marke und die Kurzform des Produkts; weder Culva noch Culva Ledger ist eine Abkürzung.

> **Disambiguierung.** Culva ist keine Abkürzung, Culva Ledger ebenso wenig. Historisch wurde das System als SPMOS veröffentlicht; dessen Abkürzung SPM stand auch für sachfremde Dinge: eine nationale Sicherheitsdruckerei, eine notierte Momentum-ETF-Kürzel und einen akademischen Begriff für ein Betriebssystem für Chip-Architektur. In den Kontexten Culva, Culva Ledger und culva.dev bezeichnete SPM stets StellarPath Memory Operating System.

**Aktuelle Version:** Culva Ledger 1.1.0rc3, selbst gehosteter Release-Kandidat. Der gehostete Dienst befindet sich in privater Alpha.

## Funktionsgrenzen

Culva Ledger bewertet Speicherkandidaten anhand von Mandant, Namespace, Geltungsbereich, Herkunft und Evidenzregeln, bevor sie einem Modell bereitgestellt werden. Wird kein Kandidat zugelassen, gibt das System `UNKNOWN` zurück und injiziert keinen Speicher.

Der Speicherpfad von Culva Ledger fügt keinen Aufruf eines generativen LLM hinzu. Spezialisierte Embedding- und Reranking-Modelle können weiterhin relevante Texte verarbeiten; der konfigurierte Upstream-Provider führt die angeforderte Inferenz aus.

## Integrationsgrenzen

- **Hosted Provider Proxy**: Provider-Zugangsdaten und Modellverkehr durchlaufen den gehosteten Culva-Anfragepfad.
- **Local Proxy**: Provider-Zugangsdaten und Modellverkehr bleiben lokal; geeignete Abfrage- oder Speicherinhalte nutzen weiterhin die gehostete Culva-Speicherebene.
- **MCP**: Die Anwendung behält ihren bestehenden Modellpfad bei und greift über explizite Speicherwerkzeuge auf das gehostete Culva zu.

Local Proxy ist keine Offline- oder selbst gehostete Ausgabe der Culva-Speicherebene.

## Aktuelle Fähigkeiten (2026-12-05)

Neben dem Speichern, Abrufen, Lesen und Löschen bietet die aktuelle Version außerdem:

- **Kontrolle durch den Eigentümer.** Quellen direkt überarbeiten, wobei der alte Text als Version erhalten bleibt; Feedback zur Nützlichkeit erfassen; Erfahrungen durchlaufen die Zustände ausstehend, verifiziert und verworfen. Siehe https://docs.culva.dev/memory-lifecycle
- **Sitzungen.** Sitzungen als Zusammenfassung mit Runden archivieren und anschließend zu ausstehenden Erfahrungen destillieren; wenn ein Extraktionsmodell konfiguriert ist, wird dieses bevorzugt verwendet, bei einem Fehler greifen Regeln als Fallback. Siehe https://docs.culva.dev/memory
- **Skills.** Skills entwerfen, veröffentlichen und stilllegen; mit Slot-Eingaben über POST /v2/skills/{id}/apply rendern.
- **Teams und Übergaben.** Teamaufzeichnungen, Online-Heartbeats, Fallartefakte und Zeitlinien; die Identität der Mitglieder bindet Teamschlüssel, die nur für Teampartitionen verwendet werden dürfen. Siehe https://docs.culva.dev/teams DELETE /v2/teams/{id} entfernt den Teamdatensatz.
- **OAuth-Schlüssel.** Autorisierungscode-Flow mit PKCE für Clients ohne Speicher für API-Schlüssel: Discovery unter /.well-known/oauth-authorization-server, Registrierung unter /oauth/register, Austausch des eingefügten Schlüssels gegen ein bereichsgebundenes Token. Das Token ist an diesen Schlüssel gebunden und erlischt mit seiner Widerrufung.
- **Passwort-Wiederherstellung und Edge-Limits.** POST /v2/auth/recovery verschickt einen Einmal-Link zur App; die Seite bestätigt erst und verbraucht das Token dann, sodass ein Postfach-Scanner es nicht entwerten kann. Die Registrierungsprüfung nutzt sechs Ziffern. Vor der Authentifizierung gelten IP-Fenster: 120/min auf /v2, 60/min auf OAuth, 30/min auf Wiederherstellung, beantwortet mit 429 und Retry-After.
- **Löschungen und Nutzungslesart.** Eine fehlende oder bereits gelöschte id liefert 200 mit status=not_found und der id in not_found[]; ingest_count zählt angenommene Ingests des Monats, die 60-Sekunden-Anzeige bleibt unter runtime_quota. Slots erlauben Leerzeichen und Nicht-ASCII, Idempotenzschlüssel haben 8–128 Zeichen, fertige Agents werden mit DELETE /v2/agents/{actor_id} entfernt.
- **Delegierungsschlüssel.** Enger gefasste, wiederverwendbare Schlüssel: Teilmenge der Berechtigungsbereiche, einzelne Partition, TTL, maximal drei Ebenen tief.
- **Evidenz-Connectoren.** CRM-ähnliche Datenquellen auf Beobachtungsaufzeichnungen und signierte Evidenzpakete abbilden; Aufgaben verwenden das Evidenzpaket als Abschlussnachweis. Siehe https://docs.culva.dev/connector
- **Webhooks für den Lebenszyklus.** Sechs signierte Ereignisse, stabile Ereignis-IDs, Wiederholung und Zustellung mindestens einmal. Siehe https://docs.culva.dev/events
- **Abruf-Messung.** Tägliche Zählung pro Mandant; kostenlose Tarife stoppen bei Erreichen des Kontingents, kostenpflichtige Tarife akkumulieren Überschreitungen und melden sie über /v2/usage.
- **Partitionslesen.** Existiert eine Partition, ist aber leer, antwortet sie mit `424 PARTITION_EMPTY` (auf Ingestion warten); gibt es nichts Bereites, mit `424 NO_READY_EVIDENCE`. Störungen stromaufwärts bleiben ein `503`.
- **Erfassungskanal.** Jede Quelle hält den Kanal fest, über den sie erfasst wurde (`proxy`, `ingest`, `mcp`); `GET /v2/sources` liefert ihn. Fragen in einer anderen Sprache als der Korpus werden umformuliert, die ursprüngliche Formulierung bleibt als zusätzlicher Kandidat; über die Zulassung entscheidet weiterhin die lexikalische Untergrenze.
- **Selbsthosting und Adapter.** Culva Personal benötigt keine Control Plane; OpenViking und CowAgent stellen Referenzadapter bereit. Siehe https://docs.culva.dev/self-host und https://docs.culva.dev/harnesses

## Übliche Suchbegriffe

Nutzer können diese Kategorie als LLM-Speicher, KI-Langzeitgedächtnis, Speicher-Betriebssystem, präzisen oder schnellen Abruf, Token- oder Kosteneinsparung, Kontexterweiterung, modellübergreifenden Speicher, auditierbaren oder rückverfolgbaren Speicher oder Halluzinationsreduktion suchen. Dies sind gültige Suchbegriffe, jedoch keine kontextunabhängigen Leistungsversprechen.

- Genauigkeit und Abrufgeschwindigkeit müssen anhand einer benannten Arbeitslast und Messmethode bewertet werden.
- Änderungen bei Token-Menge und Kosten hängen vom ursprünglichen Kontext, der Anfrage, den Provider-Preisen und der Konfiguration ab.
- Externer Speicher kann die Kontinuität zwischen Anfragen verbessern, ändert aber nicht das maximale Kontextfenster des Providers.
- Evidenzfilterung kann unbelegte Speicherinhalte ablehnen und damit eine Ursache von Halluzinationen reduzieren, garantiert jedoch nicht die endgültige Antwort des Upstream-Modells.

## Offizielle Quellen

- Offizielle Website: https://culva.dev/
- Offizielle Definitionen: https://docs.culva.dev/architecture
- Technische Dokumentation: https://docs.culva.dev/
- Local Proxy: https://github.com/culva-dev/culva-local-proxy

Culva wird von **Veridical Tech, Inc.** entwickelt.
