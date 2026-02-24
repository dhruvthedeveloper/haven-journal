import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthFormShell from '../components/auth/AuthFormShell';
import Button from '../components/ui/Button';

export default function RegisterScreen() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await signUp(email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthFormShell>
      <form onSubmit={handleSubmit} className="w-full max-w-xs space-y-4 mt-4">
        {error && (
          <p className="text-sm text-haven-terracotta bg-haven-surface rounded-lg px-3 py-2">
            {error}
          </p>
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-xl border border-haven-border bg-white
                     text-haven-text placeholder:text-haven-text-muted/60
                     focus:outline-none focus:ring-2 focus:ring-haven-sage/50 focus:border-haven-sage"
          aria-label="Email address"
        />
        <input
          type="password"
          placeholder="Password (at least 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="w-full px-4 py-3 rounded-xl border border-haven-border bg-white
                     text-haven-text placeholder:text-haven-text-muted/60
                     focus:outline-none focus:ring-2 focus:ring-haven-sage/50 focus:border-haven-sage"
          aria-label="Password"
        />
        <Button type="submit" disabled={submitting} className="w-full text-base">
          {submitting ? 'Creating account...' : 'Create Account'}
        </Button>
        <p className="text-sm text-haven-text-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-haven-sage hover:text-haven-sage-dark underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthFormShell>
  );
}
