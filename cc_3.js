// Code goes here
let customers = [
  { name: 'Vagif Mammadov', email: 'vagif.mammadov@gmail.com', purchases: ['USB-C Cable'] },
  { name: 'Azer Rzayev', email: 'azer.rzayev@gmail.com', purchases: [' Headphones'] },
  { name: 'Razim Mammadli', email: 'razim.mammadli@gmail.com', purchases: ['Standing Desk'] }
];

let newCustomer = { name: 'Leyla Aliyeva', email: 'leyla.aliyeva@gmail.com', purchases: ['Wireless Mouse'] };
customers.push(newCustomer);

let removedFirstCustomer = customers.shift();

customers[0].email = 'azer.rzayev+updated@gmail.com';
customers[1].purchases.push('Mouse Pad');

customers.forEach(obj =>console.log(`Name: ${obj.name} | Email: ${obj.email} | Purchases: ${obj.purchases.join(', ')}`)
);

