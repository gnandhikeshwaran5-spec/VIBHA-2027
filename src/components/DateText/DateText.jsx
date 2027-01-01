/** A date from the data files, such as "28th & 29th January 2027", with the "th" raised. */
export default function DateText({ children }) {
  return children
    .split(/(?<=\d)(th)\b/)
    .map((part, index) => (index % 2 ? <sup key={index}>{part}</sup> : part));
}
