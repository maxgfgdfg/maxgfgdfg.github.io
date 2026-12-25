import { IconCheck } from './Icons';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div className="toast-wrap" aria-live="polite" aria-atomic="true">
      {message ? (
        <div className="toast" role="status">
          <IconCheck size={14} />
          <span>{message}</span>
        </div>
      ) : null}
    </div>
  );
}
