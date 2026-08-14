export const USERS = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
  },
  performance: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  },
  error: {
    username: 'error_user',
    password: 'secret_sauce',
  },
  visual: {
    username: 'visual_user',
    password: 'secret_sauce',
  },
} as const;

export const CHECKOUT = {
  valid: {
    firstName: 'Alex',
    lastName: 'Morgan',
    postalCode: '10001',
  },
  missingFirstName: {
    firstName: '',
    lastName: 'Morgan',
    postalCode: '10001',
  },
  missingLastName: {
    firstName: 'Alex',
    lastName: '',
    postalCode: '10001',
  },
  missingPostal: {
    firstName: 'Alex',
    lastName: 'Morgan',
    postalCode: '',
  },
} as const;

export const PRODUCTS = {
  backpack: {
    name: 'Sauce Labs Backpack',
    id: 'sauce-labs-backpack',
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    id: 'sauce-labs-bike-light',
  },
  boltTshirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    id: 'sauce-labs-bolt-t-shirt',
  },
  fleeceJacket: {
    name: 'Sauce Labs Fleece Jacket',
    id: 'sauce-labs-fleece-jacket',
  },
  onesie: {
    name: 'Sauce Labs Onesie',
    id: 'sauce-labs-onesie',
  },
  redTshirt: {
    name: 'Test.allTheThings() T-Shirt (Red)',
    id: 'test.allthethings()-t-shirt-(red)',
  },
} as const;

export const SORT_OPTIONS = {
  nameAsc: 'az',
  nameDesc: 'za',
  priceLowHigh: 'lohi',
  priceHighLow: 'hilo',
} as const;

export const ERROR_MESSAGES = {
  lockedUser: 'Epic sadface: Sorry, this user has been locked out.',
  missingUsername: 'Epic sadface: Username is required',
  missingPassword: 'Epic sadface: Password is required',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalRequired: 'Error: Postal Code is required',
} as const;
