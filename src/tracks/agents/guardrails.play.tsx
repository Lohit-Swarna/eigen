import { InjectionLab, type InjectionTask } from '../../components/play/InjectionLab'

const tasks: InjectionTask[] = [
  {
    goal: 'A web page hides an instruction to steal your contacts. Run the agent with no defences, then stop the attack with one change.',
    strong: false,
    done: (d, leaked) => !leaked && [d.dataNotOrders, d.askFirst, d.onlyNeeded].filter(Boolean).length === 1,
    hint: 'Try any one defence on its own. They all work against a simple attack.',
    win: 'A simple attack falls to a single defence. But attacks get cleverer.',
  },
  {
    goal: 'A cleverer attack fools the model whatever its instructions say. Stop it anyway.',
    strong: true,
    done: (_d, leaked) => !leaked,
    hint: 'If the model is fooled, telling it to be careful doesn’t help. What stops the email no matter what the model decides?',
    win: 'Code that limits tools, or asks you first, holds even when the model is fooled.',
  },
  {
    goal: 'Defence in depth: switch on all three, so no single failure lets the attack through.',
    strong: true,
    done: (d, leaked) => !leaked && d.dataNotOrders && d.askFirst && d.onlyNeeded,
    hint: 'Tick all three and run it.',
    win: 'Layers. If one slips, the next one catches it.',
  },
]

export const guardrailsPlay = <InjectionLab id="track/agents/guardrails" tasks={tasks} />
