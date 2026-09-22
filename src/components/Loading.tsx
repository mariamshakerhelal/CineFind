interface LoadingProps {
  message?: string;
}

function Loading({
  message = "Loading...",
}: LoadingProps) {
  return (
    <div
      className="status-message"
      role="status"
      aria-live="polite"
    >
      <div className="loading-dot" />

      <h3>{message}</h3>
    </div>
  );
}

export default Loading;