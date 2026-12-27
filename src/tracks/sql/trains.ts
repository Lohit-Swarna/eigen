import { sqlTable, type V } from './data'

export const TRAINS_ROWS: V[][] = [
  [12007, 'Shatabdi Express', 'Chennai', 'Mysuru', '06:00', 420, 1250],
  [12639, 'Brindavan Express', 'Chennai', 'Bengaluru', '07:50', 370, 420],
  [12027, 'Shatabdi Express', 'Chennai', 'Bengaluru', '17:30', 300, 980],
  [12658, 'Bengaluru Mail', 'Chennai', 'Bengaluru', '22:55', 390, 390],
  [12163, 'Chennai Express', 'Mumbai', 'Chennai', '20:35', 1440, 760],
  [12623, 'Trivandrum Mail', 'Chennai', 'Thiruvananthapuram', '19:45', 960, 610],
  [12951, 'Rajdhani Express', 'Mumbai', 'Delhi', '17:00', 960, 2950],
  [12301, 'Rajdhani Express', 'Kolkata', 'Delhi', '16:50', 1020, 3100],
  [12809, 'Mumbai Mail', 'Kolkata', 'Mumbai', '22:00', 1980, 820],
  [22691, 'Rajdhani Express', 'Bengaluru', 'Delhi', '20:00', 2040, 3900],
  [12245, 'Duronto Express', 'Kolkata', 'Bengaluru', '10:50', 1690, 1650],
  [12610, 'Bengaluru Express', 'Chennai', 'Bengaluru', '13:35', 360, 350],
]
export const TRAINS = sqlTable('trains', ['number INTEGER', 'name TEXT', 'origin TEXT', 'dest TEXT', 'departs TEXT', 'minutes INTEGER', 'fare INTEGER'], TRAINS_ROWS)
