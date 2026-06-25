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
    <section className="page login-page" aria-labelledby="login-title">
      <div className="login-intro">
        <h1 id="login-title">Login</h1>
        <p>Accedi con le tue credenziali per continuare a usare l'applicazione in modo sicuro.</p>
      </div>

      {authenticatedUser && (
        <div className="login-alert login-alert-success" role="status">
          Accesso effettuato correttamente. Bentornato, {authenticatedUser}.
        </div>
      )}

      {authenticationError && (
        <div className="login-alert login-alert-error" role="alert">
          {authenticationError}
        </div>
      )}

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="username">Nome utente</label>
          <input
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
            <span className="form-error" id="username-error" role="alert">
              {formErrors.username}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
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
            <span className="form-error" id="password-error" role="alert">
              {formErrors.password}
            </span>
          ) : (
            <span className="form-help" id="password-help">
              Usa almeno 8 caratteri.
            </span>
          )}
        </div>

        <button className="login-submit" type="submit" disabled={isSubmitDisabled}>
          {isSubmitting ? 'Accesso in corso...' : 'Accedi'}
        </button>
      </form>

      <p className="login-demo-note">Per provare il flusso di accesso usa demo / Password123!.</p>
    </section>
  );
}

export default Login;
