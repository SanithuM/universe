import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Gauge,
  GraduationCap,
  Loader2,
} from 'lucide-react';
import api from '../api/axios';
import logo from '/logo.svg'
import { ease, item, stagger } from '../components/ui.tsx';

const pwRules = [
  { label: '8+ characters', test: (v) => v.length >= 8 },
  { label: 'A number', test: (v) => /\d/.test(v) },
  { label: 'Upper & lower case', test: (v) => /[a-z]/.test(v) && /[A-Z]/.test(v) },
];

const onboardingSteps = [
  {
    icon: GraduationCap,
    t: 'Add your courses',
    b: 'Name, code and schedule. A home page is created for each one.',
  },
  {
    icon: FileText,
    t: 'Import a syllabus',
    b: 'Dates and grade weights come straight from the PDF.',
  },
  {
    icon: Gauge,
    t: 'Open Today',
    b: 'Every task is ranked by how much it matters to your grade.',
  },
];

const inputCls = (invalid) =>
    `h-11 w-full rounded-xl bg-white px-3.5 text-[14.5px] text-u-ink ring-1 transition-[box-shadow,background-color] duration-200 placeholder:text-u-mute/70 focus:outline-none focus:ring-2 ${
        invalid
            ? 'ring-[#e8a593] focus:ring-u-coral'
            : 'ring-u-rule hover:ring-u-ink/25 focus:ring-u-brand'
    }`;

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const passedRules = pwRules.filter((r) => r.test(formData.password)).length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!agree) {
      setError('Please accept the terms to continue.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/auth/register', formData);
      setIsSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
      <MotionConfig reducedMotion="user">
        <div className="min-h-dvh bg-u-canvas font-inter text-u-ink antialiased selection:bg-u-lavender lg:grid lg:h-dvh lg:grid-cols-[1fr_minmax(0,0.9fr)] lg:overflow-hidden">
          {/* Form side */}
          <div className="flex min-h-dvh flex-col overflow-y-auto px-5 sm:px-10 lg:min-h-0 lg:px-16">
            <header className="flex h-16 shrink-0 items-center justify-between">
              <Link to="/" className="flex items-center gap-2">
                <img src={logo} alt="UniVerse logo" className="h-7 w-7 rounded-md object-cover" />
                <span className="font-manrope text-[18px] font-extrabold tracking-[-0.02em] text-u-ink">
                UniVerse
              </span>
              </Link>
              <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[14px] font-medium text-u-ink-2 transition-colors hover:bg-u-sunk hover:text-u-ink"
              >
                <ArrowLeft size={15} /> Back to home
              </Link>
            </header>

            <main className="flex flex-1 items-center py-4">
              <div className="mx-auto w-full max-w-[420px]">
                {isSuccess ? (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="flex flex-col items-start justify-center py-6"
                    >
                      <div className="mb-5 flex size-13 items-center justify-center rounded-full bg-u-brand-soft text-u-brand">
                        <CheckCircle2 size={26} strokeWidth={2.25} />
                      </div>
                      <h1 className="font-manrope text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-u-ink">
                        Check your inbox.
                      </h1>
                      <p className="mt-3 text-[15px] leading-relaxed text-u-ink-2">
                        We sent a verification link to{' '}
                        <span className="font-semibold text-u-ink">{formData.email}</span>. Verify your
                        email address to activate your workspace.
                      </p>
                      <motion.button
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={() => navigate('/login')}
                          className="group mt-7 flex h-11 items-center justify-center gap-2 rounded-full bg-u-ink px-7 font-manrope text-[14.5px] font-bold text-white transition-colors duration-200 hover:bg-u-brand"
                      >
                        Go to sign in
                        <ArrowRight
                            size={16}
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </motion.button>
                    </motion.div>
                ) : (
                    <motion.form
                        variants={stagger}
                        initial="hidden"
                        animate="show"
                        onSubmit={handleSubmit}
                        className="space-y-3.5"
                    >
                      <motion.div variants={item}>
                        <h1 className="font-manrope text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-[40px]">
                          Create your workspace.
                        </h1>
                        <p className="mt-1.5 text-[15px] text-u-ink-2">
                          Set up your courses and see your first priority queue today.
                        </p>
                      </motion.div>

                      <AnimatePresence>
                        {error && (
                            <motion.div
                                role="alert"
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2, ease }}
                                className="flex items-center gap-2 rounded-xl border border-[#e8a593] bg-[#fdf2ef] px-3.5 py-2 text-[13px] text-[#b23f1e]"
                            >
                              <span>⚠️</span>
                              <span>{error}</span>
                            </motion.div>
                        )}
                      </AnimatePresence>

                      <motion.div variants={item}>
                        <label
                            htmlFor="register-username"
                            className="mb-1 block text-[13.5px] font-semibold text-u-ink"
                        >
                          Full name
                        </label>
                        <input
                            id="register-username"
                            type="text"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            autoComplete="name"
                            placeholder="eg. John Doe"
                            required
                            className={inputCls(false)}
                        />
                      </motion.div>

                      <motion.div variants={item}>
                        <label
                            htmlFor="register-email"
                            className="mb-1 block text-[13.5px] font-semibold text-u-ink"
                        >
                          Email
                        </label>
                        <input
                            id="register-email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            autoComplete="email"
                            placeholder="you@university.edu"
                            required
                            className={inputCls(false)}
                        />
                      </motion.div>

                      <motion.div variants={item}>
                        <label
                            htmlFor="register-password"
                            className="mb-1 block text-[13.5px] font-semibold text-u-ink"
                        >
                          Password
                        </label>
                        <div className="relative">
                          <input
                              id="register-password"
                              type={showPassword ? 'text' : 'password'}
                              value={formData.password}
                              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                              autoComplete="new-password"
                              placeholder="Create a password"
                              aria-describedby="register-pw-rules"
                              required
                              className={`${inputCls(false)} pr-11`}
                          />
                          <button
                              type="button"
                              onClick={() => setShowPassword((s) => !s)}
                              aria-label={showPassword ? 'Hide password' : 'Show password'}
                              className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-u-mute transition-colors hover:bg-u-sunk hover:text-u-ink"
                          >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>

                        <div className="mt-2.5 flex gap-1.5" aria-hidden="true">
                          {pwRules.map((_, i) => (
                              <div key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-u-sunk">
                                <motion.div
                                    animate={{ width: i < passedRules ? '100%' : '0%' }}
                                    transition={{ duration: 0.3, ease }}
                                    className={`h-full rounded-full ${
                                        passedRules === pwRules.length ? 'bg-u-brand' : 'bg-u-ink/60'
                                    }`}
                                />
                              </div>
                          ))}
                        </div>

                        <ul
                            id="register-pw-rules"
                            className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px]"
                        >
                          {pwRules.map((r) => {
                            const ok = r.test(formData.password);
                            return (
                                <li
                                    key={r.label}
                                    className={`flex items-center gap-1.5 transition-colors ${
                                        ok ? 'text-u-brand' : 'text-u-mute'
                                    }`}
                                >
                            <span
                                className={`flex size-3.5 items-center justify-center rounded-full transition-colors ${
                                    ok ? 'bg-u-brand text-white' : 'ring-1 ring-u-rule'
                                }`}
                            >
                              {ok && <Check size={8.5} strokeWidth={3.5} />}
                            </span>
                                  {r.label}
                                </li>
                            );
                          })}
                        </ul>
                      </motion.div>

                      <motion.div variants={item}>
                        <label className="flex cursor-pointer items-start gap-2.5 text-[13.5px] leading-snug text-u-ink-2">
                          <input
                              type="checkbox"
                              checked={agree}
                              onChange={(e) => setAgree(e.target.checked)}
                              className="mt-0.5 size-4 shrink-0 rounded accent-[#4a5cf6]"
                          />
                          <span>
                        I agree to the{' '}
                            <Link
                                to="/terms"
                                className="font-semibold text-u-ink underline decoration-u-rule underline-offset-2 hover:decoration-u-brand"
                            >
                          Terms
                        </Link>{' '}
                            and{' '}
                            <Link
                                to="/privacy"
                                className="font-semibold text-u-ink underline decoration-u-rule underline-offset-2 hover:decoration-u-brand"
                            >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                        </label>
                      </motion.div>

                      <motion.div variants={item} className="pt-0.5">
                        <motion.button
                            type="submit"
                            disabled={loading}
                            whileTap={{ scale: 0.98 }}
                            className="group flex h-11 w-full items-center justify-center gap-2 rounded-full bg-u-ink font-manrope text-[14.5px] font-bold text-white transition-colors duration-200 hover:bg-u-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-u-brand disabled:cursor-wait disabled:opacity-80"
                        >
                          {loading ? (
                              <Loader2 size={17} className="animate-spin" aria-label="Creating account" />
                          ) : (
                              <>
                                Create account
                                <ArrowRight
                                    size={16}
                                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                                />
                              </>
                          )}
                        </motion.button>
                      </motion.div>

                      <motion.p variants={item} className="pt-0.5 text-center text-[14px] text-u-ink-2">
                        Already have an account?{' '}
                        <Link to="/login" className="font-semibold text-u-brand hover:underline">
                          Sign in
                        </Link>
                      </motion.p>
                    </motion.form>
                )}
              </div>
            </main>

            <footer className="flex shrink-0 flex-wrap gap-x-5 gap-y-1 pb-5 text-[12.5px] text-u-mute">
              <span>© {new Date().getFullYear()} UniVerse</span>
              <Link to="/terms" className="hover:text-u-ink">
                Terms
              </Link>
              <Link to="/privacy" className="hover:text-u-ink">
                Privacy
              </Link>
              <a href="mailto:hello@universe.app" className="hover:text-u-ink">
                Help
              </a>
            </footer>
          </div>

          {/* Brand side */}
          <aside className="relative hidden overflow-hidden bg-u-brand p-3 lg:block">
            <div
                className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]"
                aria-hidden="true"
            />
            <div className="relative flex h-full items-center px-10 xl:px-16">
              <div className="w-full max-w-[450px]">
                <p className="font-manrope text-[12.5px] font-bold uppercase tracking-[0.14em] text-u-lavender">
                  Getting started
                </p>
                <h2 className="mt-3 max-w-[16ch] font-manrope text-[32px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white xl:text-[38px]">
                  Three steps to a calmer semester.
                </h2>
                <ol className="relative mt-8 space-y-5">
                <span
                    className="absolute bottom-3 left-[18px] top-3 w-px bg-white/20"
                    aria-hidden="true"
                />
                  {onboardingSteps.map((s, i) => (
                      <motion.li
                          key={s.t}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, ease, delay: 0.3 + i * 0.1 }}
                          className="relative flex gap-4"
                      >
                    <span className="relative flex size-9.5 shrink-0 items-center justify-center rounded-full bg-white text-u-brand">
                      <s.icon size={17} />
                    </span>
                        <div className="pt-0.5">
                          <p className="font-manrope text-[16px] font-bold text-white">{s.t}</p>
                          <p className="mt-0.5 max-w-[36ch] text-[13.5px] leading-snug text-white/70">
                            {s.b}
                          </p>
                        </div>
                      </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </aside>
        </div>
      </MotionConfig>
  );
};

export default Register;