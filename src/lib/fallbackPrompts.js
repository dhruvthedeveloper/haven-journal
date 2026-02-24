const fallbackPrompts = {
  cbt_thought_record: [
    {
      prompt_title: "Untangling the Thought",
      main_prompt: "Think of one thought that's been circling in your mind today. Write it down exactly as it sounds in your head. Now, imagine a friend told you they were having this same thought \u2014 what would you say to them?",
      sub_prompts: [
        "What evidence supports this thought? What evidence goes against it?",
        "If this thought is partly true, what's a more balanced way to see the situation?"
      ],
      why_this_works: "This approach comes from Cognitive Behavioral Therapy, developed by Dr. Aaron Beck. It helps you step back from automatic negative thoughts and examine them with curiosity rather than accepting them as facts. Writing thoughts down and questioning them can significantly reduce anxiety and rumination.",
      framework_name: "CBT Thought Record"
    },
    {
      prompt_title: "Testing the Story",
      main_prompt: "What's one worry that kept coming back today? Write it out as a specific prediction \u2014 what exactly are you afraid will happen? Now, rate how likely that outcome actually is from 0-100%.",
      sub_prompts: [
        "Have you faced a similar situation before? What actually happened?",
        "What would you do if the worst case did happen? You might be more resourceful than you think."
      ],
      why_this_works: "Cognitive Behavioral Therapy, created by Dr. Aaron Beck, shows us that our anxious predictions are often much worse than reality. By writing your worry as a testable prediction, you shift from feeling overwhelmed to thinking clearly about what's actually likely.",
      framework_name: "CBT Thought Record"
    },
    {
      prompt_title: "The Thought on Trial",
      main_prompt: "Pick one negative thought you've had about yourself recently. Now, pretend you're a defense attorney \u2014 write down three pieces of evidence that this thought isn't the whole truth.",
      sub_prompts: [
        "What would a more compassionate version of this thought sound like?",
        "How might you see this situation differently in a year from now?"
      ],
      why_this_works: "In CBT (developed by Dr. Aaron Beck), we learn that thoughts aren't facts \u2014 they're interpretations. By putting a thought 'on trial,' you practice the skill of balanced thinking, which research shows can break the cycle of negative self-talk.",
      framework_name: "CBT Thought Record"
    }
  ],

  gratitude_journaling: [
    {
      prompt_title: "One Small Moment",
      main_prompt: "Think back through your day and find one small moment that brought you even a flicker of warmth or ease. Describe it in detail \u2014 where were you, what did you notice, and why did it matter?",
      sub_prompts: [
        "What made this moment stand out from the rest of your day?",
        "Is there someone you could thank for being part of this moment?"
      ],
      why_this_works: "Gratitude journaling is rooted in Positive Psychology research by Dr. Robert Emmons and Dr. Martin Seligman. Focusing on specific positive moments \u2014 not just listing things \u2014 trains your brain to notice what's good, even on hard days. The more detail you include, the more effective it becomes.",
      framework_name: "Gratitude Journaling"
    },
    {
      prompt_title: "The Unexpected Gift",
      main_prompt: "What's something that went better than expected recently? It can be small \u2014 a conversation, a meal, a quiet moment. Write about what surprised you about it.",
      sub_prompts: [
        "What does this tell you about what you value?",
        "How could you create more moments like this?"
      ],
      why_this_works: "Research by Dr. Robert Emmons shows that gratitude journaling works best when you focus on surprises and unexpected positives. This specificity helps rewire your attention patterns, shifting focus from what's missing to what's present.",
      framework_name: "Gratitude Journaling"
    },
    {
      prompt_title: "Through Someone Else's Eyes",
      main_prompt: "Think of someone in your life who cares about you. What's one thing about your day today that they might appreciate or be proud of? Write it from their perspective.",
      sub_prompts: [
        "What strengths might they see in you that you tend to overlook?",
        "What would it feel like to fully accept their positive view of you?"
      ],
      why_this_works: "Positive Psychology research by Dr. Martin Seligman shows that seeing yourself through appreciative eyes builds resilience. This perspective shift helps you internalize the good that others see, which is especially powerful when you're struggling to see it yourself.",
      framework_name: "Gratitude Journaling"
    }
  ],

  expressive_writing: [
    {
      prompt_title: "Let It Flow",
      main_prompt: "Set a timer for 10 minutes and write whatever comes to mind about what you're feeling right now. Don't worry about grammar, structure, or making sense. There are no rules here \u2014 just let the words come.",
      sub_prompts: [
        "If your feelings had a color, shape, or texture, what would they look like?",
        "What do you wish someone understood about what you're going through?"
      ],
      why_this_works: "This technique is based on the Pennebaker Method, developed by Dr. James Pennebaker. Research shows that freely writing about emotional experiences \u2014 without censoring yourself \u2014 can reduce stress, improve mood, and even boost immune function. The key is honesty, not perfection.",
      framework_name: "Expressive Writing"
    },
    {
      prompt_title: "The Unsent Letter",
      main_prompt: "Write a letter you'll never send. It could be to someone who hurt you, someone you miss, or even to yourself. Say everything you've been holding back.",
      sub_prompts: [
        "What would it feel like to put this letter down and walk away from it?",
        "Is there one feeling in this letter that surprised you?"
      ],
      why_this_works: "Dr. James Pennebaker's expressive writing research shows that putting difficult emotions into words helps your brain process them. The 'unsent letter' format gives you permission to be completely honest without worrying about consequences.",
      framework_name: "Expressive Writing"
    },
    {
      prompt_title: "No Filter",
      main_prompt: "Right now, in this moment \u2014 what's the thing you most need to say but haven't been able to? Write it here. This space is completely private and completely yours.",
      sub_prompts: [
        "What's been the hardest part of holding this in?",
        "If you could feel any way you wanted about this situation, how would you choose to feel?"
      ],
      why_this_works: "Expressive writing, developed by Dr. James Pennebaker, works because unexpressed emotions take up mental energy. Writing them out \u2014 even messily \u2014 frees up cognitive resources and helps you make sense of what you're experiencing.",
      framework_name: "Expressive Writing"
    }
  ],

  values_clarification: [
    {
      prompt_title: "What Matters Most",
      main_prompt: "If you could design a perfect ordinary day \u2014 not a vacation, just a regular Tuesday \u2014 what would it include? Write out the details: who's there, what you're doing, and how it feels.",
      sub_prompts: [
        "How does your ideal day compare to yesterday? What's one small thing you could change?",
        "What values does your ideal day reflect \u2014 connection, creativity, freedom, something else?"
      ],
      why_this_works: "This exercise comes from Acceptance and Commitment Therapy (ACT), developed by Dr. Steven Hayes. It helps you reconnect with what truly matters to you, which is especially helpful when you're feeling restless or like you're just going through the motions.",
      framework_name: "Values Clarification (ACT)"
    },
    {
      prompt_title: "The Compass Check",
      main_prompt: "Think about the last week. When did you feel most like yourself \u2014 most alive, most aligned? What were you doing, and what made it feel right?",
      sub_prompts: [
        "What's one thing you could do this week to create more of that feeling?",
        "What's one thing you've been doing out of obligation that doesn't reflect your values?"
      ],
      why_this_works: "ACT (Acceptance and Commitment Therapy), created by Dr. Steven Hayes, teaches that when we align our actions with our values, we feel more purposeful. This check-in helps you notice when you're drifting from what matters and gently course-correct.",
      framework_name: "Values Clarification (ACT)"
    },
    {
      prompt_title: "If Not Now, When?",
      main_prompt: "What's one thing you keep telling yourself you'll do 'someday'? Write about why it matters to you and what the smallest possible first step would be.",
      sub_prompts: [
        "What's been holding you back \u2014 fear, time, energy, or something else?",
        "If your future self could see you taking that first step today, what would they say?"
      ],
      why_this_works: "Values Clarification from ACT (Dr. Steven Hayes) shows that connecting with our deeper 'why' gives us motivation that willpower alone can't. Writing about what matters to you and taking tiny steps toward it is one of the most effective ways to move through feeling stuck.",
      framework_name: "Values Clarification (ACT)"
    }
  ],

  self_compassion_writing: [
    {
      prompt_title: "A Letter to Yourself",
      main_prompt: "Think about what you're struggling with right now. Now, write about it as if you were talking to your best friend who's going through the exact same thing. What would you say to them? Use that same kindness for yourself.",
      sub_prompts: [
        "What would it feel like to receive this message from someone you trust?",
        "What's one kind thing you could do for yourself today, however small?"
      ],
      why_this_works: "Self-compassion writing is based on Dr. Kristin Neff's research, which shows that treating yourself with the same kindness you'd offer a friend actually builds emotional resilience. It's not self-indulgence \u2014 it's a skill that helps you bounce back from hard moments.",
      framework_name: "Self-Compassion Writing"
    },
    {
      prompt_title: "You're Not Alone in This",
      main_prompt: "Write about something you've been criticizing yourself for lately. Then, remind yourself that struggling is a universal human experience \u2014 you are not the only one who has felt this way. Who else might understand?",
      sub_prompts: [
        "What would change if you could let go of the expectation to be perfect here?",
        "What have you learned from this struggle that you couldn't have learned any other way?"
      ],
      why_this_works: "Dr. Kristin Neff's self-compassion framework has three parts: self-kindness, common humanity, and mindfulness. Recognizing that everyone struggles helps you feel less isolated, which research shows is key to emotional healing.",
      framework_name: "Self-Compassion Writing"
    },
    {
      prompt_title: "The Inner Critic's Other Voice",
      main_prompt: "What's the harshest thing your inner critic has said to you recently? Write it down. Now, write a response from a wiser, gentler part of yourself \u2014 the part that knows you're doing your best.",
      sub_prompts: [
        "Where do you think this inner critic learned to talk this way?",
        "What would your life feel like with less of this self-criticism?"
      ],
      why_this_works: "Self-compassion research by Dr. Kristin Neff shows that we can train a kinder inner voice to balance the critic. This isn't about silencing your critical thoughts, but about giving yourself a more complete, more honest picture of who you are.",
      framework_name: "Self-Compassion Writing"
    }
  ],

  behavioral_activation: [
    {
      prompt_title: "One Tiny Step",
      main_prompt: "What's one small thing you could do in the next 30 minutes that might shift your energy even slightly? It doesn't have to be big \u2014 making tea, stepping outside, texting someone. Write about what you'd choose and why.",
      sub_prompts: [
        "What usually gets in the way of doing small things for yourself?",
        "Think of a time when doing something small led to feeling a little bit better. What happened?"
      ],
      why_this_works: "Behavioral Activation therapy shows us that when we feel numb or low, waiting for motivation to strike keeps us stuck. Instead, small actions create small shifts in mood, which build momentum. The secret isn't feeling ready \u2014 it's starting tiny.",
      framework_name: "Behavioral Activation Logging"
    },
    {
      prompt_title: "The Energy Audit",
      main_prompt: "Look at your day so far. What drained your energy, and what gave you even a small boost? List them out. There are no wrong answers \u2014 even 'eating lunch' counts as a boost.",
      sub_prompts: [
        "Is there a pattern you notice in what energizes you versus what depletes you?",
        "What's one draining thing you could do less of tomorrow, and one energizing thing you could do more of?"
      ],
      why_this_works: "Behavioral Activation, a treatment rooted in research on depression, works by helping you see the connection between what you do and how you feel. Tracking activities and their effect on your mood helps you make small, intentional choices that add up.",
      framework_name: "Behavioral Activation Logging"
    },
    {
      prompt_title: "What Used to Light You Up?",
      main_prompt: "Think back to a time when you felt more engaged with life. What activities were part of your routine then that aren't now? Pick one and write about what made it meaningful.",
      sub_prompts: [
        "What's the smallest version of that activity you could try this week?",
        "What gets in the way of doing things you enjoy? How might you gently work around those barriers?"
      ],
      why_this_works: "Behavioral Activation therapy helps us understand that disengagement and avoidance can deepen low moods. Reconnecting with activities that once brought joy \u2014 even in small doses \u2014 can break the cycle of withdrawal and help you feel more like yourself.",
      framework_name: "Behavioral Activation Logging"
    }
  ],
};

const GENERIC_FALLBACK = {
  prompt_title: "A Moment of Reflection",
  main_prompt: "Take a few minutes to write about how you're feeling right now. There are no rules and no wrong answers. Just let the words come as they are.",
  sub_prompts: ["What's one thing you'd like to let go of today?"],
  why_this_works: "Simply putting feelings into words has been shown to reduce their intensity. This is your space to be honest without judgment.",
  framework_name: "Expressive Writing"
};

export function getFallbackPrompt(frameworkKey) {
  const prompts = fallbackPrompts[frameworkKey];
  if (!prompts || prompts.length === 0) {
    return GENERIC_FALLBACK;
  }
  return prompts[Math.floor(Math.random() * prompts.length)];
}
