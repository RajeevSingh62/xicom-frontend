/* ================= AGE VALIDATION ================= */
export const isValidAge = (dob: string) => {
  const birthDate = new Date(dob);
  const age = new Date().getFullYear() - birthDate.getFullYear();

  return age >= 18;
};

/* ================= FILE TYPE VALIDATION ================= */
export const validateFileType = (
  file: File,
  expectedType: string
) => {
  if (!file) return false;

  if (expectedType === "image") {
    return file.type.startsWith("image/");
  }

  if (expectedType === "pdf") {
    return file.type === "application/pdf";
  }

  return false;
};