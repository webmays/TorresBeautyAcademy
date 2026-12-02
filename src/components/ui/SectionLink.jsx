import { useLocation, useNavigate } from "react-router";
import { useSmoothScroll } from "../../context/SmoothScrollContext";

export function SectionLink({
  to,
  target,
  children,
  className,
  onClick,
  offset = -90,
  ...props
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();

  const targetId = target || (to && to.startsWith("#") ? to.slice(1) : "");

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented) return;

    if (!targetId) return;

    e.preventDefault();

    if (location.pathname === "/") {
      const el = document.getElementById(targetId);
      if (el) {
        scrollTo(el, offset);
      } else {
        scrollTo(`#${targetId}`, offset);
      }
      try {
        window.history.replaceState(null, "", `#${targetId}`);
      } catch {}
    } else {
      navigate(`/#${targetId}`);
    }
  };

  const href = targetId ? `/#${targetId}` : to || "#";

  return (
    <a href={href} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
}
