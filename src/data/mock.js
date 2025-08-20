export const doctors = [
  { id: 1, name: "Dr. Amit Bisht", specialty: "Cardiologist", phone: "9876543210" },
  { id: 2, name: "Dr. Chinaswami natu Swami ayyar", specialty: "Dermatologist", phone: "9876501234" },
   { id: 3, name: "Dr. Natu ", specialty: "Cardiologist", phone: "9876543210" },
  { id: 4, name: "Dr. Sapna Kumari", specialty: "Gaynalogist", phone: "9876501234" },
];

export const patients = [
  { id: 1, name: "Akshay Kumar", age: 29, phone: "9123456789" },
  { id: 2, name: "Priya Sharma", age: 34, phone: "9988776655" },
  { id: 3, name: "Ramesh  Bhatt", age: 21, phone: "9465845555" },
  { id: 4, name: "Kriti Bora", age: 19, phone: "6395784568" },
];

export const appointments = [
  { id: 1, patient: "Akshay Kumar", doctor: "Dr. Amit Bisht", date: "2025-08-20", time: "10:30 AM" },
  { id: 2, patient: "Priya Sharma", doctor: "Dr. Chinaswami natu Swami ayyar", date: "2025-08-21", time: "02:00 PM" },
  { id: 1, patient: "Ramesh Bhatt", doctor: "Dr. Natu", date: "2025-07-15", time: "11:30 AM" },
  { id: 2, patient: "Kriti Bora", doctor: "Dr. Sapna Kumari", date: "2025-08-18", time: "11:00 AM" },
];

export const reports = [
  { id: 1, title: "Blood Test", patient: "Akshay Kumar", date: "2025-08-20" },
  { id: 2, title: "X-Ray", patient: "Priya Sharma", date: "2025-08-21" },
];


export function findDoctor(id) {
  return doctors.find((d) => d.id === id);
}

export function findPatient(id) {
  return patients.find((p) => p.id === id);
}
