import mongoose from "mongoose";
import dotenv from "dotenv";
import Question from "./models/Question.js";
import User from "./models/User.js";
import bcrypt from "bcryptjs";
dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

await Question.deleteMany({});
await User.deleteMany({ email: "admin@test.com" });
await User.deleteMany({ email: "student@test.com" });

const questions = [
  // ===== Class VIII Test Series =====
  { questionText: "What is the SI unit of Force?", options: ["Joule", "Newton", "Watt", "Pascal"], correctAnswer: 1, category: "Class VIII" },
  { questionText: "In which part of plant does Photosynthesis take place?", options: ["Root", "Leaf", "Stem", "Flower"], correctAnswer: 1, category: "Class VIII" },
  { questionText: "What is the chemical formula of Water?", options: ["CO2", "H2O", "O2", "NaCl"], correctAnswer: 1, category: "Class VIII" },
  { questionText: "What is 12 x 8?", options: ["96", "86", "106", "92"], correctAnswer: 0, category: "Class VIII" },
  { questionText: "In which medium does Sound travel the fastest?", options: ["Vacuum", "Air", "Water", "Solid"], correctAnswer: 3, category: "Class VIII" },
  { questionText: "Which property do Metals show?", options: ["Brittle", "Malleable", "Soft", "Insulator"], correctAnswer: 1, category: "Class VIII" },
  { questionText: "Which is the nearest planet to Earth?", options: ["Mars", "Jupiter", "Venus", "Mercury"], correctAnswer: 2, category: "Class VIII" },
  { questionText: "What is the square root of 144?", options: ["11", "12", "13", "14"], correctAnswer: 1, category: "Class VIII" },
  { questionText: "Crops grown in rainy season are called?", options: ["Rabi", "Kharif", "Zaid", "Winter"], correctAnswer: 1, category: "Class VIII" },
  { questionText: "In which direction does Friction act?", options: ["Along motion", "Opposite to motion", "Upward", "Downward"], correctAnswer: 1, category: "Class VIII" },

  // ===== Class IX Test Series =====
  { questionText: "What is Newton's First Law called?", options: ["Law of Inertia", "Law of Motion", "Law of Gravity", "Law of Energy"], correctAnswer: 0, category: "Class IX" },
  { questionText: "What is the centre of an Atom called?", options: ["Electron", "Proton", "Nucleus", "Neutron"], correctAnswer: 2, category: "Class IX" },
  { questionText: "What is the SI unit of Velocity?", options: ["m/s", "m/s2", "km/h", "m"], correctAnswer: 0, category: "Class IX" },
  { questionText: "What is (x + 2)(x + 3)?", options: ["x2+5x+6", "x2+6x+5", "x2+5x+5", "x2+6x+6"], correctAnswer: 0, category: "Class IX" },
  { questionText: "What is a Tissue?", options: ["Group of Cells", "Group of Organs", "Group of Systems", "Group of Bones"], correctAnswer: 0, category: "Class IX" },
  { questionText: "At which temperature does Evaporation take place?", options: ["Only at 100C", "At all temperatures", "Only at 0C", "Only at boiling point"], correctAnswer: 1, category: "Class IX" },
  { questionText: "What is the value of Gravitational constant G?", options: ["6.67 x 10^-11", "9.8", "3 x 10^8", "1.6 x 10^-19"], correctAnswer: 0, category: "Class IX" },
  { questionText: "What is the sum of angles of a Triangle?", options: ["90", "180", "270", "360"], correctAnswer: 1, category: "Class IX" },
  { questionText: "What is the speed of Sound in air?", options: ["340 m/s", "1500 m/s", "300 m/s", "500 m/s"], correctAnswer: 0, category: "Class IX" },
  { questionText: "How many states of Matter are there?", options: ["2", "3", "4", "5"], correctAnswer: 3, category: "Class IX" },

  // ===== Class X Test Series =====
  { questionText: "In which organelle does Photosynthesis take place?", options: ["Mitochondria", "Chloroplast", "Nucleus", "Ribosome"], correctAnswer: 1, category: "Class X" },
  { questionText: "What is the chemical formula of Baking Soda?", options: ["Na2CO3", "NaHCO3", "NaCl", "CaCO3"], correctAnswer: 1, category: "Class X" },
  { questionText: "How many chambers are there in Human Heart?", options: ["2", "3", "4", "5"], correctAnswer: 2, category: "Class X" },
  { questionText: "What is the speed of Light?", options: ["3 x 10^6 m/s", "3 x 10^8 m/s", "3 x 10^5 m/s", "3 x 10^10 m/s"], correctAnswer: 1, category: "Class X" },
  { questionText: "What is the pH of H2O?", options: ["5", "6", "7", "8"], correctAnswer: 2, category: "Class X" },
  { questionText: "What is the pH of an Acid?", options: ["Less than 7", "7", "More than 7", "0"], correctAnswer: 0, category: "Class X" },
  { questionText: "What is the atomic number of Oxygen?", options: ["6", "8", "10", "16"], correctAnswer: 1, category: "Class X" },
  { questionText: "Which lens has positive focal length?", options: ["Concave", "Convex", "Plane", "Bifocal"], correctAnswer: 1, category: "Class X" },
  { questionText: "What is the SI unit of Electric Current?", options: ["Volt", "Ohm", "Ampere", "Watt"], correctAnswer: 2, category: "Class X" },
  { questionText: "Which gas is released in Photosynthesis?", options: ["CO2", "Nitrogen", "Oxygen", "Hydrogen"], correctAnswer: 2, category: "Class X" },

  // ===== Class XI Science Test Series =====
  { questionText: "What is the dimensional formula of Force?", options: ["MLT-2", "MLT-1", "ML2T-2", "MLT"], correctAnswer: 0, category: "Class XI Science" },
  { questionText: "What is the value of sin 90?", options: ["0", "1", "1/2", "Infinity"], correctAnswer: 1, category: "Class XI Science" },
  { questionText: "Which organelle is called Powerhouse of Cell?", options: ["Nucleus", "Mitochondria", "Golgi", "Ribosome"], correctAnswer: 1, category: "Class XI Science" },
  { questionText: "How many particles are there in 1 mole?", options: ["6.022 x 10^23", "3.011 x 10^23", "1.6 x 10^-19", "9.11 x 10^-31"], correctAnswer: 0, category: "Class XI Science" },
  { questionText: "Which is a Vector quantity?", options: ["Speed", "Distance", "Velocity", "Mass"], correctAnswer: 2, category: "Class XI Science" },
  { questionText: "pH = -log [H+] - Whose formula is this?", options: ["Sorensen", "Newton", "Boyle", "Ohm"], correctAnswer: 0, category: "Class XI Science" },
  { questionText: "What is (a+b)^2?", options: ["a2+b2", "a2+2ab+b2", "a2-2ab+b2", "a2+b2+ab"], correctAnswer: 1, category: "Class XI Science" },
  { questionText: "What is the chemical equation of Photosynthesis?", options: ["6CO2+6H2O -> C6H12O6+6O2", "CO2+H2O -> Glucose", "O2+CO2 -> Glucose", "C6H12O6 -> CO2+H2O"], correctAnswer: 0, category: "Class XI Science" },
  { questionText: "How many groups are there in Periodic Table?", options: ["7", "18", "10", "8"], correctAnswer: 1, category: "Class XI Science" },
  { questionText: "What is the formula of Kinetic Energy?", options: ["mgh", "1/2 mv^2", "mv", "F x s"], correctAnswer: 1, category: "Class XI Science" },

  // ===== Class XII Science Test Series =====
  { questionText: "What is Ohm's Law?", options: ["V = I/R", "V = IR", "V = I^2 R", "V = R/I"], correctAnswer: 1, category: "Class XII Science" },
  { questionText: "What is the SI unit of Force?", options: ["Joule", "Newton", "Pascal", "Watt"], correctAnswer: 1, category: "Class XII Science" },
  { questionText: "What is Lens Formula?", options: ["1/v - 1/u = 1/f", "1/v + 1/u = 1/f", "v+u = f", "1/f = v-u"], correctAnswer: 0, category: "Class XII Science" },
  { questionText: "What is the SI unit of Power?", options: ["Joule", "Newton", "Watt", "Volt"], correctAnswer: 2, category: "Class XII Science" },
  { questionText: "What is the SI unit of Acceleration?", options: ["m/s", "m/s^2", "m^2/s", "km/h"], correctAnswer: 1, category: "Class XII Science" },
  { questionText: "What is the SI unit of Work?", options: ["Newton", "Watt", "Joule", "Pascal"], correctAnswer: 2, category: "Class XII Science" },
  { questionText: "What is the formula of Refractive Index?", options: ["sin i / sin r", "sin r / sin i", "sin i x sin r", "cos i / cos r"], correctAnswer: 0, category: "Class XII Science" },
  { questionText: "What is the SI unit of Resistance?", options: ["Ampere", "Volt", "Ohm", "Watt"], correctAnswer: 2, category: "Class XII Science" },
  { questionText: "What is the SI unit of Frequency?", options: ["Hertz", "Second", "Metre", "Joule"], correctAnswer: 0, category: "Class XII Science" },
  { questionText: "What is the SI unit of Current?", options: ["Volt", "Ampere", "Ohm", "Watt"], correctAnswer: 1, category: "Class XII Science" },

  // ===== JEE Test Series =====
  { questionText: "What is the value of lim x->0 sin x / x?", options: ["0", "1", "Infinity", "Undefined"], correctAnswer: 1, category: "JEE" },
  { questionText: "At which angle is Projectile range maximum?", options: ["30", "45", "60", "90"], correctAnswer: 1, category: "JEE" },
  { questionText: "What is the derivative of x^n?", options: ["n x^n-1", "n x^n", "x^n", "n x"], correctAnswer: 0, category: "JEE" },
  { questionText: "What is the pH of 0.01 M HCl?", options: ["1", "2", "3", "4"], correctAnswer: 1, category: "JEE" },
  { questionText: "What does Work-Energy Theorem state?", options: ["W = Change in KE", "W = Change in PE", "W = 0", "W = mgh"], correctAnswer: 0, category: "JEE" },
  { questionText: "What is Integration of 1/x dx?", options: ["ln x + C", "x + C", "1/x2 + C", "e^x + C"], correctAnswer: 0, category: "JEE" },
  { questionText: "What is the atomic number of Carbon?", options: ["6", "8", "12", "14"], correctAnswer: 0, category: "JEE" },
  { questionText: "What does Vector A.B = 0 mean?", options: ["Parallel", "Perpendicular", "Equal", "Zero vector"], correctAnswer: 1, category: "JEE" },
  { questionText: "How many moles are there in 18g H2O?", options: ["0.5", "1", "2", "18"], correctAnswer: 1, category: "JEE" },
  { questionText: "What is the Probability of getting Head in a coin toss?", options: ["1", "1/2", "1/4", "0"], correctAnswer: 1, category: "JEE" },

  // ===== NEET Test Series =====
  { questionText: "What is the full form of DNA?", options: ["Deoxyribonucleic Acid", "Diribonucleic Acid", "Deoxyribose Acid", "Dynamic Nucleic Acid"], correctAnswer: 0, category: "NEET" },
  { questionText: "Which is the largest bone in Human body?", options: ["Tibia", "Humerus", "Femur", "Fibula"], correctAnswer: 2, category: "NEET" },
  { questionText: "What is Mitochondria called?", options: ["Brain of cell", "Powerhouse of cell", "Kitchen of cell", "Control room"], correctAnswer: 1, category: "NEET" },
  { questionText: "What is the pH of Blood?", options: ["6.4", "7.0", "7.4", "8.4"], correctAnswer: 2, category: "NEET" },
  { questionText: "How many bones are there in adult Human body?", options: ["106", "206", "306", "226"], correctAnswer: 1, category: "NEET" },
  { questionText: "What is the site of Photosynthesis?", options: ["Mitochondria", "Chloroplast", "Vacuole", "Nucleus"], correctAnswer: 1, category: "NEET" },
  { questionText: "Which is Universal Blood Donor group?", options: ["AB+", "AB-", "O+", "O-"], correctAnswer: 3, category: "NEET" },
  { questionText: "From where is Insulin secreted?", options: ["Liver", "Pancreas", "Kidney", "Thyroid"], correctAnswer: 1, category: "NEET" },
  { questionText: "What is Normal human body temperature?", options: ["96.4 F", "97.4 F", "98.6 F", "99.6 F"], correctAnswer: 2, category: "NEET" },
  { questionText: "What is the lifespan of RBC?", options: ["60 days", "90 days", "120 days", "180 days"], correctAnswer: 2, category: "NEET" },
];
await Question.insertMany(questions);

const hashed = await bcrypt.hash("admin123", 10);
await User.create({ name: "Admin", email: "admin@test.com", password: hashed, role: "admin" });

const hashedStudent = await bcrypt.hash("123456", 10);
await User.create({ name: "Student", email: "student@test.com", password: hashedStudent, role: "student" });

console.log("Seed Done - 70 Infinity Questions + Admin + Student Created");
process.exit();