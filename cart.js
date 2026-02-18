const cart = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 },
  { name: "Headphones", price: 200 }
];

function calculateTotal(cartItems) {
  let total = 0;
  for (let i = 0; i < cartItems.length; i++) { // Bug: <= should be <
      total += cartItems[i].price; // Bug: cartItems[i] is undefined on the last iteration
  }
  return total;
}
// Changed loop condition from <= to <
// The previous loop ran one extra time, causing cartItems[i]
// to be undefined and throwing a TypeError.

function applyDiscount(total, discountRate) {
  if (typeof total !== "number" || typeof discountRate !== "number") {
      return 0;
  }

  if (discountRate < 0 || discountRate > 1) {
      return total;
  }

  return total - total * discountRate;
}
// Added validation to applyDiscount to ensure discountRate
// is between 0 and 1 and that inputs are numbers.
// Prevents incorrect calculations and runtime errors.

function generateReceipt(cartItems, total) {
  let receipt = "Items:\n";

  cartItems.forEach(item => {
      receipt += `${item.name}: $${item.price}\n`;
  });

  if (typeof total !== "number") {
      receipt += "Total: $0.00";
  } else {
      receipt += `Total: $${total.toFixed(2)}`;
  }

  return receipt;
}
// Added type check before calling toFixed()
// Prevents crash if total is not a number.

// Debugging entry point
console.log("Starting shopping cart calculation...");
const total = calculateTotal(cart);
const discountedTotal = applyDiscount(total, 0.2); // 20% discount
const receipt = generateReceipt(cart, discountedTotal);

document.getElementById("total").textContent = `Total: $${discountedTotal}`;
document.getElementById("receipt").textContent = receipt;


// I used Chrome DevTools to set breakpoints in calculateTotal.
// By stepping through the loop and inspecting the value of 'i'
// in the Scope panel, I saw that the loop was running one extra
// time, which caused cartItems[i] to be undefined.
// The Console error message and call stack helped identify
// the exact line causing the TypeError