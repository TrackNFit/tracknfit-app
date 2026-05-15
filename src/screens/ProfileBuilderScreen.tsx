// src/screens/ProfileBuilderScreen.tsx — multi-step onboarding form.
// Prénom · Sexe · Naissance · Taille · Poids · Objectif · Niveau · Fréquence · Matériel · Blessures

import React from 'react';
import { useStore } from '../stores/useStore';
import { Button, ButtonGhost, ButtonTonal, Chip, Eyebrow, Segmented, TextField, BigNumberInput } from '../components/ui/tnf';
import { IconChevron } from '../components/ui/icons';
import { t } from '../core/i18n';
import type { Equipment, Gender, Goal, Level } from '../core/types';

const STEPS = [
  'first_name', 'gender', 'birthday', 'height', 'weight',
  'goal', 'level', 'frequency', 'equipment', 'injuries',
] as const;
type Step = typeof STEPS[number];

export const ProfileBuilderScreen: React.FC = () => {
  const completeProfile = useStore((s) => s.completeProfile);
  const resetTo = useStore((s) => s.resetTo);

  const [stepIdx, setStepIdx] = React.useState(0);
  const [first_name, setName] = React.useState('');
  const [gender, setGender] = React.useState<Gender>('M');
  const [birthday, setBirthday] = React.useState('1996-05-15');
  const [height_cm, setHeight] = React.useState('178');
  const [weight_kg, setWeight] = React.useState('78');
  const [goal, setGoal] = React.useState<Goal>('hypertrophie');
  const [level, setLevel] = React.useState<Level>('intermediaire');
  const [frequency, setFrequency] = React.useState(4);
  const [equipment, setEquipment] = React.useState<Equipment[]>(['salle_complete']);
  const [injuries, setInjuries] = React.useState('');

  const step: Step = STEPS[stepIdx];
  const total = STEPS.length;

  const advance = () => {
    if (stepIdx < total - 1) setStepIdx(stepIdx + 1);
    else {
      completeProfile({
        first_name: first_name || 'Toi',
        avatar_initials: (first_name || 'To').slice(0, 2).toUpperCase(),
        gender, birthday,
        height_cm: parseFloat(height_cm) || undefined,
        weight_kg: parseFloat(weight_kg) || undefined,
        goal, level, weekly_frequency: frequency,
        equipment,
        injuries: injuries.split(',').map(s => s.trim()).filter(Boolean),
      });
      resetTo('profile_loader');
    }
  };

  const back = () => stepIdx > 0 ? setStepIdx(stepIdx - 1) : null;

  const canContinue = (
    (step === 'first_name' && first_name.trim().length > 0) ||
    (step !== 'first_name')
  );

  return (
    <div style={{
      position: 'absolute', inset: 0,
      padding: 'calc(var(--tnf-safe-top) + 18px) 24px calc(var(--tnf-safe-bottom) + 18px)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button onClick={back} disabled={stepIdx === 0} className="tnf-press" style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'var(--tnf-surface-2)', display: 'grid', placeItems: 'center',
          border: 0, color: 'var(--tnf-fg-1)',
          opacity: stepIdx === 0 ? 0.4 : 1,
        }}>
          <IconChevron size={16} style={{ transform: 'rotate(180deg)' }}/>
        </button>
        <div style={{ flex: 1, height: 6, borderRadius: 3, background: 'var(--tnf-surface-2)', overflow: 'hidden' }}>
          <div style={{ width: `${((stepIdx + 1) / total) * 100}%`, height: '100%', background: 'var(--tnf-gradient-perf)', transition: 'width var(--tnf-dur-base)' }}/>
        </div>
        <Eyebrow>{t('profile_builder.step', { n: stepIdx + 1, total })}</Eyebrow>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18, paddingTop: 8 }}>
        {step === 'first_name' && (
          <>
            <Question>{t('profile_builder.first_name_q')}</Question>
            <TextField label={t('profile_builder.first_name_ph')} value={first_name} onChange={setName} placeholder="Ex : Alex" autoFocus/>
          </>
        )}
        {step === 'gender' && (
          <>
            <Question>{t('profile_builder.gender_q')}</Question>
            <Segmented<Gender>
              value={gender} onChange={setGender}
              options={[
                { id: 'M', label: t('profile_builder.gender_m') },
                { id: 'F', label: t('profile_builder.gender_f') },
                { id: 'X', label: t('profile_builder.gender_x') },
              ]}/>
          </>
        )}
        {step === 'birthday' && (
          <>
            <Question>{t('profile_builder.birthday_q')}</Question>
            <TextField label="Naissance" value={birthday} onChange={setBirthday} type="text" placeholder="AAAA-MM-JJ"/>
          </>
        )}
        {step === 'height' && (
          <>
            <Question>{t('profile_builder.height_q')}</Question>
            <BigNumberInput value={height_cm} onChange={setHeight} unit="cm"/>
          </>
        )}
        {step === 'weight' && (
          <>
            <Question>{t('profile_builder.weight_q')}</Question>
            <BigNumberInput value={weight_kg} onChange={setWeight} unit="kg"/>
          </>
        )}
        {step === 'goal' && (
          <>
            <Question>{t('profile_builder.goal_q')}</Question>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {(['force','hypertrophie','perte_de_gras','endurance','sante_generale'] as Goal[]).map(g => (
                <ChoiceRow key={g} on={goal === g} onClick={() => setGoal(g)}>{t(`profile_builder.goal_${g}`)}</ChoiceRow>
              ))}
            </div>
          </>
        )}
        {step === 'level' && (
          <>
            <Question>{t('profile_builder.level_q')}</Question>
            <Segmented<Level>
              value={level} onChange={setLevel}
              options={[
                { id: 'debutant',      label: t('profile_builder.level_debutant') },
                { id: 'intermediaire', label: t('profile_builder.level_intermediaire') },
                { id: 'avance',        label: t('profile_builder.level_avance') },
              ]}/>
          </>
        )}
        {step === 'frequency' && (
          <>
            <Question>{t('profile_builder.frequency_q')}</Question>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[2,3,4,5,6].map(n => (
                <Chip key={n} on={frequency === n} onClick={() => setFrequency(n)}>{n} séances</Chip>
              ))}
            </div>
          </>
        )}
        {step === 'equipment' && (
          <>
            <Question>{t('profile_builder.equipment_q')}</Question>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {(['salle_complete','home_gym','bandes','poids_du_corps'] as Equipment[]).map(e => {
                const on = equipment.includes(e);
                return (
                  <ChoiceRow key={e} on={on} onClick={() => {
                    setEquipment(on ? equipment.filter(x => x !== e) : [...equipment, e]);
                  }} multi>{t(`profile_builder.equipment_${e}`)}</ChoiceRow>
                );
              })}
            </div>
          </>
        )}
        {step === 'injuries' && (
          <>
            <Question>{t('profile_builder.injuries_q')}</Question>
            <TextField label="Blessures" value={injuries} onChange={setInjuries} placeholder={t('profile_builder.injuries_ph')}/>
            <ButtonGhost full size="sm" onClick={() => { setInjuries(''); advance(); }}>Aucune</ButtonGhost>
          </>
        )}
      </div>

      <Button full size="lg" disabled={!canContinue} onClick={advance}>
        {stepIdx === total - 1 ? t('common.continue') : t('common.next')}
      </Button>
    </div>
  );
};

const Question: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 style={{ fontSize: 22, letterSpacing: '-0.020em', lineHeight: 1.18 }}>{children}</h2>
);

const ChoiceRow: React.FC<{ children: React.ReactNode; on: boolean; onClick: () => void; multi?: boolean }>
= ({ children, on, onClick, multi }) => (
  <button onClick={onClick} className="tnf-press" style={{
    display: 'flex', alignItems: 'center', gap: 12,
    padding: '14px 16px', borderRadius: 12,
    background: on ? 'var(--tnf-fg-1)' : 'var(--tnf-surface-2)',
    color: on ? 'var(--tnf-bg)' : 'var(--tnf-fg-1)',
    fontWeight: 600, fontSize: 15, fontFamily: 'var(--tnf-font-sans)',
    border: 0, textAlign: 'left',
  }}>
    <div style={{
      width: 22, height: 22, borderRadius: multi ? 6 : '50%',
      border: on ? '0' : `1.5px solid var(--tnf-fg-5)`,
      background: on ? 'var(--tnf-brand-red)' : 'transparent',
      display: 'grid', placeItems: 'center',
    }}>
      {on && <span style={{ color: 'var(--tnf-fg-on-accent)', fontSize: 13, fontWeight: 800 }}>✓</span>}
    </div>
    <span style={{ flex: 1 }}>{children}</span>
  </button>
);
