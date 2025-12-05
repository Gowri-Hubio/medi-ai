export interface MedicineInfo {
  name: string;
  dosage: string;
  sideEffects: string;
  precautions: string;
  manufacturer: string;
}

export interface AnalysisResult {
  condition: string;
  recommendedSpecialist: string; // e.g., "Cardiologist", "Dermatologist"
  recommendedMedicine: MedicineInfo;
  alternativeMedicines: MedicineInfo[];
  cautions: string;
  medicalDisclaimer: string;
  rawResponse?: string;
}

export interface Hospital {
  id: number;
  name: string;
  address: string;
  city: string;
  timings: string;
  contact: string;
  type: 'Government' | 'Private'; // New field
  mapLink: string; // New field
  specialties: string[];
}

export interface LearningEntry {
  letter: string;
  medicines: { name: string; description: string }[];
}

export interface HistoryItem {
  id: string;
  symptoms: string;
  condition: string;
  timestamp: string;
}

export interface FeedbackItem {
  id: string;
  rating: number;
  comment: string;
  timestamp: string;
}