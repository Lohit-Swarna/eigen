import { AgentLoop, type LoopTask } from '../../components/play/AgentLoop'

const tasks: LoopTask[] = [
  {
    goal: 'Give the agent exactly the tools it needs to answer, and nothing more. Then run it.',
    ask: 'Should I carry an umbrella in Pune today?',
    steps: [{ think: 'I need today’s forecast for Pune.', tool: 'weather', call: 'get_weather("Pune")', saw: '{ "rain_chance": 80, "high": 27 }' }],
    answer: 'Yes. There’s an 80% chance of rain in Pune today.',
    without: { weather: 'I can’t see today’s forecast, so I can only guess. Rather than guess, I’ll say I don’t know.' },
    needs: ['weather'],
    hint: 'Only get_weather. Untick the rest.',
    win: 'One tool, one call, a grounded answer.',
  },
  {
    goal: 'Split a dinner bill and send everyone their share. Pick the tools; notice what happens before the email goes.',
    ask: 'Dinner was ₹2,480 for 4. Email Asha, Ravi and Meera what they owe.',
    steps: [
      { think: 'Divide exactly, don’t guess the maths.', tool: 'calculator', call: 'calculate("2480 / 4")', saw: '620' },
      { think: 'Now send the three emails.', tool: 'email', call: 'send_email(to=["asha","ravi","meera"], body="You owe ₹620 for dinner.")', saw: '3 emails sent' },
    ],
    answer: 'Done. Each of the three owes ₹620, and they’ve been emailed.',
    without: {
      calculator: 'Without a calculator I’d be predicting digits, which can go wrong. I won’t risk a wrong amount.',
      email: 'I worked out ₹620 each, but I have no way to send email. Here it is for you to send.',
    },
    needs: ['calculator', 'email'],
    hint: 'calculate for the sum, send_email to tell them.',
    win: 'Two tools, and it asked before acting in your name.',
  },
  {
    goal: 'Find a free hour tomorrow for a call with a friend, and tell them.',
    ask: 'Find me a free hour tomorrow afternoon and email Kavya the time.',
    steps: [
      { think: 'First, what’s free tomorrow?', tool: 'calendar', call: 'find_free_slot("tomorrow afternoon")', saw: '["15:00–16:00"]' },
      { think: 'Tell Kavya the time.', tool: 'email', call: 'send_email(to="kavya", body="How about 3pm tomorrow?")', saw: 'sent' },
    ],
    answer: 'You’re free 3–4pm tomorrow, and Kavya has the invite.',
    without: { calendar: 'I can’t see your calendar, so I’d be inventing a free slot. I need calendar access.', email: 'You’re free 3–4pm. I can’t send email, so here’s the message to send Kavya.' },
    needs: ['calendar', 'email'],
    hint: 'find_free_slot to read the calendar, send_email to tell Kavya.',
    win: 'It looked before it acted, and asked before it sent.',
  },
]

export const toolsPlay = <AgentLoop id="track/agents/tools" tasks={tasks} />
