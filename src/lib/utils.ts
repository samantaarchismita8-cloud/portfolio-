export const external = { target: "_blank", rel: "noopener noreferrer" };
export function emailLink(address: string, subject: string, body?: string) {
  const safeSubject = subject.replace(/[\r\n]+/g, " ").trim();
  return (
    "mailto:" +
    address +
    "?subject=" +
    encodeURIComponent(safeSubject) +
    (body ? "&body=" + encodeURIComponent(body) : "")
  );
}
