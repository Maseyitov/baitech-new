// template (в отличие от layout) создаётся заново при каждом переходе,
// поэтому содержимое страницы мягко проявляется и при загрузке, и при навигации.
export default function MainTemplate({ children }) {
  return <div className="page-enter">{children}</div>;
}
