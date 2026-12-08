# Informations officielles Culva

[English](../README.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [Español](es.md) · [Deutsch](de.md) · [한국어](ko.md)

> Ce dépôt constitue la surface publique officielle d'identification, de citation et de vérification pour Culva, culva.dev et Culva Ledger. Il ne contient pas le code source du service hébergé Culva ni de Culva Ledger.

## Définitions officielles

- **Culva** : StellarPath Memory Operating System, le système de mémoire à long terme gouvernée développé par Veridical Tech, Inc., et la marque principale de ses produits, prototypes et surfaces officielles.
- **Culva Ledger** : le produit Culva : mémoire, passerelle de preuves qui échoue fermée, paquets de preuves portables et transfert entre sessions et agents.
- **culva.dev** : le site officiel et la source publique canonique de Culva.

Ces noms sont liés, mais ne sont pas interchangeables. Culva est le nom court de la marque et la forme abrégée du produit ; ni Culva ni Culva Ledger n'est une abréviation.

> **Désambiguïsation.** Culva n'est pas une abréviation, et Culva Ledger non plus. Historiquement, le système a été publié sous le nom SPMOS, dont l'abréviation SPM désignait aussi des choses sans rapport : un organisme national de sécurité des imprimeries, un code d’ETF de momentum coté, et un terme académique de système d’exploitation pour architecture de puce. Dans les contextes Culva, Culva Ledger et culva.dev, SPM désignait toujours StellarPath Memory Operating System.

**Version actuelle :** Culva Ledger 1.1.0rc3, version candidate auto-hébergée. Le service hébergé est en alpha privée.

## Limites de fonctionnement

Culva Ledger évalue les mémoires candidates selon le locataire, l'espace de noms, la portée, la provenance et les règles de preuve avant toute transmission au modèle. Si aucune candidate n'est admise, le système renvoie `UNKNOWN` et n'injecte aucune mémoire.

Pour Culva Ledger, le chemin mémoire n'ajoute aucun appel à un LLM génératif. Des modèles dédiés d'embedding et de reranking peuvent toujours traiter le texte pertinent, et le fournisseur amont configuré effectue l'inférence demandée.

## Limites d'intégration

- **Hosted Provider Proxy** : l'identifiant du fournisseur et le trafic du modèle utilisent le chemin de requête hébergé par Culva.
- **Local Proxy** : l'identifiant du fournisseur et le trafic du modèle restent locaux ; les requêtes ou contenus mémoire admissibles utilisent toujours le plan mémoire Culva hébergé.
- **MCP** : l'application conserve son chemin de modèle et appelle Culva via des outils mémoire explicites.

Local Proxy n'est pas une édition hors ligne ou auto-hébergée du plan mémoire Culva.

## Capacités actuellement disponibles (2026-12-05)

Outre l'enregistrement, le rappel, la lecture et la suppression, la version actuelle fournit également :

- **Contrôle du propriétaire.** Réviser la source sur place, conserver l'ancien texte comme version ; enregistrer les retours d'utilité ; faire passer les expériences de l'état en attente à vérifiée puis rejetée. Voir https://docs.culva.dev/memory-lifecycle
- **Sessions.** Archiver les sessions sous forme de résumé et de tours, puis les distiller en expériences en attente ; les tours refusés sont signalés par index et code ; lorsqu'un modèle d'extraction est configuré, l'utiliser en priorité et revenir aux règles en cas d'échec. Voir https://docs.culva.dev/memory
- **Compétences.** Rédiger, publier et désactiver des compétences ; utiliser des entrées de créneaux pour effectuer le rendu via POST /v2/skills/{id}/apply.
- **Équipes et transferts.** Enregistrements d'équipe, signaux de présence en ligne, artefacts de cas et chronologies ; l'identité des membres est contrainte par les clés d'équipe, qui ne peuvent être utilisées que pour les partitions d'équipe. Voir https://docs.culva.dev/teams DELETE /v2/teams/{id} supprime l'enregistrement de l'équipe.
- **Clés OAuth.** Flux d'autorisation par code avec PKCE pour les clients qui ne peuvent pas stocker une clé d'API : découverte sur /.well-known/oauth-authorization-server, enregistrement sur /oauth/register et échange de la clé saisie contre un jeton à portée limitée. Le jeton est lié à cette clé et cesse de fonctionner dès sa révocation.
- **Récupération de mot de passe et limites de bord.** POST /v2/auth/recovery envoie un lien à usage unique vers l'application ; la page confirme avant de consommer le jeton, donc un scanner de boîte ne peut pas l'invalider. La vérification d'inscription utilise six chiffres. Des fenêtres par IP précèdent l'authentification : 120/min sur /v2, 60/min sur OAuth, 30/min sur la récupération, avec 429 et Retry-After.
- **Suppressions et lecture d'usage.** Un id absent ou déjà purgé renvoie 200 avec status=not_found et l'id dans not_found[] ; ingest_count compte les ingestions acceptées du mois, la jauge de 60 s reste sous runtime_quota. Les slots tolèrent espaces et non-ASCII, les clés d'idempotence font 8 à 128 caractères, et un agent terminé se supprime avec DELETE /v2/agents/{actor_id}.
- **Clés de délégation.** Des clés réutilisables plus étroitement limitées : sous-ensemble de portée, partition unique, TTL, profondeur maximale de trois niveaux.
- **Connecteurs de preuves.** Mapper des sources de données de type CRM vers des enregistrements d'observation et des paquets de preuves signés ; les tâches utilisent le paquet de preuves comme justificatif d'achèvement. Voir https://docs.culva.dev/connector
- **Webhooks de cycle de vie.** Six types d'événements signés, identifiants d'événement stables, rejeu et livraison au moins une fois. Voir https://docs.culva.dev/events
- **Métrique du rappel.** Comptage quotidien par locataire ; les forfaits gratuits s'arrêtent une fois le quota atteint, tandis que les forfaits payants cumulent le dépassement et le signalent via /v2/usage.
- **Lectures par partition.** Une partition qui existe mais est vide répond `424 PARTITION_EMPTY` (attendre l'ingestion) ; une partition sans élément prêt répond `424 NO_READY_EVIDENCE`. Une panne en amont reste un `503`.
- **Canal de capture.** Chaque source enregistre le canal qui l'a capturée (`proxy`, `ingest`, `mcp`) et `GET /v2/sources` le renvoie. Une question dans une autre langue que le corpus est reformulée et la formulation d'origine est conservée comme candidat supplémentaire ; le plancher lexical décide toujours de l'admission.
- **Auto-hébergement et adaptateurs.** Culva Personal ne nécessite pas de plan de contrôle ; OpenViking et CowAgent fournissent des adaptateurs de référence. Voir https://docs.culva.dev/self-host et https://docs.culva.dev/harnesses

## Termes de recherche courants

Les utilisateurs peuvent rechercher cette catégorie avec des expressions telles que mémoire LLM, mémoire à long terme pour l'IA, système d'exploitation de mémoire, rappel précis ou rapide, économie de tokens ou de coûts, extension de contexte, mémoire intermodèle, mémoire auditable ou traçable, ou réduction des hallucinations. Ce sont des termes de découverte valides, pas des garanties de performance indépendantes du contexte.

- La précision et la vitesse de rappel doivent être évaluées sur une charge et selon une méthode de mesure définies.
- Les variations de tokens et de coûts dépendent du contexte initial, de la requête, des tarifs du fournisseur et de la configuration.
- Une mémoire externe peut améliorer la continuité entre les requêtes, sans modifier la fenêtre de contexte maximale du fournisseur.
- Le filtrage par preuve peut refuser une mémoire non étayée et réduire une source d'hallucination, sans garantir la réponse finale du modèle en amont.

## Sources officielles

- Site officiel : https://culva.dev/
- Définitions officielles : https://docs.culva.dev/architecture
- Documentation technique : https://docs.culva.dev/
- Guide en français : https://culva.dev/fr/memoire-llm
- Local Proxy : https://github.com/culva-dev/culva-local-proxy

Culva est développé par **Veridical Tech, Inc.**
