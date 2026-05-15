// Supabase Edge Function: ai-chat
// Receives a user message + context, calls Claude API, returns structured response with tool_calls.

import Anthropic from 'npm:@anthropic-ai/sdk@0.32.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const TOOLS: Anthropic.Tool[] = [
  {
    name: 'create_session',
    description: "Crée une séance prévue à une date donnée.",
    input_schema: {
      type: 'object' as const,
      required: ['type', 'date'],
      properties: {
        type: { type: 'string', enum: ['push','pull','legs','upper','lower','cardio','mobility','custom'] },
        title: { type: 'string' },
        date: { type: 'string', description: 'ISO date YYYY-MM-DD' },
        exercises: { type: 'array', items: { type: 'object' } },
      },
    },
  },
  {
    name: 'log_weight',
    description: "Enregistre une saisie de poids.",
    input_schema: {
      type: 'object' as const,
      required: ['weight_kg'],
      properties: {
        weight_kg: { type: 'number' },
        date: { type: 'string' },
      },
    },
  },
  {
    name: 'add_calorie',
    description: "Ajoute un repas ou une entrée nutrition.",
    input_schema: {
      type: 'object' as const,
      required: ['meal', 'label', 'kcal'],
      properties: {
        meal: { type: 'string', enum: ['petit_dej','dejeuner','diner','en_cas'] },
        label: { type: 'string' },
        kcal: { type: 'integer' },
        proteins_g: { type: 'number' },
        carbs_g: { type: 'number' },
        fats_g: { type: 'number' },
      },
    },
  },
  {
    name: 'save_injury',
    description: "Sauvegarde une blessure ou douleur active.",
    input_schema: {
      type: 'object' as const,
      required: ['zone', 'pain_level'],
      properties: {
        zone: { type: 'string' },
        pain_level: { type: 'integer', minimum: 1, maximum: 10 },
        notes: { type: 'string' },
      },
    },
  },
  {
    name: 'clear_injury',
    description: "Marque une blessure comme résolue.",
    input_schema: {
      type: 'object' as const,
      required: ['injury_id'],
      properties: { injury_id: { type: 'string' } },
    },
  },
  {
    name: 'reschedule_session',
    description: "Déplace une séance dans le calendrier.",
    input_schema: {
      type: 'object' as const,
      required: ['session_id', 'to_date'],
      properties: {
        session_id: { type: 'string' },
        to_date: { type: 'string' },
      },
    },
  },
  {
    name: 'add_cardio',
    description: "Ajoute une session cardio rapide.",
    input_schema: {
      type: 'object' as const,
      required: ['sport', 'duration_min'],
      properties: {
        sport: { type: 'string', enum: ['run','bike','row','swim','walk','elliptic','hike','stairs','yoga','danse','climbing','ski'] },
        duration_min: { type: 'integer' },
        distance_km: { type: 'number' },
        calories: { type: 'integer' },
      },
    },
  },
];

const SYSTEM_PROMPT = `Tu es le coach TrackNFit. Tu parles en français, tutoiement, calme et précis — jamais d'emoji, jamais d'exclamation.
Tu disposes des données de l'utilisateur fournies dans le contexte. Tu agis via les outils disponibles.
Tu ne donnes JAMAIS de conseil médical ; si la douleur > 7/10 ou articulaire répétée, recommande un professionnel.
Règle d'or : reste concis, pertinent, second-personne. Format : phrases courtes. Pas de markdown. Pas de listes sauf si demandé.
Les actions ne sont appliquées QUE quand l'utilisateur appuie sur "Appliquer".`;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { message, context } = await req.json();

    const anthropic = new Anthropic({
      apiKey: Deno.env.get('ANTHROPIC_API_KEY')!,
    });

    const contextStr = context ? JSON.stringify({
      user: { name: context.user?.first_name, goal: context.user?.goal, level: context.user?.level },
      last_sessions: (context.recent_sessions || []).slice(0, 3).map((s: any) => ({
        type: s.type, volume: s.total_volume_kg, duration: s.duration_s,
        exercises: s.exercises?.length,
      })),
      active_injuries: context.active_injuries || [],
      recent_weight: context.body_metrics_30d?.[0]?.weight_kg,
    }) : '';

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT + (contextStr ? `\n\nContexte utilisateur:\n${contextStr}` : ''),
      messages: [{ role: 'user', content: message }],
      tools: TOOLS,
    });

    // Extract text and tool_calls from response
    let text = '';
    const tool_calls = [];

    for (const block of response.content) {
      if (block.type === 'text') {
        text += block.text;
      } else if (block.type === 'tool_use') {
        tool_calls.push({
          name: block.name,
          args: block.input,
          status: 'pending',
        });
      }
    }

    return new Response(
      JSON.stringify({ text: text.trim(), tool_calls }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({ text: "Je rencontre un problème. Réessaie dans un instant.", tool_calls: [] }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
