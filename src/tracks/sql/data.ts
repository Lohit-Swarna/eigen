/** Small databases for the SQL course. Each is a setup script, plus the rows for drawing it. */
export type V = string | number | null

const lit = (v: V) => (v === null ? 'NULL' : typeof v === 'number' ? String(v) : `'${v.replace(/'/g, "''")}'`)
export const sqlTable = (name: string, cols: string[], rows: V[][]) => `CREATE TABLE ${name} (${cols.join(', ')});\nINSERT INTO ${name} VALUES\n${rows.map((r) => ` (${r.map(lit).join(',')})`).join(',\n')};\n`
/** Values as the picture shows them. */
export const shown = (rows: V[][]) => rows.map((r) => r.map((v) => (v === null ? 'NULL' : String(v))))

export const STUDENTS_ROWS: V[][] = [
  [1, 'Asha', '10A', 'Chennai'],
  [2, 'Ravi', '10B', 'Pune'],
  [3, 'Meera', '10A', 'Pune'],
  [4, 'Dev', '10B', 'Delhi'],
  [5, 'Sara', '10A', 'Chennai'],
  [6, 'Kabir', '10C', 'Delhi'],
  [7, 'Isha', '10C', 'Chennai'],
]
export const STUDENTS = sqlTable('students', ['roll INTEGER', 'name TEXT', 'class TEXT', 'city TEXT'], STUDENTS_ROWS)

export const SCORES_ROWS: V[][] = [
  ['Arjun', 'Chennai', 68, 45],
  ['Kiran', 'Mumbai', 82, 53],
  ['Nikhil', 'Delhi', 45, 38],
  ['Rahul', 'Kolkata', 48, 21],
  ['Arjun', 'Chennai', 60, 44],
  ['Sameer', 'Mumbai', 71, 40],
  ['Kiran', 'Mumbai', 33, 30],
  ['Vivek', 'Delhi', 12, 9],
]
export const SCORES = sqlTable('innings', ['player TEXT', 'team TEXT', 'runs INTEGER', 'balls INTEGER'], SCORES_ROWS)

export const CONTACTS_ROWS: V[][] = [
  ['Amma', '98410 22113', 'Chennai'],
  ['Arun Kumar', '98450 11920', 'Bengaluru'],
  ['Asha Rao', '99620 33018', 'Chennai'],
  ['Dr. Mehta', '98200 41177', 'Mumbai'],
  ['Kavya', '90030 55162', 'Hyderabad'],
  ['Plumber Raju', '98410 70044', 'Chennai'],
  ['Arjun (gym)', '97890 12210', 'Pune'],
]
export const CONTACTS = sqlTable('contacts', ['name TEXT', 'phone TEXT', 'city TEXT'], CONTACTS_ROWS)

export const SIGNUPS_ROWS: V[][] = [
  ['Asha', 'asha@mail.com', '98410 22113', 'Chennai'],
  ['Ravi', null, '98450 11920', 'Pune'],
  ['Meera', 'meera@mail.com', null, null],
  ['Dev', null, null, 'Delhi'],
  ['Sara', 'sara@mail.com', '99620 33018', 'Chennai'],
  ['Kabir', 'kabir@mail.com', null, 'Pune'],
]
export const SIGNUPS = sqlTable('signups', ['name TEXT', 'email TEXT', 'phone TEXT', 'city TEXT'], SIGNUPS_ROWS)

export const PRODUCTS_ROWS: V[][] = [
  ['Notebook', 'stationery', 60, 40],
  ['Gel pen', 'stationery', 15, 200],
  ['Backpack', 'bags', 1299, 8],
  ['Water bottle', 'kitchen', 349, 25],
  ['Lunch box', 'kitchen', 499, 0],
  ['Geometry box', 'stationery', 180, 30],
  ['Laptop sleeve', 'bags', 899, 12],
]
export const PRODUCTS = sqlTable('products', ['item TEXT', 'category TEXT', 'price INTEGER', 'stock INTEGER'], PRODUCTS_ROWS)

export const SALES_ROWS: V[][] = [
  ['Mon', 'dosa', 'south', 2, 60],
  ['Mon', 'tea', 'drinks', 3, 15],
  ['Mon', 'biryani', 'north', 1, 140],
  ['Tue', 'dosa', 'south', 4, 60],
  ['Tue', 'coffee', 'drinks', 2, 25],
  ['Tue', 'idli', 'south', 3, 40],
  ['Wed', 'tea', 'drinks', 5, 15],
  ['Wed', 'biryani', 'north', 2, 140],
]
export const SALES = sqlTable('sales', ['day TEXT', 'item TEXT', 'counter TEXT', 'qty INTEGER', 'price INTEGER'], SALES_ROWS)
