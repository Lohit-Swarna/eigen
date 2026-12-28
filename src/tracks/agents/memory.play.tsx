import { ContextDesk, type DeskTask } from '../../components/play/ContextDesk'

const items = [
  { id: 'sys', label: 'Instructions: you are the shop’s helper', tokens: 150 },
  { id: 'order', label: 'This customer’s order: headphones, 20 days ago', tokens: 120 },
  { id: 'policy', label: 'Return policy: 30 days, unopened or faulty', tokens: 250 },
  { id: 'recent', label: 'The last three messages', tokens: 300 },
  { id: 'history', label: 'Every chat with this customer, ever', tokens: 2400 },
  { id: 'catalogue', label: 'The whole product catalogue', tokens: 5000 },
]

const tasks: DeskTask[] = [
  {
    goal: 'Help the model answer correctly. Put on its desk what it needs, within 1,000 tokens.',
    question: 'Can I still return the headphones I bought?',
    budget: 1000,
    items,
    needs: ['sys', 'order', 'policy'],
    right: 'Yes. You bought them 20 days ago and returns are open for 30 days, so you have 10 days left.',
    guess: {
      order: 'Probably? It depends when you bought them, and I can’t see your order.',
      policy: 'Most shops give a week or two… (a guess: the policy was never on the desk)',
      sys: 'Sure! (it doesn’t know whose rules to follow)',
    },
    hint: 'Instructions, the order and the return policy. Leave out the long history and the catalogue.',
    win: 'The right facts, nothing extra. That’s context engineering.',
  },
  {
    goal: 'Same question, tighter desk: only 600 tokens. Keep the answer right.',
    question: 'Can I still return the headphones I bought?',
    budget: 600,
    items,
    needs: ['sys', 'order', 'policy'],
    right: 'Yes, you have 10 days left in the 30-day window.',
    guess: { order: 'It depends when you bought them, and I can’t see that.', policy: 'Usually a week or two? (a guess)', sys: 'Sure!' },
    hint: 'The last three messages don’t help with this question. 150 + 120 + 250 = 520 fits.',
    win: 'Less was more. Every token on the desk should earn its place.',
  },
  {
    goal: 'A new question. Which pieces does this one need?',
    question: 'What did I say about the colour last time we spoke?',
    budget: 1000,
    items,
    needs: ['sys', 'recent'],
    right: 'You said you’d prefer the blue ones if they come back in stock.',
    guess: { recent: 'I don’t have our earlier messages in front of me, so I can’t say.', sys: 'Something about colour?' },
    hint: 'This is about the conversation, not the policy: the last three messages.',
    win: 'Different questions need different desks. Picking them is the job.',
  },
]

export const memoryPlay = <ContextDesk id="track/agents/memory" tasks={tasks} />
