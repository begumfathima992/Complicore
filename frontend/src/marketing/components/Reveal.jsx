import { useEffect, useRef, useState } from 'react';

/**
 * Fades/slides its children in once, the first time they scroll into
 * view - never re-triggers after that. Pure CSS does the actual
 * transition (see .mkt-reveal / .mkt-reveal-visible in marketing.css),
 * so prefers-reduced-motion is respected automatically without any
 * branching here. `delay` (ms) staggers a group of siblings.
 */
export default function Reveal({ children, as: Tag = 'div', delay = 0, className = '', ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`mkt-reveal${visible ? ' mkt-reveal-visible' : ''}${className ? ` ${className}` : ''}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
