import { useMemo, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

type LoginFormValues = {
  username: string;
  password: string;
};

type LoginFormErrors = Partial<Record<keyof LoginFormValues, string>>;

type AuthenticationResult = {
  success: boolean;
};

const DEMO_USERNAME = 'demo';
const DEMO_PASSWORD = 'Password123!';

const inputBaseClassName =
  'rounded-lg border px-3.5 py-3 text-slate-800 transition duration-200 placeholder:text-slate-400 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-65';
const inputValidClassName = 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/20';
const inputInvalidClassName = 'border-red-600 focus:border-red-600 focus:ring-red-600/20';

function authenticateUser({ username, password }: LoginFormValues): Promise<AuthenticationResult> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        success: username.trim().toLowerCase() === DEMO_USERNAME && password === DEMO_PASSWORD,
      });
    }, 500);
  });
}

function validateForm({ username, password }: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {};
  const normalizedUsername = username.trim();

  if (!normalizedUsername) {
    errors.username = 'Inserisci il nome utente.';
  } else if (normalizedUsername.length < 3) {
    errors.username = 'Il nome utente deve contenere almeno 3 caratteri.';
  }

  if (!password) {
    errors.password = 'Inserisci la password.';
  } else if (password.length < 8) {
    errors.password = 'La password deve contenere almeno 8 caratteri.';
  }

  return errors;
}

function Login() {
  const [formValues, setFormValues] = useState<LoginFormValues>({ username: '', password: '' });
  const [formErrors, setFormErrors] = useState<LoginFormErrors>({});
  const [authenticationError, setAuthenticationError] = useState('');
  const [authenticatedUser, setAuthenticatedUser] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isSubmitDisabled = useMemo(
    () => isSubmitting || !formValues.username.trim() || !formValues.password,
    [formValues.password, formValues.username, isSubmitting]
  );

  const handleChange = (fieldName: keyof LoginFormValues) => (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;

    setFormValues((currentValues) => ({
      ...currentValues,
      [fieldName]: value,
    }));

    setFormErrors((currentErrors) => ({
      ...currentErrors,
      [fieldName]: undefined,
    }));
    setAuthenticationError('');
    setAuthenticatedUser('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm(formValues);
    setFormErrors(validationErrors);
    setAuthenticationError('');
    setAuthenticatedUser('');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const authenticationResult = await authenticateUser(formValues);

      if (!authenticationResult.success) {
        setAuthenticationError('Credenziali non valide. Controlla i dati inseriti e riprova.');
        return;
      }

      setAuthenticatedUser(formValues.username.trim());
      setFormValues((currentValues) => ({ ...currentValues, password: '' }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/70 sm:p-8" aria-labelledby="login-title">
      <div className="mb-6">
        <h1 id="login-title" className="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Login
        </h1>
        <p className="text-lg leading-8 text-slate-700">Accedi con le tue credenziali per continuare a usare l'applicazione in modo sicuro.</p>
      </div>

      {authenticatedUser && (
        <div className="mb-5 rounded-xl bg-green-100 px-4 py-3.5 font-semibold text-green-800" role="status">
          Accesso effettuato correttamente. Bentornato, {authenticatedUser}.
        </div>
      )}

      {authenticationError && (
        <div className="mb-5 rounded-xl bg-red-100 px-4 py-3.5 font-semibold text-red-800" role="alert">
          {authenticationError}
        </div>
      )}

      <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-2">
          <label className="font-bold text-slate-800" htmlFor="username">
            Nome utente
          </label>
          <input
            className={`${inputBaseClassName} ${formErrors.username ? inputInvalidClassName : inputValidClassName}`}
            id="username"
            name="username"
            type="text"
            value={formValues.username}
            onChange={handleChange('username')}
            autoComplete="username"
            aria-invalid={Boolean(formErrors.username)}
            aria-describedby={formErrors.username ? 'username-error' : undefined}
            disabled={isSubmitting}
            required
          />
          {formErrors.username && (
            <span className="text-sm font-semibold text-red-700" id="username-error" role="alert">
              {formErrors.username}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-bold text-slate-800" htmlFor="password">
            Password
          </label>
          <input
            className={`${inputBaseClassName} ${formErrors.password ? inputInvalidClassName : inputValidClassName}`}
            id="password"
            name="password"
            type="password"
            value={formValues.password}
            onChange={handleChange('password')}
            autoComplete="current-password"
            aria-invalid={Boolean(formErrors.password)}
            aria-describedby={formErrors.password ? 'password-error' : 'password-help'}
            disabled={isSubmitting}
            required
          />
          {formErrors.password ? (
            <span className="text-sm font-semibold text-red-700" id="password-error" role="alert">
              {formErrors.password}
            </span>
          ) : (
            <span className="text-sm text-slate-500" id="password-help">
              Usa almeno 8 caratteri.
            </span>
          )}
        </div>

        <button
          className="w-full rounded-lg bg-blue-600 px-5 py-3 font-bold text-white transition duration-200 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-600/30 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-65 sm:w-fit"
          type="submit"
          disabled={isSubmitDisabled}
        >
          {isSubmitting ? 'Accesso in corso...' : 'Accedi'}
        </button>
      </form>

      <p className="mt-6 text-[0.95rem] leading-6 text-slate-500">Per provare il flusso di accesso usa demo / Password123!.</p>
    </section>
  );
}

export default Login;
