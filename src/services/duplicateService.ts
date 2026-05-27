import { normalizeText, normalizePhone, normalizeWebsite } from "../utils/normalizeLead";

export const isDuplicateLead = (newLead: any, existingLeads: any[]): boolean => {
  const normNewName = normalizeText(newLead.name);
  const normNewPhone = normalizePhone(newLead.phone);
  const normNewWeb = normalizeWebsite(newLead.website);

  return existingLeads.some(ex => {
    const normExName = normalizeText(ex.name);
    const normExPhone = normalizePhone(ex.phone);
    const normExWeb = normalizeWebsite(ex.website);

    if (normNewName && normExName && normNewName === normExName) return true;
    if (normNewPhone && normExPhone && normNewPhone === normExPhone) return true;
    if (normNewWeb && normExWeb && normNewWeb === normExWeb) return true;
    
    if (newLead.location && ex.location) {
      const normNewLoc = normalizeText(newLead.location);
      const normExLoc = normalizeText(ex.location);
      if (normNewName && normExName && normNewName.includes(normExName.split(" ")[0]) && normNewLoc === normExLoc) {
          return true;
      }
    }

    return false;
  });
};