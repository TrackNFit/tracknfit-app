// src/data/exercises.ts
// Seed exercise database (FR). In production this hydrates from the ExerciseDB API.

import type { Exercise } from '../core/types';

export const EXERCISES: Exercise[] = [
  // ----- Push -----
  { id: 'ex_bench',       name_fr: 'Développé couché',          name_en: 'Bench press',        primary_muscles: ['pectoraux'], secondary_muscles: ['triceps','epaules'], equipment: 'barre',     bodyweight: false, unilateral_capable: false, tags: ['compose','push'] },
  { id: 'ex_incline_db',  name_fr: 'Développé incliné haltères',name_en: 'Incline DB press',   primary_muscles: ['pectoraux'], secondary_muscles: ['epaules','triceps'], equipment: 'haltere',  bodyweight: false, unilateral_capable: true,  tags: ['push'] },
  { id: 'ex_ohp',         name_fr: 'Développé militaire',       name_en: 'Overhead press',     primary_muscles: ['epaules'],   secondary_muscles: ['triceps'],          equipment: 'barre',     bodyweight: false, unilateral_capable: false, tags: ['compose','push'] },
  { id: 'ex_lat_raise',   name_fr: 'Élévations latérales',      name_en: 'Lateral raises',     primary_muscles: ['epaules'],   secondary_muscles: [],                   equipment: 'haltere',   bodyweight: false, unilateral_capable: true,  tags: ['push','iso'] },
  { id: 'ex_pushdown',    name_fr: 'Triceps poulie',            name_en: 'Triceps pushdown',   primary_muscles: ['triceps'],   secondary_muscles: [],                   equipment: 'cable',     bodyweight: false, unilateral_capable: true,  tags: ['push','iso'] },
  { id: 'ex_dip',         name_fr: 'Dips',                      name_en: 'Dips',               primary_muscles: ['triceps'],   secondary_muscles: ['pectoraux','epaules'], equipment: 'poids_du_corps', bodyweight: true, unilateral_capable: false, tags: ['push','compose'] },

  // ----- Pull -----
  { id: 'ex_deadlift',    name_fr: 'Soulevé de terre',          name_en: 'Deadlift',           primary_muscles: ['dos','lombaires'], secondary_muscles: ['ischios','fessiers'], equipment: 'barre', bodyweight: false, unilateral_capable: false, tags: ['compose','pull'] },
  { id: 'ex_pullup',      name_fr: 'Tractions',                 name_en: 'Pull-up',            primary_muscles: ['lats','dos'], secondary_muscles: ['biceps'],          equipment: 'poids_du_corps', bodyweight: true, unilateral_capable: false, tags: ['pull','compose'] },
  { id: 'ex_row_barbell', name_fr: 'Rowing barre',              name_en: 'Barbell row',        primary_muscles: ['dos'],       secondary_muscles: ['biceps','lats'],    equipment: 'barre',     bodyweight: false, unilateral_capable: false, tags: ['pull','compose'] },
  { id: 'ex_row_db',      name_fr: 'Rowing haltère un bras',    name_en: 'Single-arm DB row',  primary_muscles: ['dos'],       secondary_muscles: ['biceps','lats'],    equipment: 'haltere',   bodyweight: false, unilateral_capable: true,  tags: ['pull'] },
  { id: 'ex_curl_bb',     name_fr: 'Curl barre',                name_en: 'Barbell curl',       primary_muscles: ['biceps'],    secondary_muscles: ['avant_bras'],       equipment: 'barre',     bodyweight: false, unilateral_capable: false, tags: ['pull','iso'] },
  { id: 'ex_face_pull',   name_fr: 'Face pull',                 name_en: 'Face pull',          primary_muscles: ['epaules','dos'], secondary_muscles: ['trapezes'],     equipment: 'cable',     bodyweight: false, unilateral_capable: false, tags: ['pull','iso'] },

  // ----- Legs -----
  { id: 'ex_squat',       name_fr: 'Squat barre',               name_en: 'Back squat',         primary_muscles: ['quadriceps','fessiers'], secondary_muscles: ['ischios'], equipment: 'barre', bodyweight: false, unilateral_capable: false, tags: ['legs','compose'] },
  { id: 'ex_split_squat', name_fr: 'Split squat bulgare',       name_en: 'Bulgarian split squat',primary_muscles: ['quadriceps','fessiers'], secondary_muscles: ['ischios'], equipment: 'haltere', bodyweight: false, unilateral_capable: true, tags: ['legs','unilateral'] },
  { id: 'ex_leg_curl',    name_fr: 'Leg curl couché',           name_en: 'Lying leg curl',     primary_muscles: ['ischios'],   secondary_muscles: [],                   equipment: 'machine',   bodyweight: false, unilateral_capable: true,  tags: ['legs','iso'] },
  { id: 'ex_leg_ext',     name_fr: 'Leg extension',             name_en: 'Leg extension',      primary_muscles: ['quadriceps'],secondary_muscles: [],                   equipment: 'machine',   bodyweight: false, unilateral_capable: true,  tags: ['legs','iso'] },
  { id: 'ex_calf',        name_fr: 'Mollets debout',            name_en: 'Standing calf raise',primary_muscles: ['mollets'],   secondary_muscles: [],                   equipment: 'machine',   bodyweight: false, unilateral_capable: true,  tags: ['legs','iso'] },
  { id: 'ex_hip_thrust',  name_fr: 'Hip thrust',                name_en: 'Hip thrust',         primary_muscles: ['fessiers','ischios'], secondary_muscles: ['lombaires'], equipment: 'barre', bodyweight: false, unilateral_capable: false, tags: ['legs','compose'] },

  // ----- Core -----
  { id: 'ex_plank',       name_fr: 'Planche',                   name_en: 'Plank',              primary_muscles: ['abdos','lombaires'], secondary_muscles: [],            equipment: 'poids_du_corps', bodyweight: true, unilateral_capable: false, tags: ['core','timed'] },
  { id: 'ex_hanging_leg', name_fr: 'Relevés de jambes',         name_en: 'Hanging leg raise',  primary_muscles: ['abdos'],     secondary_muscles: ['obliques'],         equipment: 'poids_du_corps', bodyweight: true, unilateral_capable: false, tags: ['core'] },

  // ----- Cardio -----
  { id: 'ex_run',         name_fr: 'Course',                    name_en: 'Run',                primary_muscles: ['mollets'],   secondary_muscles: ['quadriceps','ischios'], equipment: 'poids_du_corps', bodyweight: true, unilateral_capable: false, tags: ['cardio','timed'] },
  { id: 'ex_bike',        name_fr: 'Vélo',                      name_en: 'Cycling',            primary_muscles: ['quadriceps'],secondary_muscles: ['mollets'],          equipment: 'machine',   bodyweight: false, unilateral_capable: false, tags: ['cardio','timed'] },
  { id: 'ex_row_machine', name_fr: 'Rameur',                    name_en: 'Rowing machine',     primary_muscles: ['dos','lats'], secondary_muscles: ['biceps','quadriceps'], equipment: 'machine', bodyweight: false, unilateral_capable: false, tags: ['cardio','timed'] },
];

export const MUSCLE_LABEL_FR: Record<string, string> = {
  pectoraux: 'Pectoraux', dos: 'Dos', lats: 'Dorsaux', trapezes: 'Trapèzes',
  epaules: 'Épaules', biceps: 'Biceps', triceps: 'Triceps', avant_bras: 'Avant-bras',
  abdos: 'Abdos', obliques: 'Obliques', lombaires: 'Lombaires',
  quadriceps: 'Quadriceps', ischios: 'Ischios', fessiers: 'Fessiers',
  mollets: 'Mollets', adducteurs: 'Adducteurs',
};

export const MUSCLE_FILTERS: { id: string; label: string }[] = [
  { id: 'all',         label: 'Tous' },
  { id: 'pectoraux',   label: 'Pectoraux' },
  { id: 'dos',         label: 'Dos' },
  { id: 'epaules',     label: 'Épaules' },
  { id: 'biceps',      label: 'Biceps' },
  { id: 'triceps',     label: 'Triceps' },
  { id: 'quadriceps',  label: 'Quadriceps' },
  { id: 'ischios',     label: 'Ischios' },
  { id: 'fessiers',    label: 'Fessiers' },
  { id: 'mollets',     label: 'Mollets' },
  { id: 'abdos',       label: 'Abdos' },
];
