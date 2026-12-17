// Splits a line into words so each one can rise into view in turn (see .wd in styles.css).
// The full text stays in the HTML, so search engines and screen readers read it normally.
export function Words({ text, start = 0 }) {
  const words = text.split(' ')
  return words.map((w, i) => (
    <span key={i}>
      <span className="wd"><span style={{ '--i': start + i }}>{w}</span></span>
      {i < words.length - 1 ? ' ' : ''}
    </span>
  ))
}
