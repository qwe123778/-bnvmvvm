export default function Card({ children, className = "", as: Tag = "div", ...rest }) {
  return (
    <Tag
      className={`rounded-xl2 border border-ink-100 bg-white p-5 shadow-sm ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
