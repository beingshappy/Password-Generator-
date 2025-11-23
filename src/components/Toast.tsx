import { CheckCircle } from 'lucide-react';

interface ToastProps {
  message: string;
}

function Toast({ message }: ToastProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
      <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-6 py-3 rounded-full shadow-2xl flex items-center gap-2">
        <CheckCircle className="w-5 h-5 text-green-400 dark:text-green-600" />
        <span className="font-medium">{message}</span>
      </div>
    </div>
  );
}

export default Toast;
