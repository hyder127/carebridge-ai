/**
 * Simulated document data for demo / development.
 * Will be replaced by FastAPI + PostgreSQL + ChromaDB integration.
 */

export const MOCK_DOCUMENT_CONTENT = {
  'Discharge_Summary.pdf': {
    pages: {
      1: 'Patient discharged on July 10, 2026. Primary diagnosis: post-operative recovery following knee arthroscopy.',
      2: 'Medications: Ibuprofen 400mg every 6 hours as needed for pain. Acetaminophen 500mg every 8 hours. Continue daily aspirin 81mg.',
      3: 'Follow-up appointment scheduled with Dr. Sarah Chen on July 24, 2026 at 10:00 AM at Riverside Orthopedic Clinic.',
      4: 'Activity restrictions: No heavy lifting for 4 weeks. Use crutches for ambulation. Physical therapy to begin in 2 weeks.',
    },
    keywords: {
      medication: { page: 2, answer: 'Based on your discharge summary, you are prescribed Ibuprofen 400mg every 6 hours as needed for pain, Acetaminophen 500mg every 8 hours, and a daily aspirin 81mg.' },
      medications: { page: 2, answer: 'Based on your discharge summary, you are prescribed Ibuprofen 400mg every 6 hours as needed for pain, Acetaminophen 500mg every 8 hours, and a daily aspirin 81mg.' },
      discharge: { page: 4, answer: 'Your discharge instructions include: no heavy lifting for 4 weeks, use crutches for ambulation, and begin physical therapy in 2 weeks. You were discharged on July 10, 2026 following knee arthroscopy recovery.' },
      summarize: { page: 4, answer: 'Your discharge summary indicates you were discharged on July 10, 2026 after knee arthroscopy. Key instructions: take prescribed medications, avoid heavy lifting for 4 weeks, use crutches, and start physical therapy in 2 weeks.' },
      follow: { page: 3, answer: 'Your follow-up appointment is with Dr. Sarah Chen on July 24, 2026 at 10:00 AM at Riverside Orthopedic Clinic.' },
      appointment: { page: 3, answer: 'Your follow-up appointment is with Dr. Sarah Chen on July 24, 2026 at 10:00 AM at Riverside Orthopedic Clinic.' },
    },
  },
  'Lab_Results.pdf': {
    pages: {
      1: 'Complete Blood Count results dated July 8, 2026. Hemoglobin: 13.2 g/dL (normal). White blood cell count: 7.1 K/uL (normal).',
      2: 'Comprehensive Metabolic Panel. Glucose: 95 mg/dL (normal). Creatinine: 0.9 mg/dL (normal). ALT: 22 U/L (normal).',
    },
    keywords: {
      lab: { page: 1, answer: 'Your lab results from July 8, 2026 show a Complete Blood Count with hemoglobin at 13.2 g/dL and white blood cell count at 7.1 K/uL, both within normal range.' },
      blood: { page: 1, answer: 'Your Complete Blood Count from July 8, 2026 shows hemoglobin at 13.2 g/dL and white blood cell count at 7.1 K/uL, both within normal range.' },
      glucose: { page: 2, answer: 'Your Comprehensive Metabolic Panel shows glucose at 95 mg/dL, creatinine at 0.9 mg/dL, and ALT at 22 U/L — all within normal range.' },
    },
  },
  'Medication_Instructions.docx': {
    pages: {
      1: 'Take Lisinopril 10mg once daily in the morning with food.',
      2: 'Take Metformin 500mg twice daily with meals. Monitor blood sugar as directed.',
    },
    keywords: {
      medication: { page: 1, answer: 'Your medication instructions include Lisinopril 10mg once daily in the morning with food, and Metformin 500mg twice daily with meals.' },
      medications: { page: 1, answer: 'Your medication instructions include Lisinopril 10mg once daily in the morning with food, and Metformin 500mg twice daily with meals.' },
      lisinopril: { page: 1, answer: 'Lisinopril 10mg should be taken once daily in the morning with food.' },
      metformin: { page: 2, answer: 'Metformin 500mg should be taken twice daily with meals. Monitor blood sugar as directed.' },
    },
  },
  'Care_Plan.pdf': {
    pages: {
      1: 'Care plan effective July 10, 2026. Goals: pain management, mobility improvement, wound healing.',
      2: 'Weekly nursing visits for wound assessment. Home health aide 3x per week for ADL support.',
      3: 'Nutrition: high-protein diet, 64oz water daily. Report fever above 101°F immediately.',
    },
    keywords: {
      care: { page: 1, answer: 'Your care plan (effective July 10, 2026) focuses on pain management, mobility improvement, and wound healing.' },
      plan: { page: 2, answer: 'Your care plan includes weekly nursing visits for wound assessment and home health aide support 3 times per week for activities of daily living.' },
      nutrition: { page: 3, answer: 'Your care plan recommends a high-protein diet and 64oz of water daily. Report any fever above 101°F immediately.' },
    },
  },
};

export const SEED_DOCUMENTS = [
  {
    id: 'doc-1',
    name: 'Discharge_Summary.pdf',
    type: 'PDF',
    uploadDate: '2026-07-10T14:30:00',
    size: '245 KB',
    status: 'ready',
  },
  {
    id: 'doc-2',
    name: 'Lab_Results.pdf',
    type: 'PDF',
    uploadDate: '2026-07-08T09:15:00',
    size: '128 KB',
    status: 'ready',
  },
];
