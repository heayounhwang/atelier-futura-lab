// tone: outline(테두리) | lime | ink(검정)
export default function Tag({ tone = 'outline', children }) {
  return <span className={`tag tag--${tone}`}>{children}</span>;
}
