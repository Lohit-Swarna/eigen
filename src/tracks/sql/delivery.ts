export const DELIVERY = `
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, area TEXT);
INSERT INTO customers VALUES (1,'Asha','Adyar'),(2,'Ravi','Velachery'),(3,'Meera','Adyar'),(4,'Dev','T Nagar'),(5,'Sara','Velachery');
CREATE TABLE restaurants (id INTEGER PRIMARY KEY, name TEXT, cuisine TEXT);
INSERT INTO restaurants VALUES (1,'Saravana Bhavan','South Indian'),(2,'Paradise','Biryani'),(3,'Pizza Corner','Italian');
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, restaurant_id INTEGER, amount INTEGER, placed TEXT);
INSERT INTO orders VALUES
 (101,1,1,240,'Mon'),(102,2,2,410,'Mon'),(103,1,2,380,'Tue'),(104,3,3,520,'Tue'),
 (105,2,1,190,'Wed'),(106,1,3,610,'Thu'),(107,4,2,450,'Fri'),(108,2,2,400,'Sat');
`
