import { Link } from 'react-router-dom'

// items: [{ label, to? }]. The last item is the current page and has no link.
export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      {items.map((item, i) => (
        <span key={item.label}>
          {i > 0 && <span aria-hidden="true"> / </span>}
          {item.to ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
