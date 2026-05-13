import { createContext, useCallback, useContext, useState } from "react";

const LeadFormContext = createContext(null);

export function LeadFormProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState("Header CTA");

  const openForm = useCallback((sourceLabel) => {
    setSource(sourceLabel || "Unknown CTA");
    setIsOpen(true);
  }, []);

  const closeForm = useCallback(() => setIsOpen(false), []);

  return (
    <LeadFormContext.Provider value={{ isOpen, source, openForm, closeForm }}>
      {children}
    </LeadFormContext.Provider>
  );
}

export function useLeadForm() {
  const ctx = useContext(LeadFormContext);
  if (!ctx) throw new Error("useLeadForm must be used inside LeadFormProvider");
  return ctx;
}
