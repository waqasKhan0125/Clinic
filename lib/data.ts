export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923329247214";

export const services = [
  { name: "General Medicine", fee: 800, desc: "Fever, flu, BP, sugar and everyday health problems — complete checkup with honest advice.", icon: "Stethoscope" },
  { name: "Dental Care", fee: 1000, desc: "Cleaning, filling, root canal and painless extraction with modern equipment.", icon: "Sparkles" },
  { name: "Child Care", fee: 700, desc: "Gentle care for babies and children — vaccination, growth checks and fever treatment.", icon: "Baby" },
  { name: "Gynecology", fee: 1200, desc: "Women's health, pregnancy checkups and ultrasound guidance in a private, respectful setting.", icon: "HeartPulse" },
  { name: "Laboratory Tests", fee: 300, desc: "Blood, sugar, cholesterol and 50+ tests with same-day reports on WhatsApp.", icon: "FlaskConical" },
  { name: "Emergency Care", fee: 0, desc: "24/7 emergency first aid, stitches, drip and stabilisation — walk in any time.", icon: "Siren" },
];

export const doctors = [
  { name: "Dr. Ahmed Raza", specialty: "General Physician", degree: "MBBS, FCPS", experience: "15+ years", timing: "Mon–Sat · 9 AM – 2 PM", rating: 4.9, fee: 800,
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80" },
  { name: "Dr. Fatima Noor", specialty: "Gynecologist", degree: "MBBS, MCPS", experience: "11+ years", timing: "Mon–Sat · 4 PM – 9 PM", rating: 5.0, fee: 1200,
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80" },
  { name: "Dr. Bilal Hussain", specialty: "Dental Surgeon", degree: "BDS, MDS", experience: "9+ years", timing: "Mon–Sat · 11 AM – 8 PM", rating: 4.8, fee: 1000,
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80" },
  { name: "Dr. Ayesha Khan", specialty: "Child Specialist", degree: "MBBS, DCH", experience: "10+ years", timing: "Mon–Sat · 10 AM – 4 PM", rating: 4.9, fee: 700,
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80" },
];

export const testimonials = [
  { name: "Muhammad Imran", area: "Model Town", text: "Booked on WhatsApp in the morning, saw the doctor the same day. No waiting, honest fee, and my reports came on WhatsApp.", stars: 5 },
  { name: "Shazia Bibi", area: "Satellite Town", text: "Dr. Fatima listens patiently and explains everything. The clinic is clean and the staff is very respectful.", stars: 5 },
  { name: "Ali Hassan", area: "Cantt", text: "My son's fever was treated at 11 PM in emergency. Quick, caring and the charges were very reasonable.", stars: 5 },
];

export const faqs = [
  { q: "How do I book an appointment?", a: "Fill the booking form on this page or tap the WhatsApp button. We confirm your time within a few minutes during clinic hours." },
  { q: "What are the consultation fees?", a: "General Rs 800, Child Care Rs 700, Dental Rs 1,000 and Gynecology Rs 1,200. Lab tests start from Rs 300. Fees are told before treatment — no surprises." },
  { q: "Do you offer home lab sample collection?", a: "Yes, within the city. Book a test on WhatsApp and our technician will visit your home; reports are sent on WhatsApp the same day." },
  { q: "Is emergency care really 24/7?", a: "Yes. Our emergency desk is open day and night for first aid, stitches, drips and stabilisation." },
  { q: "Which payment methods do you accept?", a: "Cash, JazzCash, Easypaisa and bank transfer." },
];

export const timeSlots = ["9:00 AM","10:00 AM","11:00 AM","12:00 PM","2:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM","8:00 PM"];
