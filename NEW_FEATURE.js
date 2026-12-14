// This is a new feature
// Sample user data and order summary calculator
const taxRate = 0.08;
const users = [
  { id: 1, name: "Arjun", cartTotal: 1200, isMember: true },
  { id: 2, name: "Priya", cartTotal: 850, isMember: false },
  { id: 3, name: "Karthik", cartTotal: 2400, isMember: true }
];

function calculateFinalBill(user) {
  const discount = user.isMember ? user.cartTotal * 0.1 : 0;
  const subtotal = user.cartTotal - discount;
  const total = subtotal + subtotal * taxRate;
  return `${user.name}: ₹${total.toFixed(2)}`;
}

console.log("--- Billing Summary ---");
users.forEach((user) => {
  const receipt = calculateFinalBill(user);
  console.log(receipt);
});
