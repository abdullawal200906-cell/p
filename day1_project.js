const firstName = "Abdulhafiz";
const lastName = "Lawal";
const birthYear = 2009;
const currentYear = 2026;
const jobTitle = "Frontend Developer";
const hourlyRate = 50;
const hoursWorked = 160;
const isAvailable = true;

const skills = ["HTML", "CSS", "JavaScript", "React"];

const address = {
  street: "14  Street",
  city: "Kaduna",
  country: "Nigeria"
};

const fullName = firstName + " " + lastName;
let age = currentYear - birthYear;
const monthlySalary = hourlyRate * hoursWorked;

console.log("=================================");
console.log("      USER PROFILE CARD          ");
console.log("=================================");
console.log(`Name: ${fullName}`);
console.log(`Age: ${age}`);
console.log(`Job Title: ${jobTitle}`);
console.log(`Status: ${isAvailable ? "Available for hire" : "Not available"}`);
console.log(`Skills: ${skills}`);
console.log(`Address: ${address.city}, ${address.country}`);
console.log(`Monthly Salary: $${monthlySalary}`);
console.log("=================================");
