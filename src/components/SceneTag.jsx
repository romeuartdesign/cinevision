export default function SceneTag({ children, centralizado = false }) {
  return (
    <div
      className="scene-tag"
      style={centralizado ? { justifyContent: 'center' } : undefined}
    >
      {children}
    </div>
  );
}
