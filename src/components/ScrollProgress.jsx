import useScrollProgress from '../hooks/useScrollProgress';

export default function ScrollProgress() {
  const progresso = useScrollProgress();
  return <div className="progress" style={{ width: `${progresso}%` }} />;
}
