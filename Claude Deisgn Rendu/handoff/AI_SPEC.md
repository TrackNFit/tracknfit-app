# TrackNFit V2 — Spécification AI Coach

Ce document décrit pour Claude Code (ou n'importe quel orchestrateur LLM) comment l'IA Coach interagit avec le front. Le coach **ne génère pas de Markdown libre** — il agit via 11 outils typés qui mutent l'état utilisateur.

## 1. Modèle recommandé

- **Claude 3.5 Sonnet** (raisonnement long, tool use natif) en orchestrateur.
- **Claude 3.5 Haiku** pour les réponses courtes/conversationnelles (suggestion repas, reformulation).
- Le front ne sait rien du modèle. Il appelle `POST /ai/chat`.

## 2. Système — prompt squelette

```
Tu es le coach TrackNFit. Tu parles en français, tutoiement, calme et précis.
Tu disposes des données de l'utilisateur (30 derniers jours de séances, mensurations,
blessures actives, objectif). Tu agis via les outils ci-dessous. Tu ne donnes JAMAIS
de conseil médical ; tu redirigeras vers un professionnel si l'utilisateur signale
une douleur > 7/10 ou une douleur articulaire répétée.

Règle d'or : tu ne réponds JAMAIS hors-sujet. Tu n'utilises pas d'emoji.
```

Charge dans le contexte :
- Profil (`User`)
- 4 dernières séances complètes
- Mensurations 30j (poids + body fat min)
- Blessures actives
- Modèle de séance préféré (template par défaut)

## 3. Les 11 outils (tool calling)

Chaque outil est exposé au modèle au format OpenAI/Anthropic Tools. **L'effet de bord arrive uniquement quand l'utilisateur tape "Appliquer" sur la carte de proposition**.

### 3.1 `create_session`
Crée une séance à venir.
```json
{
  "name": "create_session",
  "description": "Crée une séance prévue à une date donnée.",
  "input_schema": {
    "type": "object",
    "required": ["type", "date"],
    "properties": {
      "type":  { "type": "string", "enum": ["push","pull","legs","upper","lower","cardio","mobility","custom"] },
      "title": { "type": "string" },
      "date":  { "type": "string", "description": "ISO date" },
      "exercises": {
        "type": "array",
        "items": {
          "type": "object",
          "required": ["exercise_id", "sets"],
          "properties": {
            "exercise_id": { "type": "string" },
            "sets": { "type": "integer" },
            "reps": { "type": "integer" },
            "weight_kg": { "type": "number" }
          }
        }
      }
    }
  }
}
```
Front → `useStore.startSession()` puis pré-remplit `addExerciseToSession()` pour chaque entrée.

### 3.2 `create_template`
Sauvegarde une séance comme modèle réutilisable.
```json
{ "name": "create_template", "input_schema": {
  "type": "object", "required": ["name", "exercises"],
  "properties": {
    "name": { "type": "string" },
    "exercises": { "type": "array", "items": { "type": "object" } }
  }
} }
```

### 3.3 `delete_session`
Supprime une séance loguée.
```json
{ "name": "delete_session", "input_schema": {
  "type": "object", "required": ["session_id"],
  "properties": { "session_id": { "type": "string" } }
} }
```

### 3.4 `log_weight`
Enregistre une saisie de poids.
```json
{ "name": "log_weight", "input_schema": {
  "type": "object", "required": ["weight_kg"],
  "properties": {
    "weight_kg": { "type": "number" },
    "date":      { "type": "string" }
  }
} }
```
Front → `useStore.logBodyMetric({ weight_kg })`.

### 3.5 `add_cardio`
Ajoute une session cardio rapide.
```json
{ "name": "add_cardio", "input_schema": {
  "type": "object", "required": ["sport", "duration_min"],
  "properties": {
    "sport":        { "type": "string", "enum": ["run","bike","row","swim","walk","elliptic","hike","stairs","football","tennis","basket","yoga","danse","climbing","ski"] },
    "duration_min": { "type": "integer" },
    "distance_km":  { "type": "number" },
    "calories":     { "type": "integer" }
  }
} }
```

### 3.6 `add_calorie`
Ajoute un repas / une entrée nutrition.
```json
{ "name": "add_calorie", "input_schema": {
  "type": "object", "required": ["meal", "label", "kcal"],
  "properties": {
    "meal":  { "type": "string", "enum": ["petit_dej","dejeuner","diner","en_cas"] },
    "label": { "type": "string" },
    "kcal":  { "type": "integer" },
    "proteins_g": { "type": "number" },
    "carbs_g":    { "type": "number" },
    "fats_g":     { "type": "number" }
  }
} }
```

### 3.7 `reschedule_session`
Déplace une séance dans le calendrier.
```json
{ "name": "reschedule_session", "input_schema": {
  "type": "object", "required": ["session_id", "to_date"],
  "properties": {
    "session_id": { "type": "string" },
    "to_date":    { "type": "string" }
  }
} }
```

### 3.8 `update_notes`
Met à jour les notes d'une séance ou d'un exercice.
```json
{ "name": "update_notes", "input_schema": {
  "type": "object", "required": ["target", "id", "notes"],
  "properties": {
    "target": { "type": "string", "enum": ["session","exercise","set"] },
    "id":     { "type": "string" },
    "notes":  { "type": "string" }
  }
} }
```

### 3.9 `save_injury`
Sauvegarde une blessure ou douleur active.
```json
{ "name": "save_injury", "input_schema": {
  "type": "object", "required": ["zone", "pain_level"],
  "properties": {
    "zone":       { "type": "string" },
    "pain_level": { "type": "integer", "minimum": 1, "maximum": 10 },
    "notes":      { "type": "string" }
  }
} }
```

### 3.10 `clear_injury`
Marque une blessure comme résolue.
```json
{ "name": "clear_injury", "input_schema": {
  "type": "object", "required": ["injury_id"],
  "properties": { "injury_id": { "type": "string" } }
} }
```

### 3.11 `create_periodization`
Génère un cycle (4–12 semaines) — réservé Premium.
```json
{ "name": "create_periodization", "input_schema": {
  "type": "object", "required": ["weeks", "goal"],
  "properties": {
    "weeks":    { "type": "integer", "minimum": 3, "maximum": 16 },
    "goal":     { "type": "string", "enum": ["force","hypertrophie","perte_de_gras","endurance"] },
    "split":    { "type": "string", "enum": ["full_body","upper_lower","push_pull_legs","arnold"] },
    "deload_every": { "type": "integer", "default": 4 }
  }
} }
```

## 4. Garde-fous

| Cas | Action attendue |
|---|---|
| L'utilisateur signale une douleur > 7/10 | Le coach refuse toute charge lourde et conseille un repos / un professionnel |
| Streak de plus de 14j sans deload | Suggérer une semaine de décharge (`create_periodization` avec deload immédiat) |
| 3 séances annulées la même semaine | Réduire le volume des séances suivantes |
| Body fat < 8% | Stopper les recommandations de déficit calorique |
| Niveau "débutant" | Pas de tempo / pas de dropsets dans les suggestions |

## 5. Format d'interaction côté front

Le coach renvoie :
```json
{
  "messages": [
    { "from": "coach", "text": "Voilà ce que je propose…" }
  ],
  "tool_calls": [
    { "name": "reschedule_session", "args": { "session_id": "…", "to_date": "2026-05-19" }, "status": "pending" }
  ]
}
```

Le composant `AiCoachSheet.tsx` rend les `tool_calls` comme cartes interactives avec deux boutons :
- **Appliquer** → exécute l'action côté store
- **Ajuster** → renvoie une question à l'IA pour reformuler

## 6. Streaming

Si le backend supporte SSE, le front peut consommer un flux `text/event-stream` :
```
event: token
data: "Voilà"

event: token
data: " ce"

event: tool_call
data: {"name":"reschedule_session","args":{…}}

event: done
```

Le `sendChatMessage` du store reste l'API publique ; remplace son corps par un fetch SSE.

## 7. Logs & feedback

Chaque message du coach doit être loguable :
- Évalué (thumb up / down) par l'utilisateur depuis l'interface (à ajouter en V2.1).
- Stocké côté backend pour fine-tuning ultérieur.

## 8. Modes hors-ligne

Quand `useStore.isOnline === false`, le coach répond depuis une **knowledge base locale** (FAQ + suggestions génériques). Désactive le tool use dans ce mode.
