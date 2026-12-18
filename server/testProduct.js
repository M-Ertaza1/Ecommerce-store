
const Product = require("./models/Product");

// Test 1: Missing Product Name
const test1 = new Product({
  slug: "test-product-1",
  description: "Testing missing name",
  category: "Clothing",
  variants: [
    {
      sku: "TEST-001",
      price: 1000,
      stock: 5,
    },
  ],
});

// Test 2: Negative Price
const test2 = new Product({
  name: "Test Product",
  slug: "test-product-2",
  description: "Testing negative price",
  category: "Clothing",
  variants: [
    {
      sku: "TEST-002",
      price: -100,
      stock: 5,
    },
  ],
});

// Test 3: Negative Stock
const test3 = new Product({
  name: "Test Product",
  slug: "test-product-3",
  description: "Testing negative stock",
  category: "Clothing",
  variants: [
    {
      sku: "TEST-003",
      price: 1000,
      stock: -5,
    },
  ],
});

// Function to test validation
async function testValidation(testName, product) {
  try {
    await product.validate();

    console.log(`${testName}: Unexpected Success!`);
  } catch (error) {
    console.log(`\n${testName}: Validation Failed (Expected)`);

    for (const field in error.errors) {
      console.log(`- ${field}: ${error.errors[field].message}`);
    }
  }
}

// Run all three tests
async function runTests() {
  await testValidation("Test 1 - Missing Name", test1);
  await testValidation("Test 2 - Negative Price", test2);
  await testValidation("Test 3 - Negative Stock", test3);
}

runTests();
