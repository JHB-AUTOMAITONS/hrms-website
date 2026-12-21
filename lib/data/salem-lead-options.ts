/** Option lists shared by the Salem enquiry form and its server-side validation. */
export const SALEM_INDUSTRIES = [
  "Textile & Garment",
  "Manufacturing & Steel",
  "Silver Jewellery",
  "Sago & Food Processing",
  "Hospital / Clinic",
  "Hotel / Restaurant",
  "Small / Medium Business",
  "Other",
] as const;

export const SALEM_EMPLOYEE_RANGES = ["1-10", "11-50", "51-200", "201-500", "500+"] as const;

export const SALEM_FEATURES = [
  "Employee Management",
  "Attendance & Biometric",
  "GPS Attendance",
  "Payroll",
  "Leave Management",
  "Shift Management",
  "Employee Self-Service",
  "AI WhatsApp Assistant",
] as const;
