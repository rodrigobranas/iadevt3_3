# Code Standards and Best Practices

## Language and Naming Conventions

### 1. Use English for All Code

All source code, comments, and documentation must be written in English.

**✅ Good:**
```javascript
const userRepository = new UserRepository();
function calculateTotalPrice(items) { ... }
```

**❌ Bad:**
```javascript
const repositorioUsuario = new RepositorioUsuario();
function calcularPrecoTotal(itens) { ... }
```

### 2. Naming Conventions

- **camelCase**: Methods, functions, and variables
- **PascalCase**: Classes and interfaces
- **kebab-case**: Files and directories
- **UPPER_SNAKE_CASE**: Constants

**✅ Good:**
```javascript
// Variables and functions
const userAge = 25;
function getUserById(id) { ... }

// Classes and interfaces
class UserService { ... }
interface PaymentGateway { ... }

// Files and directories
user-service.js
payment-gateway/
order-repository.ts

// Constants
const MAX_RETRY_ATTEMPTS = 3;
const API_BASE_URL = 'https://api.example.com';
```

**❌ Bad:**
```javascript
const user_age = 25;           // Should be camelCase
function GetUserById(id) { ... } // Should be camelCase
class userService { ... }      // Should be PascalCase
const maxRetryAttempts = 3;    // Should be UPPER_SNAKE_CASE for constants
```

### 3. Avoid Abbreviations and Overly Long Names

Keep names descriptive but concise (under 30 characters).

**✅ Good:**
```javascript
const userRepository = new UserRepository();
function calculateTotalAmount(items) { ... }
const currentUserSession = getCurrentSession();
```

**❌ Bad:**
```javascript
const usrRepo = new UsrRepo();  // Too abbreviated
function calcTotalAmt(items) { ... }  // Too abbreviated
const currentlyAuthenticatedUserSessionData = getSession();  // Too long (41 chars)
```

## Function and Method Design

### 4. Use Constants for Magic Numbers

Replace magic numbers with named constants for clarity.

**✅ Good:**
```javascript
const MAX_LOGIN_ATTEMPTS = 3;
const SESSION_TIMEOUT_MINUTES = 30;
const HTTP_STATUS_OK = 200;

function validateLoginAttempts(attempts) {
  return attempts <= MAX_LOGIN_ATTEMPTS;
}
```

**❌ Bad:**
```javascript
function validateLoginAttempts(attempts) {
  return attempts <= 3;  // What does 3 represent?
}

if (response.status === 200) {  // Magic number
  // ...
}
```

### 5. Function Names Should Start with Verbs

Functions should perform clear, well-defined actions reflected in their names.

**✅ Good:**
```javascript
function calculateTotal(items) { ... }
function validateEmail(email) { ... }
function getUserById(id) { ... }
function createOrder(orderData) { ... }
```

**❌ Bad:**
```javascript
function total(items) { ... }        // Missing verb
function email(email) { ... }        // Unclear action
function user(id) { ... }            // What does this do?
function orderData(data) { ... }     // Noun instead of verb
```

### 6. Limit Function Parameters (Max 3)

Use objects for functions requiring more than 3 parameters.

**✅ Good:**
```javascript
function createUser(userData) {
  const { name, email, age, address, phone } = userData;
  // ...
}

// Usage
createUser({
  name: 'John Doe',
  email: 'john@example.com',
  age: 30,
  address: '123 Main St',
  phone: '+1234567890'
});

function calculateDistance(pointA, pointB, unit = 'km') { ... }  // 3 params OK
```

**❌ Bad:**
```javascript
function createUser(name, email, age, address, phone, country, zipCode) {
  // Too many parameters - hard to remember order
}
```

### 7. Avoid Side Effects

Functions should either perform mutations OR queries, never both.

**✅ Good:**
```javascript
// Query function - no side effects
function getUserBalance(userId) {
  return database.users.find(userId).balance;
}

// Command function - clear mutation
function updateUserBalance(userId, newBalance) {
  database.users.update(userId, { balance: newBalance });
}

// Separate query and command
const currentBalance = getUserBalance(userId);
updateUserBalance(userId, currentBalance + amount);
```

**❌ Bad:**
```javascript
// Bad: Query with side effects
function getUserBalance(userId) {
  const user = database.users.find(userId);
  user.lastAccessed = new Date();  // Side effect!
  database.users.update(userId, user);
  return user.balance;
}
```

## Control Flow and Structure

### 8. Avoid Deep Nesting (Max 2 levels)

Use early returns instead of nested if/else statements.

**✅ Good:**
```javascript
function processOrder(order) {
  if (!order) {
    return { error: 'Order is required' };
  }
  
  if (!order.items.length) {
    return { error: 'Order must have items' };
  }
  
  if (order.total <= 0) {
    return { error: 'Order total must be positive' };
  }
  
  return processPayment(order);
}
```

**❌ Bad:**
```javascript
function processOrder(order) {
  if (order) {
    if (order.items.length > 0) {
      if (order.total > 0) {
        return processPayment(order);
      } else {
        return { error: 'Order total must be positive' };
      }
    } else {
      return { error: 'Order must have items' };
    }
  } else {
    return { error: 'Order is required' };
  }
}
```

### 9. No Flag Parameters

Avoid boolean flags that change function behavior. Create separate functions instead.

**✅ Good:**
```javascript
function getActiveUsers() {
  return users.filter(user => user.status === 'active');
}

function getAllUsers() {
  return users;
}

function getInactiveUsers() {
  return users.filter(user => user.status === 'inactive');
}
```

**❌ Bad:**
```javascript
function getUsers(includeInactive = false) {
  if (includeInactive) {
    return users;
  }
  return users.filter(user => user.status === 'active');
}
```

## Code Organization

### 10. Keep Methods Short (Under 50 lines)

**✅ Good:**
```javascript
function validateOrderData(orderData) {
  validateRequiredFields(orderData);
  validateOrderItems(orderData.items);
  validatePaymentInfo(orderData.payment);
  return true;
}

function validateRequiredFields(orderData) {
  if (!orderData.customerId) {
    throw new Error('Customer ID is required');
  }
  // ... other validations
}
```

**❌ Bad:**
```javascript
function validateOrderData(orderData) {
  // 60+ lines of validation logic
  if (!orderData.customerId) {
    throw new Error('Customer ID is required');
  }
  if (!orderData.items || orderData.items.length === 0) {
    throw new Error('Items are required');
  }
  // ... 50+ more lines
}
```

### 11. Keep Classes Focused (Under 300 lines)

**✅ Good:**
```javascript
class UserValidator {
  validateEmail(email) { ... }
  validatePassword(password) { ... }
  validateAge(age) { ... }
}

class UserRepository {
  findById(id) { ... }
  save(user) { ... }
  delete(id) { ... }
}
```

**❌ Bad:**
```javascript
class UserManager {
  // 350+ lines handling validation, database operations,
  // email sending, logging, caching, etc.
}
```

### 12. Apply Dependency Inversion Principle

Always depend on abstractions, not concrete implementations.

**✅ Good:**
```javascript
class OrderService {
  constructor(paymentGateway, emailService, orderRepository) {
    this.paymentGateway = paymentGateway;  // Interface/abstract
    this.emailService = emailService;      // Interface/abstract
    this.orderRepository = orderRepository; // Interface/abstract
  }
  
  async processOrder(orderData) {
    const order = await this.orderRepository.save(orderData);
    await this.paymentGateway.processPayment(order.payment);
    await this.emailService.sendConfirmation(order);
    return order;
  }
}
```

**❌ Bad:**
```javascript
class OrderService {
  async processOrder(orderData) {
    // Tightly coupled to concrete implementations
    const order = await new DatabaseOrderRepository().save(orderData);
    await new StripePaymentGateway().processPayment(order.payment);
    await new SendGridEmailService().sendConfirmation(order);
    return order;
  }
}
```

## Code Quality Guidelines

### 13. Minimize Blank Lines in Functions

**✅ Good:**
```javascript
function calculateTotal(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * TAX_RATE;
  const shipping = calculateShipping(items);
  return subtotal + tax + shipping;
}
```

**❌ Bad:**
```javascript
function calculateTotal(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  
  const tax = subtotal * TAX_RATE;
  
  const shipping = calculateShipping(items);
  
  return subtotal + tax + shipping;
}
```

### 14. Self-Documenting Code Over Comments

Write code that explains itself; use comments sparingly.

**✅ Good:**
```javascript
const isEligibleForDiscount = user.membershipYears >= MINIMUM_YEARS_FOR_DISCOUNT;
const discountAmount = isEligibleForDiscount ? calculateMemberDiscount(total) : 0;

function isWorkingDay(date) {
  const dayOfWeek = date.getDay();
  return dayOfWeek >= 1 && dayOfWeek <= 5;
}
```

**❌ Bad:**
```javascript
// Check if user has been a member for at least 2 years
const isEligible = user.membershipYears >= 2;  // 2 is minimum years
// Calculate discount if eligible
const discount = isEligible ? total * 0.1 : 0;  // 10% discount

function isWorkingDay(date) {
  // Get day of week (0 = Sunday, 6 = Saturday)
  const day = date.getDay();
  // Return true if Monday through Friday
  return day >= 1 && day <= 5;
}
```

### 15. One Variable Declaration Per Line

**✅ Good:**
```javascript
const userName = user.name;
const userEmail = user.email;
const userAge = user.age;
```

**❌ Bad:**
```javascript
const userName = user.name, userEmail = user.email, userAge = user.age;
```

### 16. Declare Variables Close to Usage

**✅ Good:**
```javascript
function processOrder(orderData) {
  if (!isValidOrder(orderData)) {
    return null;
  }
  
  const orderTotal = calculateTotal(orderData.items);
  const taxAmount = orderTotal * TAX_RATE;
  
  if (orderTotal > MINIMUM_FOR_FREE_SHIPPING) {
    const shippingCost = 0;
    return createOrder(orderData, orderTotal, taxAmount, shippingCost);
  }
  
  const shippingCost = calculateShipping(orderData.items);
  return createOrder(orderData, orderTotal, taxAmount, shippingCost);
}
```

**❌ Bad:**
```javascript
function processOrder(orderData) {
  const orderTotal = calculateTotal(orderData.items);
  const taxAmount = orderTotal * TAX_RATE;
  const shippingCost = calculateShipping(orderData.items);
  
  if (!isValidOrder(orderData)) {
    return null;  // Variables declared but not used
  }
  
  // ... lots of code ...
  
  return createOrder(orderData, orderTotal, taxAmount, shippingCost);
}
```

### 17. Prefer Composition Over Inheritance

**✅ Good:**
```javascript
// Composition
class EmailNotificationService {
  constructor(emailProvider, templateEngine) {
    this.emailProvider = emailProvider;
    this.templateEngine = templateEngine;
  }
  
  async sendNotification(recipient, templateData) {
    const content = this.templateEngine.render(templateData);
    return this.emailProvider.send(recipient, content);
  }
}

class SMSNotificationService {
  constructor(smsProvider) {
    this.smsProvider = smsProvider;
  }
  
  async sendNotification(recipient, message) {
    return this.smsProvider.send(recipient, message);
  }
}
```

**❌ Bad:**
```javascript
// Inheritance
class NotificationService {
  send(recipient, message) {
    throw new Error('Must implement send method');
  }
}

class EmailNotificationService extends NotificationService {
  send(recipient, message) {
    // Email-specific implementation
    // But now we're locked into the parent class structure
  }
}
```

## Enforcement

These standards should be enforced through:

1. **Code reviews** - All code must be reviewed before merging
2. **Linting tools** - ESLint, Prettier, etc.
3. **Automated tests** - Unit tests should validate these patterns
4. **CI/CD pipeline** - Automated checks in the build process

## Exceptions

Any exceptions to these rules must be:
1. Documented with clear reasoning
2. Approved in code review
3. Accompanied by TODO comments for future refactoring when possible
