interface StrengthIndicatorProps {
  password: string;
}

function StrengthIndicator({ password }: StrengthIndicatorProps) {
  const calculateStrength = (): { score: number; label: string; color: string } => {
    if (!password) {
      return { score: 0, label: 'No password', color: 'bg-gray-300 dark:bg-gray-600' };
    }

    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    if (score <= 2) {
      return { score: 1, label: 'Weak', color: 'bg-red-500' };
    } else if (score <= 4) {
      return { score: 2, label: 'Fair', color: 'bg-orange-500' };
    } else if (score <= 5) {
      return { score: 3, label: 'Good', color: 'bg-yellow-500' };
    } else {
      return { score: 4, label: 'Strong', color: 'bg-green-500' };
    }
  };

  const strength = calculateStrength();

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Password Strength
        </span>
        <span
          className={`text-sm font-bold ${
            strength.score === 1
              ? 'text-red-500'
              : strength.score === 2
              ? 'text-orange-500'
              : strength.score === 3
              ? 'text-yellow-500'
              : strength.score === 4
              ? 'text-green-500'
              : 'text-gray-400 dark:text-gray-500'
          }`}
        >
          {strength.label}
        </span>
      </div>
      <div className="flex gap-1.5">
        {[1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={`h-2 flex-1 rounded-full transition-all duration-300 ${
              level <= strength.score ? strength.color : 'bg-gray-200 dark:bg-gray-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default StrengthIndicator;
