import useReveal from '../hooks/useReveal';

/* Wrapper que aplica o reveal por scroll.
   Reproduz o par [data-reveal] + .in usado no CSS. */
export default function Section({ as: Tag = 'section', className = '', id, children, ...rest }) {
  const [ref, visivel] = useReveal();
  const classes = [className, visivel ? 'in' : ''].filter(Boolean).join(' ');

  return (
    <Tag ref={ref} id={id} className={classes} data-reveal="" {...rest}>
      {children}
    </Tag>
  );
}
