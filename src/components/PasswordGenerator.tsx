import { useState, useEffect } from 'react';
import { Copy, Eye, EyeOff, RefreshCw } from 'lucide-react';
import StrengthIndicator from './StrengthIndicator';
import Toast from './Toast';

interface PasswordOptions {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
}

function PasswordGenerator() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [options, setOptions] = useState<PasswordOptions>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
  });

  const generatePassword = () => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let charset = '';
    let guaranteedChars = '';

    if (options.includeUppercase) {
      charset += uppercase;
      guaranteedChars += uppercase[Math.floor(Math.random() * uppercase.length)];
    }
    if (options.includeLowercase) {
      charset += lowercase;
      guaranteedChars += lowercase[Math.floor(Math.random() * lowercase.length)];
    }
    if (options.includeNumbers) {
      charset += numbers;
      guaranteedChars += numbers[Math.floor(Math.random() * numbers.length)];
    }
    if (options.includeSymbols) {
      charset += symbols;
      guaranteedChars += symbols[Math.floor(Math.random() * symbols.length)];
    }

    if (charset === '') {
      setPassword('');
      return;
    }

    let newPassword = guaranteedChars;
    const remainingLength = options.length - guaranteedChars.length;

    for (let i = 0; i < remainingLength; i++) {
      newPassword += charset[Math.floor(Math.random() * charset.length)];
    }

    newPassword = newPassword
      .split('')
      .sort(() => Math.random() - 0.5)
      .join('');

    setPassword(newPassword);
  };

  useEffect(() => {
    generatePassword();
  }, [options]);

  const copyToClipboard = async () => {
    if (!password) return;

    try {
      await navigator.clipboard.writeText(password);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleOptionChange = (key: keyof PasswordOptions, value: boolean | number) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  const atLeastOneOptionSelected =
    options.includeUppercase ||
    options.includeLowercase ||
    options.includeNumbers ||
    options.includeSymbols;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200 dark:from-gray-900 dark:via-slate-900 dark:to-gray-800 flex items-center justify-center p-4 transition-colors duration-300">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 space-y-6 transition-colors duration-300">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              Password Generator
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Create secure passwords instantly
            </p>
          </div>

          <div className="relative">
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 pr-24 min-h-[60px] flex items-center shadow-inner transition-colors duration-300">
              <p
                className="font-mono text-lg break-all text-gray-800 dark:text-gray-100 select-all"
                style={{ wordBreak: 'break-all' }}
              >
                {showPassword ? password : '•'.repeat(password.length)}
              </p>
            </div>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="p-2.5 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-xl shadow-md transition-all duration-200 hover:scale-105 active:scale-95"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                ) : (
                  <Eye className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                )}
              </button>
              <button
                onClick={copyToClipboard}
                disabled={!password}
                className="p-2.5 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 rounded-xl shadow-md transition-all duration-200 hover:scale-105 active:scale-95 disabled:cursor-not-allowed"
                aria-label="Copy password"
              >
                <Copy className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          <StrengthIndicator password={password} />

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Length
                </label>
                <span className="text-lg font-bold text-blue-500 dark:text-blue-400 min-w-[3ch] text-right">
                  {options.length}
                </span>
              </div>
              <input
                type="range"
                min="6"
                max="60"
                value={options.length}
                onChange={(e) => handleOptionChange('length', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-xs text-gray-400 dark:text-gray-500">
                <span>6</span>
                <span>60</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <label className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Uppercase (A-Z)
                </span>
                <input
                  type="checkbox"
                  checked={options.includeUppercase}
                  onChange={(e) => handleOptionChange('includeUppercase', e.target.checked)}
                  className="w-5 h-5 text-blue-500 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Lowercase (a-z)
                </span>
                <input
                  type="checkbox"
                  checked={options.includeLowercase}
                  onChange={(e) => handleOptionChange('includeLowercase', e.target.checked)}
                  className="w-5 h-5 text-blue-500 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Numbers (0-9)
                </span>
                <input
                  type="checkbox"
                  checked={options.includeNumbers}
                  onChange={(e) => handleOptionChange('includeNumbers', e.target.checked)}
                  className="w-5 h-5 text-blue-500 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Symbols (!@#$...)
                </span>
                <input
                  type="checkbox"
                  checked={options.includeSymbols}
                  onChange={(e) => handleOptionChange('includeSymbols', e.target.checked)}
                  className="w-5 h-5 text-blue-500 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                />
              </label>
            </div>
          </div>

          <button
            onClick={generatePassword}
            disabled={!atLeastOneOptionSelected}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-300 disabled:to-gray-400 dark:disabled:from-gray-600 dark:disabled:to-gray-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            Generate Password
          </button>
        </div>
      </div>

      {showToast && <Toast message="Password copied to clipboard!" />}
    </div>
  );
}

export default PasswordGenerator;
