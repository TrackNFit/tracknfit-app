import { supabase } from '../lib/supabase';
import { useStore } from '../stores/useStore';
import type { ChatMessage, AiToolCall, AiToolName } from '../core/types';

const uid = () => Math.random().toString(36).slice(2, 10);

// Calls the Supabase Edge Function /ai-chat
export async function sendAiMessage(text: string) {
  const store = useStore.getState();
  const { user, sessions, body_metrics, injuries } = store;

  const context = {
    user,
    recent_sessions: sessions.slice(0, 4),
    body_metrics_30d: body_metrics.slice(0, 10),
    active_injuries: injuries.filter((i) => !i.resolved),
  };

  try {
    const { data, error } = await supabase.functions.invoke('ai-chat', {
      body: { message: text, context },
    });

    if (error) throw error;

    const reply: ChatMessage = {
      id: uid(),
      from: 'coach',
      ts: Date.now(),
      text: data.text || "Je ne comprends pas, reformule.",
      tool_calls: data.tool_calls || [],
    };
    useStore.setState((s) => ({ chat: [...s.chat, reply] }));
  } catch (err) {
    console.error('AI chat error', err);
    const fallback: ChatMessage = {
      id: uid(), from: 'coach', ts: Date.now(),
      text: "Je suis hors-ligne. Tes données sont sauvegardées localement.",
    };
    useStore.setState((s) => ({ chat: [...s.chat, fallback] }));
  }
}

// Applies an AI tool call locally (side effect on store).
export function applyToolLocally(tool: AiToolCall) {
  const store = useStore.getState();

  switch (tool.name as AiToolName) {
    case 'log_weight': {
      const { weight_kg } = tool.args as { weight_kg: number; date?: string };
      store.logBodyMetric({ weight_kg });
      break;
    }
    case 'save_injury': {
      const { zone, pain_level, notes } = tool.args as { zone: string; pain_level: number; notes?: string };
      store.logInjury({ zone, pain_level, notes });
      break;
    }
    case 'clear_injury': {
      const { injury_id } = tool.args as { injury_id: string };
      store.resolveInjury(injury_id);
      break;
    }
    case 'add_calorie': {
      const { meal, label, kcal, proteins_g, carbs_g, fats_g } = tool.args as any;
      store.logMeal({ meal, label, kcal, proteins_g, carbs_g, fats_g });
      break;
    }
    case 'create_session': {
      const { type, title } = tool.args as { type: any; title?: string };
      store.navigate('session_type', { preset_type: type, preset_title: title });
      break;
    }
    default:
      break;
  }
}
