// "A…" numbers are agent registrations (AI Bricks' own), never a project's,
// so they are treated as if no project number was entered.
export const projectReraNumber = (value) => {
  const number = String(value ?? "").trim();
  return /^A/i.test(number) ? "" : number;
};

// What a landing page shows: the admin's number when there is one, else the
// page's own. The project name and QR code belong to the page's own number.
export const landingRera = (pageRera, adminValue) => {
  const number = projectReraNumber(adminValue) || pageRera?.number;
  if (!number) return null;
  return number === pageRera?.number ? pageRera : { number };
};
