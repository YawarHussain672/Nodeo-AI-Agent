import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({ 
  children, 
  animation = 'animate-on-scroll',
  stagger = 0,
  delay = 0,
  threshold = 0.15,
  className = ''
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  const staggerClass = stagger > 0 ? `stagger-${Math.min(stagger, 6)}` : '';
  const delayStyle = delay > 0 ? { transitionDelay: `${delay}ms` } : {};

  return (
    <div
      ref={ref}
      className={`${animation} ${staggerClass} ${isVisible ? 'is-visible' : ''} ${className}`}
      style={delayStyle}
    >
      {children}
    </div>
  );
}

export function ScrollRevealGroup({ children, className = '', style = {}, staggerDelay = 100 }) {
  const containerRef = useRef(null);
  const [visibleItems, setVisibleItems] = useState(new Set());

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const childrenArray = Array.from(element.children);
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          childrenArray.forEach((child, index) => {
            setTimeout(() => {
              setVisibleItems(prev => new Set([...prev, index]));
            }, index * staggerDelay);
          });
          observer.unobserve(element);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [staggerDelay]);

  return (
    <div ref={containerRef} className={className} style={style}>
      {Array.isArray(children) ? children.map((child, index) => (
        <div 
          key={index}
          className={`animate-on-scroll ${visibleItems.has(index) ? 'is-visible' : ''}`}
          style={{ transitionDelay: `${index * staggerDelay}ms` }}
        >
          {child}
        </div>
      )) : children}
    </div>
  );
}
