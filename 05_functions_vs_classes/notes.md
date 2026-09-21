# JavaScript: Functions vs. Classes

> **PBL Part 2 • Lab Experiment 05**  
> *A comprehensive architectural and conceptual guide to Object-Oriented and Functional paradigms in JavaScript.*

---

## 1. Executive Overview

JavaScript is fundamentally a **prototype-based, multi-paradigm language**. Unlike languages like Java or C++, JavaScript does not possess native classical inheritance at the engine level. 

Before ECMAScript 2015 (ES6), developers utilized **Functions** (Constructor Functions, Factory Functions, and Prototypes) to instantiate objects and simulate object-oriented hierarchies. ES6 introduced the `class` syntax to provide a cleaner, standardized syntax for object creation and inheritance while preserving JavaScript’s underlying prototypal nature.

```
                    ┌───────────────────────────────┐
                    │    Object Creation in JS      │
                    └───────────────┬───────────────┘
                                    │
         ┌──────────────────────────┼──────────────────────────┐
         │                          │                          │
┌────────▼────────┐        ┌────────▼────────┐        ┌────────▼────────┐
│ Factory Funcs   │        │ Constructor Fns │        │   ES6 Classes   │
│ (Closures)      │        │ (Prototypes)    │        │ (Syntactic OOP) │
└─────────────────┘        └─────────────────┘        └─────────────────┘
```

---

## 2. Functions as Object Creators

### 2.1 Factory Functions
A **Factory Function** is any function that creates and returns a new object without using the `new` keyword.

```javascript
function createStudent(name, rollNo, gpa) {
  // Private variable enclosed in closure
  let _secretNotes = [];

  return {
    name,
    rollNo,
    gpa,
    getDetails() {
      return `${this.name} (${this.rollNo}) - GPA: ${this.gpa}`;
    },
    addSecretNote(note) {
      _secretNotes.push(note);
    },
    getSecretCount() {
      return _secretNotes.length;
    }
  };
}

const s1 = createStudent("Aarav", "CSE101", 3.8);
console.log(s1.getDetails()); // Aarav (CSE101) - GPA: 3.8
```

#### Advantages:
- **No `this` ambiguity**: Avoids confusion regarding dynamic `this` binding.
- **True Encapsulation**: Variables declared with `let`/`const` inside the factory cannot be accessed from the outside (closure privacy).
- **Composition Friendly**: Easily mixes multiple behaviors without deep inheritance hierarchies.

#### Disadvantages:
- **Memory Overhead**: Every instantiated object receives its own copy of all methods unless attached to a shared prototype.

---

### 2.2 Constructor Functions & Prototypes
A **Constructor Function** is designed to be called with the `new` operator. By convention, its name starts with a capital letter.

```javascript
function Student(name, rollNo, gpa) {
  // Instance properties
  this.name = name;
  this.rollNo = rollNo;
  this.gpa = gpa;
}

// Shared prototype method (Memory Efficient)
Student.prototype.getDetails = function() {
  return `${this.name} (${this.rollNo}) - GPA: ${this.gpa}`;
};

Student.prototype.isHonors = function() {
  return this.gpa >= 3.75;
};

const s2 = new Student("Priya", "ECE102", 3.9);
console.log(s2.getDetails()); // Priya (ECE102) - GPA: 3.9
console.log(s2.isHonors());   // true
```

#### What happens when `new Student(...)` is executed?
1. A fresh, empty object `{}` is created in memory.
2. The empty object's internal `[[Prototype]]` (`__proto__`) is linked to `Student.prototype`.
3. The function is invoked with `this` bound to the newly created object.
4. If the constructor does not explicitly return an object, `this` is returned automatically.

---

## 3. ES6 Classes

ES6 Classes provide an elegant syntax for constructor functions and prototype inheritance.

```javascript
class Student {
  // Private class field (ES2022)
  #secretToken;

  // Static property (shared across the class)
  static university = "National Tech Institute";

  constructor(name, rollNo, gpa, secretToken = "AUTH-000") {
    this.name = name;
    this.rollNo = rollNo;
    this.gpa = gpa;
    this.#secretToken = secretToken;
  }

  // Instance method (lives on Student.prototype)
  getDetails() {
    return `${this.name} (${this.rollNo}) - GPA: ${this.gpa}`;
  }

  // Getter
  get gradeLevel() {
    if (this.gpa >= 3.8) return 'Distinction';
    if (this.gpa >= 3.0) return 'First Class';
    return 'Pass';
  }

  // Setter
  set updateGpa(newGpa) {
    if (newGpa >= 0 && newGpa <= 4.0) {
      this.gpa = newGpa;
    } else {
      throw new Error("Invalid GPA range");
    }
  }

  // Static utility method
  static compareGpa(sA, sB) {
    return sB.gpa - sA.gpa;
  }
}
```

## 3. How a Class is Used to Create Multiple Objects with Common Properties and Methods

A **Class** acts as a blueprint/template. When multiple objects (instances) are instantiated from a class:
1. **Common Properties** are defined inside the `constructor()` and allocated uniquely for each instance (e.g., each student has their own unique `name`, `rollNo`, and `gpa`).
2. **Common Methods** are declared inside the class body and placed on `Student.prototype`. This means all instances **share the exact same function reference in memory**, ensuring high performance and reusability.

### Complete Working Example:
```javascript
// Step 1: Define the Class Blueprint
class Student {
  // Common constructor to initialize unique properties for each instance
  constructor(name, rollNo, department, gpa) {
    this.name = name;
    this.rollNo = rollNo;
    this.department = department;
    this.gpa = gpa;
  }

  // Common method shared across all instances via Student.prototype
  getStudentSummary() {
    return `[${this.rollNo}] ${this.name} | Dept: ${this.department} | GPA: ${this.gpa.toFixed(2)}`;
  }

  // Common method to evaluate honor roll eligibility
  isEligibleForScholarship() {
    return this.gpa >= 3.8;
  }
}

// Step 2: Create Multiple Objects Using the 'new' Keyword
const student1 = new Student("Aarav Sharma", "2026-CSE-101", "Computer Science", 3.85);
const student2 = new Student("Priya Nair", "2026-ECE-102", "Electronics", 3.92);
const student3 = new Student("Rohan Gupta", "2026-AIDS-103", "AI & Data Science", 3.45);

// Step 3: Invoke Common Methods on Each Object
console.log(student1.getStudentSummary());
// Output: [2026-CSE-101] Aarav Sharma | Dept: Computer Science | GPA: 3.85
console.log(`Scholarship: ${student1.isEligibleForScholarship()}`); // true

console.log(student2.getStudentSummary());
// Output: [2026-ECE-102] Priya Nair | Dept: Electronics | GPA: 3.92
console.log(`Scholarship: ${student2.isEligibleForScholarship()}`); // true

console.log(student3.getStudentSummary());
// Output: [2026-AIDS-103] Rohan Gupta | Dept: AI & Data Science | GPA: 3.45
console.log(`Scholarship: ${student3.isEligibleForScholarship()}`); // false

// Proof of Shared Method Reference (Memory Efficiency):
console.log(student1.getStudentSummary === student2.getStudentSummary); // true!
```

---

## 4. ES6 Classes Advanced Features

```javascript
class GraduateStudent extends Student {
  constructor(name, rollNo, gpa, thesisTitle) {
    // Must invoke super() before accessing 'this'
    super(name, rollNo, gpa);
    this.thesisTitle = thesisTitle;
  }

  // Method overriding (Polymorphism)
  getDetails() {
    return `${super.getDetails()} | Thesis: "${this.thesisTitle}"`;
  }
}

const grad = new GraduateStudent("Rohan", "AIDS103", 3.95, "Neural Network Optimization");
console.log(grad.getDetails());
// Output: Rohan (AIDS103) - GPA: 3.95 | Thesis: "Neural Network Optimization"
```

---

## 4. Is ES6 Class Just "Syntactic Sugar"?

While `class` uses prototypal inheritance under the hood (`typeof Student === 'function'`), it introduces crucial engine-level distinctions:

| Behavior | Constructor Functions | ES6 Classes |
| :--- | :--- | :--- |
| **Execution without `new`** | Allowed (pollutes `globalThis` / `window` unless guarded) | **Throws `TypeError`**: `Class constructor cannot be invoked without 'new'` |
| **Strict Mode** | Optional | **Always in Strict Mode** automatically |
| **Hoisting** | Fully hoisted | **Temporal Dead Zone (TDZ)**: cannot be accessed prior to declaration |
| **Prototype Method Enumerability** | Methods on `.prototype` are enumerable by default | Methods are **non-enumerable** (`enumerable: false`) |
| **Extending built-in objects** | Fragile / complex | Cleanly subclasses `Array`, `Error`, `Map` etc. |

---

## 5. Side-by-Side Comparison: Bank Account Example

### Approach A: Constructor Function & Prototype
```javascript
function BankAccountFn(accountNumber, initialBalance) {
  this.accountNumber = accountNumber;
  this.balance = initialBalance;
}

BankAccountFn.prototype.deposit = function(amount) {
  if (amount <= 0) throw new Error("Deposit amount must be positive");
  this.balance += amount;
  return this.balance;
};

BankAccountFn.prototype.withdraw = function(amount) {
  if (amount > this.balance) throw new Error("Insufficient funds");
  this.balance -= amount;
  return this.balance;
};
```

### Approach B: ES6 Class
```javascript
class BankAccountClass {
  #balance; // True private variable

  constructor(accountNumber, initialBalance) {
    this.accountNumber = accountNumber;
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("Deposit amount must be positive");
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
    return this.#balance;
  }

  get balance() {
    return this.#balance;
  }
}
```

---

## 6. Comprehensive Decision Matrix

| Dimension | Factory Functions | Constructor Functions | ES6 Classes |
| :--- | :--- | :--- | :--- |
| **Syntax Style** | Functional | Legacy Pseudoclassical | Modern Classical OOP |
| **Invocation** | `createObj()` | `new Obj()` | `new Obj()` |
| **Inheritance Model** | Object composition | Prototype chaining | `extends` & `super` |
| **Method Storage** | Duplicated per instance | Shared on `.prototype` | Shared on `.prototype` |
| **Private Fields** | Native closures (`let`) | WeakMap or closures | Native private fields (`#var`) |
| **Tooling & IDE Support** | Good | Moderate | Excellent (autocomplete, TypeScript) |
| **`this` Binding** | Not needed if using closures | Prone to `this` loss | Prone to `this` loss unless bound |

---

## 7. Practical Guidelines: When to Use Which?

### Use ES6 Classes When:
1. Building structured Domain Models, ORM entities, or complex stateful services.
2. Working in TypeScript or frameworks (NestJS, React Class components, Angular).
3. Requiring clean inheritance hierarchies and native `#` private state.
4. Collaborating with engineers transitioning from OOP languages (Java, C#, Python).

### Use Functions / Factory Functions When:
1. Building UI components in modern frameworks (React Functional Components + Hooks).
2. Following **Functional Programming (FP)** principles (pure functions, immutability).
3. Favoring **Composition over Inheritance** using object spreading (`Object.assign`).
4. Writing lightweight utility pipelines without complex shared state.
