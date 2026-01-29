import { randomUUID } from 'crypto';


export function newUser() {
  const id = randomUUID().slice(0, 8);
  return { username: `user_${id}`, password: `Pass_${id}!` };
}

export function payment() {
  return { name: 'Test User', card: '4111111111111111' };
}



export function existingUserData() {
  
    return { username: 'mtest100', password: 'mtest100'};
}

export function itemToRemove() {
  
    return { productName: "Samsung galaxy s6" };
}

export const PRODUCTS = {
  SMOKE: [
    "Samsung galaxy s6",
    "Sony vaio i5",
    "Nokia lumia 1520",
  ],
  MONITORS: [
    "Apple monitor 24",
    "ASUS Full HD",
  ],
};