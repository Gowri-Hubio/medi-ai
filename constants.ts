import { Hospital, LearningEntry } from './types';

export const BACKEND_FILES = {
  server: `const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'mediguide'
});

// Get Doctors by City
app.get('/api/doctors/:city', (req, res) => {
  const city = req.params.city;
  db.query('SELECT * FROM doctors WHERE city LIKE ?', ['%' + city + '%'], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Get Hospitals by City
app.get('/api/hospitals/:city', (req, res) => {
  const city = req.params.city;
  db.query('SELECT * FROM hospitals WHERE city LIKE ?', ['%' + city + '%'], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Save History
app.post('/api/history', (req, res) => {
  const { symptoms, condition } = req.body;
  db.query('INSERT INTO history (symptoms, predicted_condition) VALUES (?, ?)', [symptoms, condition], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

app.listen(5000, () => console.log('Server running on port 5000'));`,
  schema: `CREATE DATABASE mediguide;

USE mediguide;

CREATE TABLE hospitals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  address TEXT,
  city VARCHAR(100),
  contact VARCHAR(50),
  type ENUM('Government', 'Private'),
  specialties TEXT, -- Stored as comma separated string
  map_link TEXT,
  timings VARCHAR(100)
);

CREATE TABLE history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  symptoms TEXT,
  predicted_condition VARCHAR(255),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE feedback (
  id INT AUTO_INCREMENT PRIMARY KEY,
  rating INT,
  comment TEXT,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
};

// Expanded Hospital Data - Tamil Nadu
// Note: Coordinates are approximate. Verify before use in production.
export const MOCK_HOSPITALS: Hospital[] = [
  // --- CHENNAI (15) ---
  { id: 101, name: "Rajiv Gandhi Govt General Hospital", address: "Poonamallee High Rd, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 2530 5000", type: "Government", mapLink: "https://maps.google.com/?q=RGGGH+Chennai", specialties: ["General", "Cardiology", "Neurology", "Trauma"] },
  { id: 102, name: "Apollo Hospitals (Greams Rd)", address: "21 Greams Lane, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 2829 0200", type: "Private", mapLink: "https://maps.google.com/?q=Apollo+Greams+Road", specialties: ["Cardiology", "Neurology", "Oncology", "Nephrology"] },
  { id: 103, name: "Stanley Medical College Hospital", address: "Old Jail Rd, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 2528 1347", type: "Government", mapLink: "https://maps.google.com/?q=Stanley+Hospital", specialties: ["Surgery", "Plastic Surgery", "Gastroenterology"] },
  { id: 104, name: "MIOT International", address: "Manapakkam, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 4200 4200", type: "Private", mapLink: "https://maps.google.com/?q=MIOT+Chennai", specialties: ["Orthopedic", "Nephrology", "Cardiology"] },
  { id: 105, name: "Kilpauk Medical College Hospital", address: "Poonamallee High Rd, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 2836 4951", type: "Government", mapLink: "https://maps.google.com/?q=KMC+Chennai", specialties: ["Burns", "General", "Pediatrics"] },
  { id: 106, name: "Sri Ramachandra Medical Centre", address: "Porur, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 4592 8500", type: "Private", mapLink: "https://maps.google.com/?q=SRMC+Chennai", specialties: ["General", "Cardiology", "Pulmonology"] },
  { id: 107, name: "Fortis Malar Hospital", address: "Adyar, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 4289 2222", type: "Private", mapLink: "https://maps.google.com/?q=Fortis+Malar", specialties: ["Cardiology", "Neurology"] },
  { id: 108, name: "Billroth Hospitals", address: "Shenoy Nagar, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 2664 1777", type: "Private", mapLink: "https://maps.google.com/?q=Billroth+Hospital", specialties: ["Gastroenterology", "Cardiology"] },
  { id: 109, name: "Royapettah Govt Hospital", address: "Royapettah, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 2848 3051", type: "Government", mapLink: "https://maps.google.com/?q=Royapettah+Government+Hospital", specialties: ["Oncology", "General", "Trauma"] },
  { id: 110, name: "SIMS Hospital", address: "Vadapalani, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 4921 1455", type: "Private", mapLink: "https://maps.google.com/?q=SIMS+Hospital", specialties: ["Orthopedic", "Cardiology", "Neurology"] },
  { id: 111, name: "Gleneagles Global Health City", address: "Perumbakkam, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 4477 7000", type: "Private", mapLink: "https://maps.google.com/?q=Global+Hospital+Chennai", specialties: ["Liver Transplant", "Cardiology"] },
  { id: 112, name: "Kamakshi Memorial Hospital", address: "Pallikaranai, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 6630 0300", type: "Private", mapLink: "https://maps.google.com/?q=Kamakshi+Hospital", specialties: ["Oncology", "Cardiology"] },
  { id: 113, name: "Kauvery Hospital", address: "Mylapore, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 4000 6000", type: "Private", mapLink: "https://maps.google.com/?q=Kauvery+Hospital", specialties: ["Geriatrics", "General", "Cardiology"] },
  { id: 114, name: "Omandurar Govt Multi Super Speciality", address: "Anna Salai, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 2533 3333", type: "Government", mapLink: "https://maps.google.com/?q=Omandurar+Hospital", specialties: ["Cardiology", "Neurology", "Vascular Surgery"] },
  { id: 115, name: "Egmore Eye Hospital", address: "Egmore, Chennai", city: "Chennai", timings: "24 Hours", contact: "044 2855 5281", type: "Government", mapLink: "https://maps.google.com/?q=Egmore+Eye+Hospital", specialties: ["Ophthalmology"] },

  // --- COIMBATORE (15) ---
  { id: 201, name: "Coimbatore Medical College Hospital", address: "Trichy Road, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 230 1393", type: "Government", mapLink: "https://maps.google.com/?q=CMCH+Coimbatore", specialties: ["General", "Trauma", "Neurology"] },
  { id: 202, name: "Ganga Hospital", address: "Mettupalayam Rd, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 248 5000", type: "Private", mapLink: "https://maps.google.com/?q=Ganga+Hospital", specialties: ["Orthopedic", "Plastic Surgery", "Trauma"] },
  { id: 203, name: "PSG Hospitals", address: "Peelamedu, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 257 0170", type: "Private", mapLink: "https://maps.google.com/?q=PSG+Hospitals", specialties: ["General", "Cardiology", "Neurology"] },
  { id: 204, name: "GKNM Hospital", address: "Pappanaickenpalayam, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 224 5000", type: "Private", mapLink: "https://maps.google.com/?q=GKNM+Hospital", specialties: ["Cardiology", "General", "Gynecology"] },
  { id: 205, name: "KMCH (Kovai Medical Center)", address: "Avinashi Rd, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 432 3800", type: "Private", mapLink: "https://maps.google.com/?q=KMCH+Coimbatore", specialties: ["Multi-specialty", "Oncology"] },
  { id: 206, name: "KG Hospital", address: "Arts College Rd, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 221 2121", type: "Private", mapLink: "https://maps.google.com/?q=KG+Hospital", specialties: ["Cardiology", "General"] },
  { id: 207, name: "Royal Care Super Speciality", address: "Neelambur, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 222 7000", type: "Private", mapLink: "https://maps.google.com/?q=Royal+Care+Coimbatore", specialties: ["Critical Care", "Neurology"] },
  { id: 208, name: "Sri Ramakrishna Hospital", address: "Siddhapudur, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 450 0000", type: "Private", mapLink: "https://maps.google.com/?q=Ramakrishna+Hospital", specialties: ["Oncology", "Neurology"] },
  { id: 209, name: "Gem Hospital", address: "Ramanathapuram, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 232 5100", type: "Private", mapLink: "https://maps.google.com/?q=Gem+Hospital", specialties: ["Gastroenterology", "Laparoscopy"] },
  { id: 210, name: "Aravind Eye Hospital", address: "Avinashi Rd, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 436 0400", type: "Private", mapLink: "https://maps.google.com/?q=Aravind+Eye+Hospital+Coimbatore", specialties: ["Ophthalmology"] },
  { id: 211, name: "Government Hospital, Pollachi", address: "Pollachi, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "04259 224 222", type: "Government", mapLink: "https://maps.google.com/?q=GH+Pollachi", specialties: ["General"] },
  { id: 212, name: "Kovai Medical Center (City Center)", address: "Ramnagar, Coimbatore", city: "Coimbatore", timings: "8AM-8PM", contact: "0422 223 8000", type: "Private", mapLink: "https://maps.google.com/?q=KMCH+City+Center", specialties: ["General", "Outpatient"] },
  { id: 213, name: "Rao Hospital", address: "R.S. Puram, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 255 1888", type: "Private", mapLink: "https://maps.google.com/?q=Rao+Hospital", specialties: ["Gynecology", "Fertility"] },
  { id: 214, name: "Women's Center", address: "Mettupalayam Rd, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 420 1000", type: "Private", mapLink: "https://maps.google.com/?q=Womens+Center+Coimbatore", specialties: ["Maternity", "Gynecology"] },
  { id: 215, name: "ESI Hospital", address: "Singanallur, Coimbatore", city: "Coimbatore", timings: "24 Hours", contact: "0422 257 4381", type: "Government", mapLink: "https://maps.google.com/?q=ESI+Hospital+Coimbatore", specialties: ["General", "Insurance"] },

  // --- MADURAI (15) ---
  { id: 301, name: "Govt Rajaji Hospital", address: "Panagal Rd, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 253 2535", type: "Government", mapLink: "https://maps.google.com/?q=Govt+Rajaji+Hospital", specialties: ["General", "Trauma", "Cardiology"] },
  { id: 302, name: "Meenakshi Mission Hospital", address: "Melur Road, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 426 3000", type: "Private", mapLink: "https://maps.google.com/?q=Meenakshi+Mission", specialties: ["Oncology", "Cardiology", "Urology"] },
  { id: 303, name: "Apollo Speciality Hospitals", address: "KK Nagar, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 258 0892", type: "Private", mapLink: "https://maps.google.com/?q=Apollo+Madurai", specialties: ["Cardiology", "Neurology"] },
  { id: 304, name: "Vadamalayan Hospitals", address: "Chokkikulam, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 254 5400", type: "Private", mapLink: "https://maps.google.com/?q=Vadamalayan+Hospital", specialties: ["General", "Cardiology"] },
  { id: 305, name: "Velammal Medical College Hospital", address: "Ring Road, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 711 3333", type: "Private", mapLink: "https://maps.google.com/?q=Velammal+Hospital", specialties: ["Multi-specialty"] },
  { id: 306, name: "Preethi Hospitals", address: "Uthangudi, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 452 2222", type: "Private", mapLink: "https://maps.google.com/?q=Preethi+Hospitals", specialties: ["Orthopedic", "Trauma"] },
  { id: 307, name: "Guru Hospital", address: "K.K. Nagar, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 258 3745", type: "Private", mapLink: "https://maps.google.com/?q=Guru+Hospital+Madurai", specialties: ["Gastroenterology", "Oncology"] },
  { id: 308, name: "Rio Children's Hospital", address: "Anna Nagar, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 253 5353", type: "Private", mapLink: "https://maps.google.com/?q=Rio+Childrens+Hospital", specialties: ["Pediatrics"] },
  { id: 309, name: "Devadoss Hospital", address: "Surveyor Colony, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 452 1000", type: "Private", mapLink: "https://maps.google.com/?q=Devadoss+Hospital", specialties: ["Orthopedic", "Plastic Surgery"] },
  { id: 310, name: "Aravind Eye Hospital", address: "Anna Nagar, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 435 6100", type: "Private", mapLink: "https://maps.google.com/?q=Aravind+Eye+Madurai", specialties: ["Ophthalmology"] },
  { id: 311, name: "Hanna Joseph Hospital", address: "Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 253 2222", type: "Private", mapLink: "https://maps.google.com/?q=Hanna+Joseph+Hospital", specialties: ["Neurology"] },
  { id: 312, name: "Saravana Hospital", address: "Narimedu, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 253 1729", type: "Private", mapLink: "https://maps.google.com/?q=Saravana+Hospital", specialties: ["General"] },
  { id: 313, name: "Bose Hospital", address: "Simmakkal, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 262 1333", type: "Private", mapLink: "https://maps.google.com/?q=Bose+Hospital", specialties: ["Trauma", "General"] },
  { id: 314, name: "Grace Kennett Foundation", address: "Ellis Nagar, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 230 0000", type: "Private", mapLink: "https://maps.google.com/?q=Grace+Kennett", specialties: ["Maternity", "General"] },
  { id: 315, name: "ESI Hospital", address: "Thathaneri, Madurai", city: "Madurai", timings: "24 Hours", contact: "0452 266 0172", type: "Government", mapLink: "https://maps.google.com/?q=ESI+Madurai", specialties: ["General"] },

  // --- TRICHY (15) ---
  { id: 401, name: "Mahatma Gandhi Memorial Govt Hospital", address: "Puthur, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 277 1465", type: "Government", mapLink: "https://maps.google.com/?q=MGM+Govt+Hospital+Trichy", specialties: ["General", "Trauma"] },
  { id: 402, name: "Kauvery Hospital", address: "Tennur, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 407 7777", type: "Private", mapLink: "https://maps.google.com/?q=Kauvery+Hospital+Trichy", specialties: ["Cardiology", "Neurology", "General"] },
  { id: 403, name: "Apollo Speciality Hospitals", address: "Thiruvanaikoil, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 223 2222", type: "Private", mapLink: "https://maps.google.com/?q=Apollo+Trichy", specialties: ["Multi-specialty"] },
  { id: 404, name: "Frontier Lifeline Hospital", address: "Thillai Nagar, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 404 1000", type: "Private", mapLink: "https://maps.google.com/?q=Frontier+Lifeline+Trichy", specialties: ["Cardiology"] },
  { id: 405, name: "Maruti Hospital", address: "Tennur, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 279 2626", type: "Private", mapLink: "https://maps.google.com/?q=Maruti+Hospital+Trichy", specialties: ["Orthopedic", "Trauma"] },
  { id: 406, name: "G.V.N. Hospital", address: "Mambazhasalai, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 223 3333", type: "Private", mapLink: "https://maps.google.com/?q=GVN+Hospital", specialties: ["General", "Surgery"] },
  { id: 407, name: "Atlas Hospital", address: "Thillai Nagar, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 276 5678", type: "Private", mapLink: "https://maps.google.com/?q=Atlas+Hospital", specialties: ["ENT", "General"] },
  { id: 408, name: "Rana Hospital", address: "Thillai Nagar, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 276 0000", type: "Private", mapLink: "https://maps.google.com/?q=Rana+Hospital", specialties: ["Maternity", "Gynecology"] },
  { id: 409, name: "Deepan Nursing Home", address: "Woraiyur, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 276 2222", type: "Private", mapLink: "https://maps.google.com/?q=Deepan+Nursing+Home", specialties: ["Pediatrics"] },
  { id: 410, name: "Vasan Eye Care", address: "Thillai Nagar, Trichy", city: "Trichy", timings: "9AM-9PM", contact: "0431 400 0000", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Care+Trichy", specialties: ["Ophthalmology"] },
  { id: 411, name: "Joseph Eye Hospital", address: "Melapudur, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 246 0622", type: "Private", mapLink: "https://maps.google.com/?q=Joseph+Eye+Hospital", specialties: ["Ophthalmology"] },
  { id: 412, name: "CSI Mission Hospital", address: "Woraiyur, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 276 1302", type: "Private", mapLink: "https://maps.google.com/?q=CSI+Mission+Hospital", specialties: ["General"] },
  { id: 413, name: "Hindu Mission Hospital", address: "Anna Nagar, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 277 0396", type: "Private", mapLink: "https://maps.google.com/?q=Hindu+Mission+Hospital+Trichy", specialties: ["General"] },
  { id: 414, name: "Kavery Medical Centre", address: "Cantonment, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 241 4545", type: "Private", mapLink: "https://maps.google.com/?q=Kavery+Medical+Centre", specialties: ["General"] },
  { id: 415, name: "Ortho One", address: "Thillai Nagar, Trichy", city: "Trichy", timings: "24 Hours", contact: "0431 276 9999", type: "Private", mapLink: "https://maps.google.com/?q=Ortho+One+Trichy", specialties: ["Orthopedic"] },

  // --- SALEM (15) ---
  { id: 501, name: "Govt Mohan Kumaramangalam Medical College Hospital", address: "Salem", city: "Salem", timings: "24 Hours", contact: "0427 221 0200", type: "Government", mapLink: "https://maps.google.com/?q=Salem+Govt+Hospital", specialties: ["General", "Trauma"] },
  { id: 502, name: "Manipal Hospitals", address: "Dalmia Board, Salem", city: "Salem", timings: "24 Hours", contact: "0427 234 6600", type: "Private", mapLink: "https://maps.google.com/?q=Manipal+Salem", specialties: ["Cardiology", "Neurology", "Nephrology"] },
  { id: 503, name: "Sri Gokulam Hospital", address: "Meyyanur, Salem", city: "Salem", timings: "24 Hours", contact: "0427 244 8171", type: "Private", mapLink: "https://maps.google.com/?q=Sri+Gokulam+Hospital", specialties: ["Cardiology", "General"] },
  { id: 504, name: "Kauvery Hospital", address: "Mamasalai, Salem", city: "Salem", timings: "24 Hours", contact: "0427 244 4444", type: "Private", mapLink: "https://maps.google.com/?q=Kauvery+Salem", specialties: ["General", "Pediatrics"] },
  { id: 505, name: "Shanmuga Hospital", address: "Hasthampatti, Salem", city: "Salem", timings: "24 Hours", contact: "0427 231 2312", type: "Private", mapLink: "https://maps.google.com/?q=Shanmuga+Hospital", specialties: ["Oncology", "General"] },
  { id: 506, name: "Vinayaka Mission Hospital", address: "Seeragapadi, Salem", city: "Salem", timings: "24 Hours", contact: "0427 247 7333", type: "Private", mapLink: "https://maps.google.com/?q=Vinayaka+Mission", specialties: ["General", "Dental"] },
  { id: 507, name: "SKS Hospital", address: "Alagapuram, Salem", city: "Salem", timings: "24 Hours", contact: "0427 244 4244", type: "Private", mapLink: "https://maps.google.com/?q=SKS+Hospital", specialties: ["General", "Surgery"] },
  { id: 508, name: "Dharan Hospital", address: "Seelanaickenpatti, Salem", city: "Salem", timings: "24 Hours", contact: "0427 270 9999", type: "Private", mapLink: "https://maps.google.com/?q=Dharan+Hospital", specialties: ["Orthopedic", "Gastroenterology"] },
  { id: 509, name: "London Orthopedic Hospital", address: "Salem", city: "Salem", timings: "24 Hours", contact: "0427 233 4455", type: "Private", mapLink: "https://maps.google.com/?q=London+Orthopedic", specialties: ["Orthopedic"] },
  { id: 510, name: "Kuruji Hospital", address: "Salem", city: "Salem", timings: "24 Hours", contact: "0427 244 9555", type: "Private", mapLink: "https://maps.google.com/?q=Kuruji+Hospital", specialties: ["Neurology"] },
  { id: 511, name: "SPMM Hospital", address: "Ammapet, Salem", city: "Salem", timings: "24 Hours", contact: "0427 224 2424", type: "Private", mapLink: "https://maps.google.com/?q=SPMM+Hospital", specialties: ["General"] },
  { id: 512, name: "Nalam Hospital", address: "Salem", city: "Salem", timings: "24 Hours", contact: "0427 222 3333", type: "Private", mapLink: "https://maps.google.com/?q=Nalam+Hospital", specialties: ["General"] },
  { id: 513, name: "Annai Hospital", address: "Salem", city: "Salem", timings: "24 Hours", contact: "0427 233 2211", type: "Private", mapLink: "https://maps.google.com/?q=Annai+Hospital", specialties: ["Maternity"] },
  { id: 514, name: "Vasan Eye Care", address: "Salem", city: "Salem", timings: "9AM-9PM", contact: "0427 404 0400", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Salem", specialties: ["Ophthalmology"] },
  { id: 515, name: "Lotus Eye Hospital", address: "Salem", city: "Salem", timings: "24 Hours", contact: "0427 245 4545", type: "Private", mapLink: "https://maps.google.com/?q=Lotus+Eye+Salem", specialties: ["Ophthalmology"] },

  // --- TIRUNELVELI (15) ---
  { id: 601, name: "Tirunelveli Medical College Hospital", address: "High Ground, Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 257 2733", type: "Government", mapLink: "https://maps.google.com/?q=TVMCH+Tirunelveli", specialties: ["General", "Trauma"] },
  { id: 602, name: "Galaxy Hospital", address: "Vannarpettai, Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 250 0000", type: "Private", mapLink: "https://maps.google.com/?q=Galaxy+Hospital+Tirunelveli", specialties: ["General", "Emergency", "Cardiology"] },
  { id: 603, name: "Shifa Hospital", address: "Kailasapuram, Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 232 2011", type: "Private", mapLink: "https://maps.google.com/?q=Shifa+Hospital", specialties: ["General", "Maternity"] },
  { id: 604, name: "Annai Velankanni Hospital", address: "Palayamkottai, Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 257 4444", type: "Private", mapLink: "https://maps.google.com/?q=Annai+Velankanni+Hospital", specialties: ["General", "Ortho"] },
  { id: 605, name: "Vasan Eye Care", address: "Vannarpettai, Tirunelveli", city: "Tirunelveli", timings: "9AM-8PM", contact: "0462 434 0000", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Tirunelveli", specialties: ["Ophthalmology"] },
  { id: 606, name: "Agarwal Eye Hospital", address: "Tirunelveli", city: "Tirunelveli", timings: "9AM-8PM", contact: "0462 250 1500", type: "Private", mapLink: "https://maps.google.com/?q=Agarwal+Eye+Tirunelveli", specialties: ["Ophthalmology"] },
  { id: 607, name: "Bell Hospital", address: "Palayamkottai, Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 257 6000", type: "Private", mapLink: "https://maps.google.com/?q=Bell+Hospital", specialties: ["General"] },
  { id: 608, name: "Karthik Hospital", address: "Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 233 3333", type: "Private", mapLink: "https://maps.google.com/?q=Karthik+Hospital", specialties: ["Pediatrics"] },
  { id: 609, name: "Peace Health Centre", address: "Palayamkottai, Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 257 3222", type: "Private", mapLink: "https://maps.google.com/?q=Peace+Health+Centre", specialties: ["Psychiatry"] },
  { id: 610, name: "Rose Mary Hospital", address: "Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 257 7777", type: "Private", mapLink: "https://maps.google.com/?q=Rose+Mary+Hospital", specialties: ["General"] },
  { id: 611, name: "Sudar Hospital", address: "Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 250 2500", type: "Private", mapLink: "https://maps.google.com/?q=Sudar+Hospital", specialties: ["General"] },
  { id: 612, name: "Muthamil Hospital", address: "Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 233 1234", type: "Private", mapLink: "https://maps.google.com/?q=Muthamil+Hospital", specialties: ["Maternity"] },
  { id: 613, name: "Nellai Eye Hospital", address: "Tirunelveli", city: "Tirunelveli", timings: "9AM-7PM", contact: "0462 232 3456", type: "Private", mapLink: "https://maps.google.com/?q=Nellai+Eye+Hospital", specialties: ["Ophthalmology"] },
  { id: 614, name: "Sri Ramakrishna Hospital", address: "Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 255 5555", type: "Private", mapLink: "https://maps.google.com/?q=Sri+Ramakrishna+Tirunelveli", specialties: ["General"] },
  { id: 615, name: "CSI Bell Pins Hospital", address: "Palayamkottai, Tirunelveli", city: "Tirunelveli", timings: "24 Hours", contact: "0462 257 2000", type: "Private", mapLink: "https://maps.google.com/?q=CSI+Bell+Pins+Hospital", specialties: ["General"] },

  // --- ERODE (15) ---
  { id: 701, name: "Govt Headquarters Hospital", address: "Erode", city: "Erode", timings: "24 Hours", contact: "0424 225 2352", type: "Government", mapLink: "https://maps.google.com/?q=GH+Erode", specialties: ["General", "Trauma"] },
  { id: 702, name: "Lotus Hospital", address: "Poondurai Rd, Erode", city: "Erode", timings: "24 Hours", contact: "0424 228 2222", type: "Private", mapLink: "https://maps.google.com/?q=Lotus+Hospital+Erode", specialties: ["Cardiology", "Neurology", "General"] },
  { id: 703, name: "Sudha Hospitals", address: "Perundurai Rd, Erode", city: "Erode", timings: "24 Hours", contact: "0424 225 6444", type: "Private", mapLink: "https://maps.google.com/?q=Sudha+Hospital", specialties: ["Fertility", "Gynecology", "Pediatrics"] },
  { id: 704, name: "KMCH Erode", address: "Perundurai Rd, Erode", city: "Erode", timings: "24 Hours", contact: "0424 225 5555", type: "Private", mapLink: "https://maps.google.com/?q=KMCH+Erode", specialties: ["General", "Trauma"] },
  { id: 705, name: "Maruthi Medical Center", address: "Erode", city: "Erode", timings: "24 Hours", contact: "0424 226 2266", type: "Private", mapLink: "https://maps.google.com/?q=Maruthi+Erode", specialties: ["General", "Ortho"] },
  { id: 706, name: "Care 24 Hospital", address: "Erode", city: "Erode", timings: "24 Hours", contact: "0424 222 2424", type: "Private", mapLink: "https://maps.google.com/?q=Care+24+Erode", specialties: ["Emergency", "General"] },
  { id: 707, name: "Erode Trust Hospital", address: "Erode", city: "Erode", timings: "24 Hours", contact: "0424 225 1000", type: "Private", mapLink: "https://maps.google.com/?q=Erode+Trust+Hospital", specialties: ["General"] },
  { id: 708, name: "Kalyani Kidney Care", address: "Erode", city: "Erode", timings: "24 Hours", contact: "0424 225 8888", type: "Private", mapLink: "https://maps.google.com/?q=Kalyani+Kidney+Care", specialties: ["Nephrology", "Urology"] },
  { id: 709, name: "Muthu Hospital", address: "Erode", city: "Erode", timings: "24 Hours", contact: "0424 222 3333", type: "Private", mapLink: "https://maps.google.com/?q=Muthu+Hospital", specialties: ["Orthopedic"] },
  { id: 710, name: "Senthil Multi Speciality", address: "Erode", city: "Erode", timings: "24 Hours", contact: "0424 227 2727", type: "Private", mapLink: "https://maps.google.com/?q=Senthil+Hospital", specialties: ["Neurology"] },
  { id: 711, name: "Dr. P.M. Hospital", address: "Erode", city: "Erode", timings: "24 Hours", contact: "0424 226 6666", type: "Private", mapLink: "https://maps.google.com/?q=PM+Hospital", specialties: ["General"] },
  { id: 712, name: "Vasan Eye Care", address: "Erode", city: "Erode", timings: "9AM-8PM", contact: "0424 424 0000", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Erode", specialties: ["Ophthalmology"] },
  { id: 713, name: "Agarwal Eye Hospital", address: "Erode", city: "Erode", timings: "9AM-8PM", contact: "0424 222 1500", type: "Private", mapLink: "https://maps.google.com/?q=Agarwal+Eye+Erode", specialties: ["Ophthalmology"] },
  { id: 714, name: "Sri Ramakrishna Hospital", address: "Erode", city: "Erode", timings: "24 Hours", contact: "0424 225 5000", type: "Private", mapLink: "https://maps.google.com/?q=Sri+Ramakrishna+Erode", specialties: ["General"] },
  { id: 715, name: "Thangam Hospital", address: "Erode", city: "Erode", timings: "24 Hours", contact: "0424 224 4444", type: "Private", mapLink: "https://maps.google.com/?q=Thangam+Hospital", specialties: ["General"] },

  // --- VELLORE (15) ---
  { id: 801, name: "CMC Vellore (Christian Medical College)", address: "Ida Scudder Rd, Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 228 1000", type: "Private", mapLink: "https://maps.google.com/?q=CMC+Vellore", specialties: ["Multi-specialty", "Research", "Cardiology"] },
  { id: 802, name: "Govt Pentland Hospital", address: "Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 222 2222", type: "Government", mapLink: "https://maps.google.com/?q=Pentland+Hospital", specialties: ["General", "Trauma"] },
  { id: 803, name: "Naruvi Hospitals", address: "Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 666 1111", type: "Private", mapLink: "https://maps.google.com/?q=Naruvi+Hospitals", specialties: ["General", "Cardiology"] },
  { id: 804, name: "Apollo KH Hospital", address: "Melvisharam, Vellore", city: "Vellore", timings: "24 Hours", contact: "04172 269 581", type: "Private", mapLink: "https://maps.google.com/?q=Apollo+KH+Vellore", specialties: ["General", "Cardiology"] },
  { id: 805, name: "Sri Narayani Hospital", address: "Sripuram, Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 220 6300", type: "Private", mapLink: "https://maps.google.com/?q=Sri+Narayani+Hospital", specialties: ["General", "Research"] },
  { id: 806, name: "Kumaran Hospital", address: "Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 222 3333", type: "Private", mapLink: "https://maps.google.com/?q=Kumaran+Hospital", specialties: ["General"] },
  { id: 807, name: "Arun Hospital", address: "Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 223 4444", type: "Private", mapLink: "https://maps.google.com/?q=Arun+Hospital", specialties: ["Pediatrics"] },
  { id: 808, name: "Ragavendra Hospital", address: "Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 224 5555", type: "Private", mapLink: "https://maps.google.com/?q=Ragavendra+Hospital", specialties: ["General"] },
  { id: 809, name: "Geetha Hospital", address: "Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 225 6666", type: "Private", mapLink: "https://maps.google.com/?q=Geetha+Hospital", specialties: ["Maternity"] },
  { id: 810, name: "Vasan Eye Care", address: "Vellore", city: "Vellore", timings: "9AM-8PM", contact: "0416 416 0000", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Vellore", specialties: ["Ophthalmology"] },
  { id: 811, name: "Agarwal Eye Hospital", address: "Vellore", city: "Vellore", timings: "9AM-8PM", contact: "0416 222 1500", type: "Private", mapLink: "https://maps.google.com/?q=Agarwal+Eye+Vellore", specialties: ["Ophthalmology"] },
  { id: 812, name: "Schell Eye Hospital (CMC)", address: "Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 228 1000", type: "Private", mapLink: "https://maps.google.com/?q=Schell+Eye+Hospital", specialties: ["Ophthalmology"] },
  { id: 813, name: "Mental Health Centre (CMC)", address: "Bagayam, Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 228 4200", type: "Private", mapLink: "https://maps.google.com/?q=CMC+Mental+Health", specialties: ["Psychiatry"] },
  { id: 814, name: "Rehabilitation Institute (CMC)", address: "Bagayam, Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 228 1000", type: "Private", mapLink: "https://maps.google.com/?q=CMC+Rehab", specialties: ["Rehabilitation"] },
  { id: 815, name: "Lakshmi Hospital", address: "Vellore", city: "Vellore", timings: "24 Hours", contact: "0416 226 7777", type: "Private", mapLink: "https://maps.google.com/?q=Lakshmi+Hospital", specialties: ["General"] },

  // --- THANJAVUR (15) ---
  { id: 901, name: "Thanjavur Medical College Hospital", address: "Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04362 240 024", type: "Government", mapLink: "https://maps.google.com/?q=TMCH+Thanjavur", specialties: ["General", "Trauma"] },
  { id: 902, name: "Meenakshi Hospital", address: "Trichy Main Rd, Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04362 277 222", type: "Private", mapLink: "https://maps.google.com/?q=Meenakshi+Hospital+Thanjavur", specialties: ["General", "Cardiology", "Neurology"] },
  { id: 903, name: "Vinothagan Memorial Hospital", address: "Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04362 235 555", type: "Private", mapLink: "https://maps.google.com/?q=Vinothagan+Hospital", specialties: ["General"] },
  { id: 904, name: "Our Lady of Health Hospital", address: "Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04362 230 400", type: "Private", mapLink: "https://maps.google.com/?q=Our+Lady+Hospital", specialties: ["General", "Maternity"] },
  { id: 905, name: "Dr. V.S. Hospital", address: "Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04362 244 555", type: "Private", mapLink: "https://maps.google.com/?q=VS+Hospital+Thanjavur", specialties: ["General"] },
  { id: 906, name: "Anbu Hospital", address: "Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04362 222 333", type: "Private", mapLink: "https://maps.google.com/?q=Anbu+Hospital", specialties: ["General"] },
  { id: 907, name: "Pattukottai Govt Hospital", address: "Pattukottai, Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04373 252 222", type: "Government", mapLink: "https://maps.google.com/?q=Pattukottai+GH", specialties: ["General"] },
  { id: 908, name: "Kumbakonam Govt Hospital", address: "Kumbakonam, Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "0435 240 0100", type: "Government", mapLink: "https://maps.google.com/?q=Kumbakonam+GH", specialties: ["General"] },
  { id: 909, name: "Cauvery Hospital", address: "Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04362 245 666", type: "Private", mapLink: "https://maps.google.com/?q=Cauvery+Hospital+Thanjavur", specialties: ["General"] },
  { id: 910, name: "Vasan Eye Care", address: "Thanjavur", city: "Thanjavur", timings: "9AM-8PM", contact: "04362 436 000", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Thanjavur", specialties: ["Ophthalmology"] },
  { id: 911, name: "Agarwal Eye Hospital", address: "Thanjavur", city: "Thanjavur", timings: "9AM-8PM", contact: "04362 221 500", type: "Private", mapLink: "https://maps.google.com/?q=Agarwal+Eye+Thanjavur", specialties: ["Ophthalmology"] },
  { id: 912, name: "Sri Kamatchi Medical Centre", address: "Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04362 236 777", type: "Private", mapLink: "https://maps.google.com/?q=Kamatchi+Hospital", specialties: ["General"] },
  { id: 913, name: "Rohini Hospital", address: "Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04362 238 888", type: "Private", mapLink: "https://maps.google.com/?q=Rohini+Hospital", specialties: ["Maternity"] },
  { id: 914, name: "Arun Hospital", address: "Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04362 239 999", type: "Private", mapLink: "https://maps.google.com/?q=Arun+Hospital+Thanjavur", specialties: ["General"] },
  { id: 915, name: "Janani Hospital", address: "Thanjavur", city: "Thanjavur", timings: "24 Hours", contact: "04362 231 000", type: "Private", mapLink: "https://maps.google.com/?q=Janani+Hospital", specialties: ["Pediatrics"] },

  // --- KANYAKUMARI/NAGERCOIL (15) ---
  { id: 1001, name: "Kanyakumari Govt Medical College Hospital", address: "Asaripallam, Nagercoil", city: "Nagercoil", timings: "24 Hours", contact: "04652 223 200", type: "Government", mapLink: "https://maps.google.com/?q=KGMCH+Asaripallam", specialties: ["General", "Trauma"] },
  { id: 1002, name: "Jeyasekharan Hospital", address: "Nagercoil", city: "Nagercoil", timings: "24 Hours", contact: "04652 230 020", type: "Private", mapLink: "https://maps.google.com/?q=Jeyasekharan+Hospital", specialties: ["General", "Surgery", "Oncology"] },
  { id: 1003, name: "Holy Cross Hospital", address: "Nagercoil", city: "Nagercoil", timings: "24 Hours", contact: "04652 230 655", type: "Private", mapLink: "https://maps.google.com/?q=Holy+Cross+Hospital", specialties: ["General", "Maternity"] },
  { id: 1004, name: "Benziger Hospital", address: "Kollam, Kanyakumari (Near)", city: "Nagercoil", timings: "24 Hours", contact: "0474 276 8200", type: "Private", mapLink: "https://maps.google.com/?q=Benziger+Hospital", specialties: ["General", "Cardiology"] },
  { id: 1005, name: "Sree Mookambika Institute of Medical Sciences", address: "Kulasekharam, Kanyakumari", city: "Nagercoil", timings: "24 Hours", contact: "04651 280 740", type: "Private", mapLink: "https://maps.google.com/?q=Mookambika+Hospital", specialties: ["General", "Education"] },
  { id: 1006, name: "CSI Mission Hospital", address: "Neyyoor, Kanyakumari", city: "Nagercoil", timings: "24 Hours", contact: "04651 222 222", type: "Private", mapLink: "https://maps.google.com/?q=CSI+Neyyoor", specialties: ["Oncology", "General"] },
  { id: 1007, name: "Vivekananda Kendra", address: "Kanyakumari", city: "Nagercoil", timings: "24 Hours", contact: "04652 246 256", type: "Private", mapLink: "https://maps.google.com/?q=Vivekananda+Kendra", specialties: ["General"] },
  { id: 1008, name: "Dr. Jeyasekharan Medical Trust", address: "Nagercoil", city: "Nagercoil", timings: "24 Hours", contact: "04652 230 020", type: "Private", mapLink: "https://maps.google.com/?q=Jeyasekharan+Trust", specialties: ["Multi-specialty"] },
  { id: 1009, name: "Padmini Nursing Home", address: "Nagercoil", city: "Nagercoil", timings: "24 Hours", contact: "04652 232 232", type: "Private", mapLink: "https://maps.google.com/?q=Padmini+Nursing+Home", specialties: ["Maternity"] },
  { id: 1010, name: "Vasan Eye Care", address: "Nagercoil", city: "Nagercoil", timings: "9AM-8PM", contact: "04652 465 200", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Nagercoil", specialties: ["Ophthalmology"] },
  { id: 1011, name: "Agarwal Eye Hospital", address: "Nagercoil", city: "Nagercoil", timings: "9AM-8PM", contact: "04652 221 500", type: "Private", mapLink: "https://maps.google.com/?q=Agarwal+Eye+Nagercoil", specialties: ["Ophthalmology"] },
  { id: 1012, name: "Matha Hospital", address: "Nagercoil", city: "Nagercoil", timings: "24 Hours", contact: "04652 233 444", type: "Private", mapLink: "https://maps.google.com/?q=Matha+Hospital", specialties: ["General"] },
  { id: 1013, name: "Catherine Booth Hospital", address: "Nagercoil", city: "Nagercoil", timings: "24 Hours", contact: "04652 275 555", type: "Private", mapLink: "https://maps.google.com/?q=Catherine+Booth+Hospital", specialties: ["General"] },
  { id: 1014, name: "Kumaran Hospital", address: "Nagercoil", city: "Nagercoil", timings: "24 Hours", contact: "04652 234 567", type: "Private", mapLink: "https://maps.google.com/?q=Kumaran+Hospital+Nagercoil", specialties: ["General"] },
  { id: 1015, name: "Bejan Singh Eye Hospital", address: "Nagercoil", city: "Nagercoil", timings: "24 Hours", contact: "04652 231 231", type: "Private", mapLink: "https://maps.google.com/?q=Bejan+Singh+Eye+Hospital", specialties: ["Ophthalmology"] },

  // --- TIRUPPUR (15) ---
  { id: 1101, name: "Tiruppur Govt Headquarters Hospital", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 224 2901", type: "Government", mapLink: "https://maps.google.com/?q=GH+Tiruppur", specialties: ["General", "Trauma"] },
  { id: 1102, name: "Revathi Medical Center", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 224 4500", type: "Private", mapLink: "https://maps.google.com/?q=Revathi+Medical+Center", specialties: ["General", "Cardiology"] },
  { id: 1103, name: "Sri Kumaran Hospital", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 220 2200", type: "Private", mapLink: "https://maps.google.com/?q=Sri+Kumaran+Hospital", specialties: ["General", "Pediatrics"] },
  { id: 1104, name: "Kiran Hospital", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 223 3333", type: "Private", mapLink: "https://maps.google.com/?q=Kiran+Hospital", specialties: ["Maternity"] },
  { id: 1105, name: "Velan Hospital", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 224 5555", type: "Private", mapLink: "https://maps.google.com/?q=Velan+Hospital", specialties: ["General", "Ortho"] },
  { id: 1106, name: "Aarathi Hospital", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 220 0111", type: "Private", mapLink: "https://maps.google.com/?q=Aarathi+Hospital", specialties: ["Maternity"] },
  { id: 1107, name: "Tiruppur Eye Centre", address: "Tiruppur", city: "Tiruppur", timings: "9AM-8PM", contact: "0421 222 2333", type: "Private", mapLink: "https://maps.google.com/?q=Tiruppur+Eye+Centre", specialties: ["Ophthalmology"] },
  { id: 1108, name: "Vasan Eye Care", address: "Tiruppur", city: "Tiruppur", timings: "9AM-8PM", contact: "0421 421 0000", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Tiruppur", specialties: ["Ophthalmology"] },
  { id: 1109, name: "Agarwal Eye Hospital", address: "Tiruppur", city: "Tiruppur", timings: "9AM-8PM", contact: "0421 222 1500", type: "Private", mapLink: "https://maps.google.com/?q=Agarwal+Eye+Tiruppur", specialties: ["Ophthalmology"] },
  { id: 1110, name: "Krishna Hospital", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 223 4444", type: "Private", mapLink: "https://maps.google.com/?q=Krishna+Hospital+Tiruppur", specialties: ["General"] },
  { id: 1111, name: "Sree Saran Hospital", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 224 1111", type: "Private", mapLink: "https://maps.google.com/?q=Sree+Saran+Hospital", specialties: ["General"] },
  { id: 1112, name: "Shanthi Hospital", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 222 5555", type: "Private", mapLink: "https://maps.google.com/?q=Shanthi+Hospital+Tiruppur", specialties: ["General"] },
  { id: 1113, name: "Deepa Hospital", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 223 6666", type: "Private", mapLink: "https://maps.google.com/?q=Deepa+Hospital", specialties: ["Maternity"] },
  { id: 1114, name: "NM Hospital", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 224 7777", type: "Private", mapLink: "https://maps.google.com/?q=NM+Hospital", specialties: ["General"] },
  { id: 1115, name: "KGM Hospital", address: "Tiruppur", city: "Tiruppur", timings: "24 Hours", contact: "0421 220 8888", type: "Private", mapLink: "https://maps.google.com/?q=KGM+Hospital", specialties: ["General", "Trauma"] },

  // --- DINDIGUL (15) ---
  { id: 1201, name: "Dindigul Govt Headquarters Hospital", address: "Dindigul", city: "Dindigul", timings: "24 Hours", contact: "0451 242 2222", type: "Government", mapLink: "https://maps.google.com/?q=GH+Dindigul", specialties: ["General", "Trauma"] },
  { id: 1202, name: "St. Joseph's Hospital", address: "Dindigul", city: "Dindigul", timings: "24 Hours", contact: "0451 243 3333", type: "Private", mapLink: "https://maps.google.com/?q=St+Josephs+Dindigul", specialties: ["General", "Maternity"] },
  { id: 1203, name: "Christian Fellowship Hospital", address: "Oddanchatram, Dindigul", city: "Dindigul", timings: "24 Hours", contact: "04553 240 226", type: "Private", mapLink: "https://maps.google.com/?q=CFH+Oddanchatram", specialties: ["General", "Missionary"] },
  { id: 1204, name: "Leonard Hospital", address: "Batlagundu, Dindigul", city: "Dindigul", timings: "24 Hours", contact: "04543 262 262", type: "Private", mapLink: "https://maps.google.com/?q=Leonard+Hospital", specialties: ["General"] },
  { id: 1205, name: "Vijay Hospital", address: "Dindigul", city: "Dindigul", timings: "24 Hours", contact: "0451 242 4444", type: "Private", mapLink: "https://maps.google.com/?q=Vijay+Hospital+Dindigul", specialties: ["General"] },
  { id: 1206, name: "City Hospital", address: "Dindigul", city: "Dindigul", timings: "24 Hours", contact: "0451 242 5555", type: "Private", mapLink: "https://maps.google.com/?q=City+Hospital+Dindigul", specialties: ["General"] },
  { id: 1207, name: "Rathna Hospital", address: "Dindigul", city: "Dindigul", timings: "24 Hours", contact: "0451 242 6666", type: "Private", mapLink: "https://maps.google.com/?q=Rathna+Hospital", specialties: ["General"] },
  { id: 1208, name: "Vasan Eye Care", address: "Dindigul", city: "Dindigul", timings: "9AM-8PM", contact: "0451 451 0000", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Dindigul", specialties: ["Ophthalmology"] },
  { id: 1209, name: "Agarwal Eye Hospital", address: "Dindigul", city: "Dindigul", timings: "9AM-8PM", contact: "0451 222 1500", type: "Private", mapLink: "https://maps.google.com/?q=Agarwal+Eye+Dindigul", specialties: ["Ophthalmology"] },
  { id: 1210, name: "Srinivasa Hospital", address: "Dindigul", city: "Dindigul", timings: "24 Hours", contact: "0451 242 7777", type: "Private", mapLink: "https://maps.google.com/?q=Srinivasa+Hospital", specialties: ["General"] },
  { id: 1211, name: "Kumar Hospital", address: "Dindigul", city: "Dindigul", timings: "24 Hours", contact: "0451 242 8888", type: "Private", mapLink: "https://maps.google.com/?q=Kumar+Hospital+Dindigul", specialties: ["General"] },
  { id: 1212, name: "Surya Hospital", address: "Dindigul", city: "Dindigul", timings: "24 Hours", contact: "0451 242 9999", type: "Private", mapLink: "https://maps.google.com/?q=Surya+Hospital+Dindigul", specialties: ["Maternity"] },
  { id: 1213, name: "Devi Hospital", address: "Dindigul", city: "Dindigul", timings: "24 Hours", contact: "0451 243 0000", type: "Private", mapLink: "https://maps.google.com/?q=Devi+Hospital", specialties: ["General"] },
  { id: 1214, name: "Palani Govt Hospital", address: "Palani, Dindigul", city: "Dindigul", timings: "24 Hours", contact: "04545 242 222", type: "Government", mapLink: "https://maps.google.com/?q=Palani+GH", specialties: ["General"] },
  { id: 1215, name: "Kodaikanal Govt Hospital", address: "Kodaikanal, Dindigul", city: "Dindigul", timings: "24 Hours", contact: "04542 242 222", type: "Government", mapLink: "https://maps.google.com/?q=Kodaikanal+GH", specialties: ["General"] },

  // --- CUDDALORE (15) ---
  { id: 1301, name: "Cuddalore Govt Headquarters Hospital", address: "Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04142 230 089", type: "Government", mapLink: "https://maps.google.com/?q=GH+Cuddalore", specialties: ["General", "Trauma"] },
  { id: 1302, name: "Rajah Muthiah Medical College Hospital", address: "Chidambaram, Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04144 238 000", type: "Government", mapLink: "https://maps.google.com/?q=Rajah+Muthiah+Hospital", specialties: ["General", "Education"] },
  { id: 1303, name: "Krishna Hospital", address: "Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04142 231 111", type: "Private", mapLink: "https://maps.google.com/?q=Krishna+Hospital+Cuddalore", specialties: ["General"] },
  { id: 1304, name: "Senthil Hospital", address: "Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04142 232 222", type: "Private", mapLink: "https://maps.google.com/?q=Senthil+Hospital+Cuddalore", specialties: ["General"] },
  { id: 1305, name: "Arcot Hospital", address: "Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04142 233 333", type: "Private", mapLink: "https://maps.google.com/?q=Arcot+Hospital", specialties: ["General"] },
  { id: 1306, name: "Vasan Eye Care", address: "Cuddalore", city: "Cuddalore", timings: "9AM-8PM", contact: "04142 414 000", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Cuddalore", specialties: ["Ophthalmology"] },
  { id: 1307, name: "Agarwal Eye Hospital", address: "Cuddalore", city: "Cuddalore", timings: "9AM-8PM", contact: "04142 221 500", type: "Private", mapLink: "https://maps.google.com/?q=Agarwal+Eye+Cuddalore", specialties: ["Ophthalmology"] },
  { id: 1308, name: "Kamalam Hospital", address: "Chidambaram, Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04144 222 333", type: "Private", mapLink: "https://maps.google.com/?q=Kamalam+Hospital", specialties: ["General"] },
  { id: 1309, name: "Neyveli General Hospital", address: "Neyveli, Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04142 252 252", type: "Private", mapLink: "https://maps.google.com/?q=Neyveli+General+Hospital", specialties: ["General", "Industrial"] },
  { id: 1310, name: "Panruti Govt Hospital", address: "Panruti, Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04142 242 222", type: "Government", mapLink: "https://maps.google.com/?q=Panruti+GH", specialties: ["General"] },
  { id: 1311, name: "Virudhachalam Govt Hospital", address: "Virudhachalam, Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04143 230 222", type: "Government", mapLink: "https://maps.google.com/?q=Virudhachalam+GH", specialties: ["General"] },
  { id: 1312, name: "Padma Hospital", address: "Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04142 234 444", type: "Private", mapLink: "https://maps.google.com/?q=Padma+Hospital", specialties: ["Maternity"] },
  { id: 1313, name: "Surya Hospital", address: "Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04142 235 555", type: "Private", mapLink: "https://maps.google.com/?q=Surya+Hospital+Cuddalore", specialties: ["General"] },
  { id: 1314, name: "Be Well Hospital", address: "Pondicherry border, Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "0413 222 4444", type: "Private", mapLink: "https://maps.google.com/?q=Be+Well+Hospital", specialties: ["General"] },
  { id: 1315, name: "Sugam Hospital", address: "Cuddalore", city: "Cuddalore", timings: "24 Hours", contact: "04142 236 666", type: "Private", mapLink: "https://maps.google.com/?q=Sugam+Hospital", specialties: ["General"] },

  // --- KANCHEEPURAM (15) ---
  { id: 1401, name: "Kancheepuram Govt Headquarters Hospital", address: "Kancheepuram", city: "Kancheepuram", timings: "24 Hours", contact: "044 2722 2301", type: "Government", mapLink: "https://maps.google.com/?q=GH+Kancheepuram", specialties: ["General", "Trauma"] },
  { id: 1402, name: "Meenakshi Medical College Hospital", address: "Enathur, Kancheepuram", city: "Kancheepuram", timings: "24 Hours", contact: "044 2726 4301", type: "Private", mapLink: "https://maps.google.com/?q=Meenakshi+Medical+College", specialties: ["Multi-specialty"] },
  { id: 1403, name: "Chettinad Health City", address: "Kelambakkam, Kancheepuram", city: "Kancheepuram", timings: "24 Hours", contact: "044 4741 1000", type: "Private", mapLink: "https://maps.google.com/?q=Chettinad+Health+City", specialties: ["Multi-specialty", "Cardiology"] },
  { id: 1404, name: "Global Hospital", address: "Perumbakkam, Kancheepuram (Near)", city: "Kancheepuram", timings: "24 Hours", contact: "044 4477 7000", type: "Private", mapLink: "https://maps.google.com/?q=Global+Hospital", specialties: ["Liver", "Cardiology"] },
  { id: 1405, name: "Annai Arul Hospital", address: "Tambaram, Kancheepuram", city: "Kancheepuram", timings: "24 Hours", contact: "044 4000 5000", type: "Private", mapLink: "https://maps.google.com/?q=Annai+Arul", specialties: ["General"] },
  { id: 1406, name: "Hindu Mission Hospital", address: "Tambaram, Kancheepuram", city: "Kancheepuram", timings: "24 Hours", contact: "044 2226 2244", type: "Private", mapLink: "https://maps.google.com/?q=Hindu+Mission+Tambaram", specialties: ["General"] },
  { id: 1407, name: "Deepam Hospital", address: "Tambaram, Kancheepuram", city: "Kancheepuram", timings: "24 Hours", contact: "044 2226 1111", type: "Private", mapLink: "https://maps.google.com/?q=Deepam+Hospital", specialties: ["General"] },
  { id: 1408, name: "Sree Balaji Medical College Hospital", address: "Chromepet, Kancheepuram", city: "Kancheepuram", timings: "24 Hours", contact: "044 4291 1000", type: "Private", mapLink: "https://maps.google.com/?q=Balaji+Medical+College", specialties: ["General"] },
  { id: 1409, name: "Tagore Medical College Hospital", address: "Rathinamangalam, Kancheepuram", city: "Kancheepuram", timings: "24 Hours", contact: "044 3010 1111", type: "Private", mapLink: "https://maps.google.com/?q=Tagore+Medical+College", specialties: ["General"] },
  { id: 1410, name: "Vasan Eye Care", address: "Kancheepuram", city: "Kancheepuram", timings: "9AM-8PM", contact: "044 4400 0000", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Kancheepuram", specialties: ["Ophthalmology"] },
  { id: 1411, name: "Agarwal Eye Hospital", address: "Kancheepuram", city: "Kancheepuram", timings: "9AM-8PM", contact: "044 2722 1500", type: "Private", mapLink: "https://maps.google.com/?q=Agarwal+Eye+Kancheepuram", specialties: ["Ophthalmology"] },
  { id: 1412, name: "Dr. Rela Institute", address: "Chromepet, Kancheepuram", city: "Kancheepuram", timings: "24 Hours", contact: "044 6666 7777", type: "Private", mapLink: "https://maps.google.com/?q=Rela+Institute", specialties: ["Liver", "Trauma"] },
  { id: 1413, name: "Tambaram Govt Hospital", address: "Tambaram, Kancheepuram", city: "Kancheepuram", timings: "24 Hours", contact: "044 2226 5000", type: "Government", mapLink: "https://maps.google.com/?q=Tambaram+GH", specialties: ["General"] },
  { id: 1414, name: "Chengalpattu Govt Medical College Hospital", address: "Chengalpattu, Kancheepuram (Dist)", city: "Kancheepuram", timings: "24 Hours", contact: "044 2742 6566", type: "Government", mapLink: "https://maps.google.com/?q=Chengalpattu+GH", specialties: ["Trauma", "General"] },
  { id: 1415, name: "SRM Medical College Hospital", address: "Kattankulathur, Kancheepuram", city: "Kancheepuram", timings: "24 Hours", contact: "044 4743 2345", type: "Private", mapLink: "https://maps.google.com/?q=SRM+Hospital", specialties: ["General", "Cardiology"] },

  // --- TIRUVALLUR (15) ---
  { id: 1501, name: "Tiruvallur Govt Medical College Hospital", address: "Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2766 0244", type: "Government", mapLink: "https://maps.google.com/?q=Tiruvallur+GH", specialties: ["General", "Trauma"] },
  { id: 1502, name: "Saveetha Medical College Hospital", address: "Thandalam, Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2715 6500", type: "Private", mapLink: "https://maps.google.com/?q=Saveetha+Hospital", specialties: ["Multi-specialty"] },
  { id: 1503, name: "Panimalar Medical College Hospital", address: "Poonamallee, Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2649 1111", type: "Private", mapLink: "https://maps.google.com/?q=Panimalar+Hospital", specialties: ["General"] },
  { id: 1504, name: "ACS Medical College Hospital", address: "Velappanchavadi, Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2680 1555", type: "Private", mapLink: "https://maps.google.com/?q=ACS+Medical+College", specialties: ["General"] },
  { id: 1505, name: "Sundaram Medical Foundation", address: "Avadi, Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2626 8844", type: "Private", mapLink: "https://maps.google.com/?q=Sundaram+Medical", specialties: ["General"] },
  { id: 1506, name: "Sri Ramachandra (Extension)", address: "Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 4592 8500", type: "Private", mapLink: "https://maps.google.com/?q=SRMC+Tiruvallur", specialties: ["General"] },
  { id: 1507, name: "Ponneri Govt Hospital", address: "Ponneri, Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2797 2222", type: "Government", mapLink: "https://maps.google.com/?q=Ponneri+GH", specialties: ["General"] },
  { id: 1508, name: "Tiruttani Govt Hospital", address: "Tiruttani, Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2788 0222", type: "Government", mapLink: "https://maps.google.com/?q=Tiruttani+GH", specialties: ["General"] },
  { id: 1509, name: "Ambattur Rotary Hospital", address: "Ambattur, Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2658 2222", type: "Private", mapLink: "https://maps.google.com/?q=Ambattur+Rotary", specialties: ["General"] },
  { id: 1510, name: "Sir Ivan Stedeford Hospital", address: "Ambattur, Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2658 9000", type: "Private", mapLink: "https://maps.google.com/?q=Sir+Ivan+Stedeford", specialties: ["General", "Maternity"] },
  { id: 1511, name: "Vasan Eye Care", address: "Avadi, Tiruvallur", city: "Tiruvallur", timings: "9AM-8PM", contact: "044 4300 0000", type: "Private", mapLink: "https://maps.google.com/?q=Vasan+Eye+Avadi", specialties: ["Ophthalmology"] },
  { id: 1512, name: "Agarwal Eye Hospital", address: "Ambattur, Tiruvallur", city: "Tiruvallur", timings: "9AM-8PM", contact: "044 2658 1500", type: "Private", mapLink: "https://maps.google.com/?q=Agarwal+Eye+Ambattur", specialties: ["Ophthalmology"] },
  { id: 1513, name: "Rakshith Hospital", address: "Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2766 5555", type: "Private", mapLink: "https://maps.google.com/?q=Rakshith+Hospital", specialties: ["General"] },
  { id: 1514, name: "B.M. Hospital", address: "Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2766 6666", type: "Private", mapLink: "https://maps.google.com/?q=BM+Hospital", specialties: ["General"] },
  { id: 1515, name: "Grace Hospital", address: "Tiruvallur", city: "Tiruvallur", timings: "24 Hours", contact: "044 2766 7777", type: "Private", mapLink: "https://maps.google.com/?q=Grace+Hospital", specialties: ["Maternity"] },
];

export const MOCK_LEARNING: LearningEntry[] = [
  { letter: "A", medicines: [{ name: "Aspirin", description: "Pain reliever and fever reducer." }] },
  { letter: "B", medicines: [{ name: "Benadryl", description: "Antihistamine for allergies." }] },
  { letter: "C", medicines: [{ name: "Crocin", description: "Paracetamol for fever." }] },
  { letter: "D", medicines: [{ name: "Dolo 650", description: "Standard fever medication." }] },
  { letter: "E", medicines: [{ name: "Erythromycin", description: "Antibiotic for infections." }] },
  { letter: "F", medicines: [{ name: "Flagyl", description: "Antibiotic for stomach infections." }] },
  { letter: "G", medicines: [{ name: "Gelusil", description: "Antacid for acidity." }] },
  { letter: "H", medicines: [{ name: "Hydrocortisone", description: "Steroid cream for skin inflammation." }] },
  { letter: "I", medicines: [{ name: "Ibuprofen", description: "Painkiller and anti-inflammatory." }] },
  { letter: "J", medicines: [{ name: "Januvia", description: "Medication for diabetes." }] },
  { letter: "K", medicines: [{ name: "Keflex", description: "Antibiotic (Cephalexin)." }] },
  { letter: "L", medicines: [{ name: "Loratadine", description: "Antihistamine for allergies." }] },
  { letter: "M", medicines: [{ name: "Metformin", description: "Common diabetes medication." }] },
  { letter: "N", medicines: [{ name: "Naproxen", description: "NSAID for pain relief." }] },
  { letter: "O", medicines: [{ name: "Omeprazole", description: "Reduces stomach acid." }] },
  { letter: "P", medicines: [{ name: "Paracetamol", description: "Pain and fever reducer." }] },
  { letter: "Q", medicines: [{ name: "Quinine", description: "Used to treat malaria." }] },
  { letter: "R", medicines: [{ name: "Ranitidine", description: "Antacid for heartburn." }] },
  { letter: "S", medicines: [{ name: "Strepsils", description: "Lozenges for sore throat." }] },
  { letter: "T", medicines: [{ name: "Tylenol", description: "Brand of Paracetamol." }] },
  { letter: "U", medicines: [{ name: "Ultram", description: "Pain relief medication." }] },
  { letter: "V", medicines: [{ name: "Vicodin", description: "Strong pain reliever." }] },
  { letter: "W", medicines: [{ name: "Warfarin", description: "Blood thinner." }] },
  { letter: "X", medicines: [{ name: "Xanax", description: "For anxiety disorders." }] },
  { letter: "Y", medicines: [{ name: "Yasmin", description: "Birth control pill." }] },
  { letter: "Z", medicines: [{ name: "Zantac", description: "Antacid (Ranitidine)." }] },
];