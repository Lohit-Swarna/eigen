import { sqlTable, type V } from './data'

export const CUSTOMERS_ROWS: V[][] = [
  [1, 'Asha', 'Adyar'],
  [2, 'Ravi', 'Velachery'],
  [3, 'Meera', 'Adyar'],
  [4, 'Dev', 'T Nagar'],
  [5, 'Sara', 'Velachery'],
]
export const RESTAURANTS_ROWS: V[][] = [
  [1, 'Saravana Bhavan', 'South Indian'],
  [2, 'Paradise', 'Biryani'],
  [3, 'Pizza Corner', 'Italian'],
]
export const ORDERS_ROWS: V[][] = [
  [101, 1, 1, 240, 'Mon'],
  [102, 2, 2, 410, 'Mon'],
  [103, 1, 2, 380, 'Tue'],
  [104, 3, 3, 520, 'Tue'],
  [105, 2, 1, 190, 'Wed'],
  [106, 1, 3, 610, 'Thu'],
  [107, 4, 2, 450, 'Fri'],
  [108, 2, 2, 400, 'Sat'],
]
export const DELIVERY =
  sqlTable('customers', ['id INTEGER PRIMARY KEY', 'name TEXT', 'area TEXT'], CUSTOMERS_ROWS) +
  sqlTable('restaurants', ['id INTEGER PRIMARY KEY', 'name TEXT', 'cuisine TEXT'], RESTAURANTS_ROWS) +
  sqlTable('orders', ['id INTEGER PRIMARY KEY', 'customer_id INTEGER', 'restaurant_id INTEGER', 'amount INTEGER', 'placed TEXT'], ORDERS_ROWS)
