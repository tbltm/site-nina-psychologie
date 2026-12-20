import type { Locale } from './config';

// Textes du formulaire de qualification. uk et ru reprennent l'anglais en attendant la traduction (TODO).
const en = {
  intro: { eyebrow: 'Before our first session', facts: ['About 2 minutes', '10 short questions', 'Confidential'], title: 'A few questions before we talk', text: 'It takes about two minutes. There are no right or wrong answers, and you don’t need to describe your situation: we will talk about it together.', start: 'Start' },
  next: 'Continue',
  back: 'Back',
  keyHint: 'press',
  stepOf: 'of',
  steps: ['Before we start', 'What brings you here', 'How to reach you'],
  age: { q: 'Are you 18 or older?', yes: 'Yes', no: 'No' },
  danger: { q: 'Are you in immediate danger, or thinking about harming yourself?', yes: 'Yes', no: 'No' },
  minor: {
    title: 'I only work with adults',
    text: 'Please talk to a parent or a trusted adult, or contact a psychologist who works with children and teenagers. If you need to talk right now, the children’s helpline 116 111 is free in Ukraine and across Europe.',
  },
  crisis: {
    title: 'Please get help right now',
    text: 'You deserve immediate support, and a booking is not the right way to get it. Call the emergency number of your country, or one of the free lines below. Nothing you entered has been sent.',
    emergency: 'Emergency',
    other: 'Another country? Find a free line on',
  },
  topic: { q: 'What brings you here?' },
  topicLabels: {
    crises: 'Life crises and turning points', emigration: 'Emigration and starting over', midlife: 'Midlife and age-related changes',
    stuck: 'Feeling stuck', confidence: 'Self-confidence and your own path', other: 'Something else',
  },
  other: 'Good to know: I don’t work with couples therapy, addictions, severe psychiatric conditions or deep trauma therapy. If your situation is one of these, I will point you to the right specialist.',
  duration: { q: 'How long has this been on your mind?', recent: 'Less than a month', months: '1 to 6 months', long: 'More than 6 months' },
  help: { q: 'What would help you most?', hint: 'Choose up to 2.', talk: 'Someone to talk to', understand: 'Understanding what is happening', tools: 'Practical tools', decide: 'Making a decision' },
  before: { q: 'Have you worked with a psychologist before?', yes: 'Yes', no: 'No', unsure: 'Not sure' },
  language: { q: 'Which language would you like?', uk: 'Ukrainian', ru: 'Russian', either: 'Either' },
  country: { q: 'Which country do you live in?', placeholder: 'Choose a country' },
  name: { q: 'Your first name' },
  contact: { q: 'Your email or Telegram username', hint: 'For example name@mail.com or @name' },
  consent: 'I agree that Nina receives these answers by email to prepare our first contact. They are deleted after 3 months if we do not start working together.',
  privacy: 'No need to describe your situation here: we will talk about it together.',
  send: 'Send',
  sent: { title: 'Thank you, your answers have been sent', text: 'I will get back to you within 2 working days. If you like, you can already choose a time for a first session.' },
  error: { title: 'Your answers could not be sent', text: 'Something went wrong on our side. Please try again in a few minutes, or write to me on Telegram.', back: 'Back to the form' },
};

export type QformText = typeof en;
export const qform: Record<Locale, QformText> = { uk: en, ru: en, en };
