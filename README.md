
difference between interface and types:

Basically, the type and interface are much the same for working process, but some ideas are different. We can easily define an object-like data structure, like an object, using an interface, but the type can do it too. It can also easily define tuple or union type values. The interface allows multiple interfaces with the same name and merges them into one. The extends keyword of an interface helps us to create inheritance, but for types it is different — we have to use the & operator to do this.



keyof in TypeScript:

The keyof keyword is used to create a union type of all the keys means property names of an object type. It’s very useful when you want to restrict values to only valid keys of an object.

Example:
const user = {
  name: "Faysal",
  designation: "admin"
} as const;

type UserKeys = keyof typeof user; 
// Result: "name" | "designation"




