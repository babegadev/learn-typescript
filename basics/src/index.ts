// let sale: number = 123_456_789;
// In this case, we don't need to explicitly declare that sale is a number type because it is implied
let sale = 123_456_789; // Hovering over sale gives us the type number

// Same thing apples to other native data types
let course = "TypeScript"; // let course: string
let is_published: boolean = true; // let is_publised: boolean

// If no data type is declared, typescript assumes that the type is any
let level; // let level: any
// However, this is against the original purpose of typescript, so avoid the type any as much as possible

// * Arrays
let nums: number[] = [1, 2, 3]; // Explicitly delare that nums is an array of numbers
let nums_implicit = [1, 2, 3]; // Typescript can imply that nums_implicit: number[]
let bad_nums = []; // Typescript assumes the type of the array is any. Not recommended

// Typescript gives us autocompletion features
// nums.forEach(n => n.) // this gives us the autocompletion of number objects

// * Tuples: allows us to create a fix length array with a type set for each element
// [1, 'Alang Babega']
let user: [number, string] = [1, "Alang Babega"]; // Adding a third element would throw an error
// user[0]. // This gives us properties and methods of number
// user[1]. // This gives us properties and methods of strings
user.push(1); // This is a loophole because it will still compile

// * Enums
// Use PascalCae
enum Size {
  Small = 1,
  Medium,
  Large,
}

let mySize = Size.Medium; // 2

// * Functions: parameter and return type annotation
function calculateTax(income: number, taxYear: number = 2022): number {
  // let x; // in tsconfig.json, turn on noUnusedLocals to set an error for unused variables
  if (taxYear < 2025) return income * 1.2;
  return income * 1.3;
}

// calculateTax(10_000, 2023, 3) // This will put an error because typescript is strict on checking input parameters
calculateTax(10_000); // the default taxYear is 2022 (set on the function)

// * Objects
let employee: {
  readonly id: number; // Prevent property from being edited
  name: string;
  phone?: number; // Make a property optional
  retire: (date: Date) => void;
} = {
  id: 1,
  name: "Mosh",
  retire: (date: Date) => {
    console.log(date);
  },
};

employee.name = "Moshi";
employee.retire(new Date());
// employee.id = 2 // Error: id is readonly

// * Type: a better way to define object types
type Employee = {
  readonly id: number; // Prevent property from being edited
  name: string;
  phone?: number; // Make a property optional
  retire: (date: Date) => void;
};

let another_employee: Employee = {
  id: 2,
  name: "Hamed",
  phone: 332023332,
  retire: (date: Date) => {
    console.log(date);
  },
};

// * Type intersections
function kgToLbs(weight: number | string): number {
  // weight. // right now this only gives us the methods and properties which are common to both number AND string
  if (typeof weight == "number") return weight * 2.2;
  // In this case weight. gives us all number properties and methods
  else return parseInt(weight) * 2.2; // weight. gives us all string properties and methods
}

kgToLbs(10);
console.log(kgToLbs("55kgs"));

// * Type intersection
type Draggable = {
  drag: () => void;
};

type Resizeable = {
  resize: () => void;
};

type UIWidget = Resizeable & Draggable; // We can define a new type that is an intersection of both

let textBox: UIWidget = {
  drag: () => {},
  resize: () => {},
};

// * Literals
type Quantities = 50 | 100; // quantity must either be 50 OR 100

type Metric = "cm" | "inch";

let quantity: Quantities = 50;
// let quantity: Quantities = 55 // Error: not 50 or 100

type Customer = {
  birthday?: Date;
};

function getCustomer(id: number): Customer | null | undefined {
  // Simulates an API call
  return id == 0 ? null : { birthday: new Date() };
}

console.log(getCustomer(1)?.birthday?.getFullYear()); // We can add ? to the end of ouur variable to declare that it might me null
// ? = optional property access operator

let arr = [1, 2, 3, 4, 5];

console.log(arr?.[8]);

// Optional element access operator (for arrays)
// array?.[0]
