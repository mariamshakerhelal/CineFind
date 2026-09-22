interface ErrorMessageProps {
  message?: string;
}

function ErrorMessage({
  message = "Something went wrong.",
}: ErrorMessageProps) {
  return (
    <div
      className="status-message"
      role="alert"
    >
      <h3>Oops!</h3>
      <p>{message}</p>
    </div>
  );
}
export default ErrorMessage;