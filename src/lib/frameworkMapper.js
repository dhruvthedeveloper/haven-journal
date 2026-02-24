const FRAMEWORKS = {
  CBT: 'cbt_thought_record',
  GRATITUDE: 'gratitude_journaling',
  EXPRESSIVE: 'expressive_writing',
  VALUES: 'values_clarification',
  SELF_COMPASSION: 'self_compassion_writing',
  BEHAVIORAL_ACTIVATION: 'behavioral_activation',
};

const PRIMARY_MAP = {
  anxious:   { primary: FRAMEWORKS.CBT,                  secondary: FRAMEWORKS.EXPRESSIVE },
  sad:       { primary: FRAMEWORKS.SELF_COMPASSION,       secondary: FRAMEWORKS.GRATITUDE },
  angry:     { primary: FRAMEWORKS.EXPRESSIVE,            secondary: FRAMEWORKS.CBT },
  numb:      { primary: FRAMEWORKS.BEHAVIORAL_ACTIVATION, secondary: FRAMEWORKS.GRATITUDE },
  restless:  { primary: FRAMEWORKS.VALUES,                secondary: FRAMEWORKS.BEHAVIORAL_ACTIVATION },
  content:   { primary: FRAMEWORKS.GRATITUDE,             secondary: FRAMEWORKS.VALUES },
  grateful:  { primary: FRAMEWORKS.GRATITUDE,             secondary: FRAMEWORKS.SELF_COMPASSION },
  energized: { primary: FRAMEWORKS.VALUES,                secondary: FRAMEWORKS.GRATITUDE },
};

export function selectFramework(mood, intensity, context) {
  // Context overrides (highest priority)
  if (context === 'self_worth') {
    return FRAMEWORKS.SELF_COMPASSION;
  }
  if (context === 'cant_name') {
    return FRAMEWORKS.EXPRESSIVE;
  }

  const mapping = PRIMARY_MAP[mood];
  if (!mapping) return FRAMEWORKS.EXPRESSIVE;

  // Intensity-based secondary selection
  if (mood === 'anxious' && intensity >= 4) return mapping.secondary;
  if (mood === 'sad' && intensity <= 2) return mapping.secondary;
  if (mood === 'angry' && context === 'work') return mapping.secondary;

  return mapping.primary;
}
