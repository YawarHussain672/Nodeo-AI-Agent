import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function AnimatedSection({ 
  children, 
  className = '', 
  animation = 'fade-up',
  delay = 0,
  duration = 600
}) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const animations = {
    'fade-up': 'translateY(30px)',
    'fade-down': 'translateY(-30px)',
    'fade-left': 'translateX(-30px)',
    'fade-right': 'translateX(30px)',
    'scale': 'scale(0.95)',
    'none': 'none'
  };

  const initialTransform = animations[animation] || animations['fade-up'];

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'none' : initialTransform,
        transition: `opacity ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
        willChange: 'opacity, transform'
      }}
    >
      {children}
    </div>
  );
}
