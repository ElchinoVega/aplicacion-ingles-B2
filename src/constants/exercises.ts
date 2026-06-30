export type Exercise = {
  type: 'multiple' | 'fill' | 'prompt';
  question: string;
  context?: string;
  options?: string[];
  correct?: number;
  blanks?: string[];
  prompt_hint?: string;
  explanation?: string;
};

export const EXERCISES_BY_MODULE: Record<string, Exercise[]> = {
  vocab: [
    {
      type: 'multiple',
      question: "What does 'accomplish' mean in Spanish?",
      options: ["aprender", "lograr / alcanzar", "intentar", "fallar"],
      correct: 1,
      explanation: "'Accomplish' = lograr o alcanzar una meta. Ej: 'I accomplished my goal.'",
    },
    {
      type: 'fill',
      question: "Complete: 'Although it's difficult, I keep _______ every day.'",
      blanks: ["studying"],
      explanation: "'Although' = aunque. Usamos gerundio (-ing) después de 'keep'.",
    },
    {
      type: 'multiple',
      question: "Choose the correct word: 'I have a doctor's _____ at 4 PM.'",
      options: ["schedule", "appointment", "meeting", "deadline"],
      correct: 1,
      explanation: "'Appointment' = cita médica o reunión agendada.",
    },
    {
      type: 'multiple',
      question: "What does 'deadline' mean?",
      options: ["hora de salida", "fecha límite", "meta final", "hora de inicio"],
      correct: 1,
      explanation: "'Deadline' = fecha límite para entregar algo.",
    },
    {
      type: 'fill',
      question: "Complete: 'She feels very _______ when speaking in public.'",
      blanks: ["confident"],
      explanation: "'Confident' = seguro/a de sí mismo. Antónimo: 'nervous'.",
    },
  ],
  grammar: [
    {
      type: 'multiple',
      question: "Choose the correct form: 'I _____ in Lima since 2010.'",
      options: ["live", "lived", "have lived", "am living"],
      correct: 2,
      explanation: "Usa Present Perfect (have + past participle) con 'since' para duración desde el pasado hasta ahora.",
    },
    {
      type: 'fill',
      question: "Transform to passive: 'The team wrote the report.' → 'The report _____ by the team.'",
      blanks: ["was written"],
      explanation: "Voz pasiva = sujeto + was/were + participio pasado. 'wrote' → 'was written'.",
    },
    {
      type: 'multiple',
      question: "'If I _____ more time, I _____ travel.' (2nd conditional)",
      options: ["have / will", "had / would", "have / would", "had / will"],
      correct: 1,
      explanation: "2nd conditional: If + past simple, would + infinitive. Situaciones hipotéticas.",
    },
    {
      type: 'multiple',
      question: "Which sentence uses modal verbs correctly?",
      options: [
        "You must to study harder.",
        "She can speaks English.",
        "They should practice daily.",
        "He might to come tomorrow.",
      ],
      correct: 2,
      explanation: "Los modales (can, should, must, might) van seguidos del infinitivo sin 'to'.",
    },
    {
      type: 'fill',
      question: "Reported speech: 'She said: I am tired.' → 'She said that she _____ tired.'",
      blanks: ["was"],
      explanation: "En reported speech, el presente simple cambia a pasado simple.",
    },
  ],
  listening: [
    {
      type: 'multiple',
      question:
        "Read this and answer: 'John called to say he would be late because of traffic. He asked if we could reschedule for 3 PM instead of 2 PM.' — What does John want?",
      context: "Contexto: conversación de oficina",
      options: [
        "Cancelar la reunión",
        "Mover la reunión a las 3 PM",
        "Salir de la oficina",
        "Pedir direcciones",
      ],
      correct: 1,
      explanation: "'Reschedule' = reprogramar. Quiere cambiar de 2 PM a 3 PM.",
    },
    {
      type: 'multiple',
      question:
        "Read: 'Despite the rain, the event was a great success. Over 200 people attended.' — What is the main idea?",
      context: "Contexto: reporte de evento",
      options: [
        "El evento fue cancelado",
        "Llovió mucho ese día",
        "El evento fue exitoso a pesar del mal tiempo",
        "Solo 200 personas no asistieron",
      ],
      correct: 2,
      explanation: "'Despite' = a pesar de. El conector indica contraste con algo negativo.",
    },
    {
      type: 'fill',
      question:
        "Read: 'The meeting has been postponed. Please check your email for the new schedule.' — The meeting was _______.",
      blanks: ["postponed"],
      explanation: "'Postponed' = pospuesto/aplazado. Sinónimo: rescheduled.",
    },
  ],
  speaking: [
    {
      type: 'prompt',
      question: "Describe tu trabajo en inglés usando al menos 3 oraciones.",
      prompt_hint:
        "Tip: Use present simple. 'I work as..., I am responsible for..., My team consists of...'",
    },
    {
      type: 'prompt',
      question: "Talk about a recent challenge at work. What happened and how did you solve it?",
      prompt_hint:
        "Tip: Use past simple. 'Last week I had a problem with... I solved it by...'",
    },
    {
      type: 'prompt',
      question: "Describe your daily routine using at least 4 sentences.",
      prompt_hint:
        "Tip: 'I usually wake up at... Then I... After that I... Finally...'",
    },
  ],
};
