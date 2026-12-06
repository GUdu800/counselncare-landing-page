export const BOOKING_EVENT_URL =
  'https://tealfeed.com/care_891921/connect/events?eventId=6b0844181e441ae3775aeb9e';

export const WHATSAPP_NUMBER = '919833749190';
export const WHATSAPP_PREFILL =
  'Assalamualaikum, I want to register for the 6-session RNT programme. Please share payment details.';
export const WA_REGISTER_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_PREFILL
)}`;

export const WEEKLY_TOPICS = [
  {
    week: 'Week 1',
    title: 'Mind traps & the control paradox',
    desc: 'Understand why struggling with, suppressing, or trying to out-argue distressing thoughts often keeps repetitive loops alive.'
  },
  {
    week: 'Week 2',
    title: 'Worry',
    desc: 'Notice future-focused "what-if" spirals early and practise grounded, constructive ways of responding to uncertainty.'
  },
  {
    week: 'Week 3',
    title: 'Rumination',
    desc: 'Learn how to step out of repetitive past replay when your mind keeps circling questions that never feel resolved.'
  },
  {
    week: 'Week 4',
    title: 'Regret',
    desc: 'Separate helpful learning from stuck self-blame and endless "if only I had done that differently" mental loops.'
  },
  {
    week: 'Week 5',
    title: 'Shame',
    desc: 'Work with heavy self-judgment and harsh inner narratives using practical, evidence-informed skills and self-compassion.'
  },
  {
    week: 'Week 6',
    title: 'Humiliation & resentment',
    desc: 'Explore healthy boundaries and emotional processing tools for replayed slights and lingering bitterness.'
  }
];
