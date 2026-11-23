import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Gauge, Loader2, Smartphone } from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';
import api from '../api/axios';
import logo from '/logo.svg'
import { ease, item, stagger } from '../components/ui.tsx';

const queueRows = [
    { t: 'Problem set 6', c: 'MATH 201', s: 92, hot: true },
    { t: 'Midterm review sheet', c: 'PHYS 110', s: 88, hot: true },
    { t: 'BST assignment', c: 'CS 220', s: 74 },
];

const inputCls = (invalid) =>
    `h-11 w-full rounded-xl bg-white px-3.5 text-[14.5px] text-u-ink ring-1 transition-[box-shadow,background-color] duration-200 placeholder:text-u-mute/70 focus:outline-none focus:ring-2 ${
        invalid
            ? 'ring-[#e8a593] focus:ring-u-coral'
            : 'ring-u-rule hover:ring-u-ink/25 focus:ring-u-brand'
    }`;

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [requiresTwoFactor, setRequiresTwoFactor] = useState(false);
    const [tempUserId, setTempUserId] = useState(null);
    const [twoFactorCode, setTwoFactorCode] = useState('');
    const inputsRef = useRef([]);
    const [codeDigits, setCodeDigits] = useState(new Array(6).fill(''));

    const navigate = useNavigate();

    const handleDigitChange = (e, idx) => {
        const val = e.target.value.replace(/\D/g, '').slice(-1);
        const next = [...codeDigits];
        next[idx] = val;
        setCodeDigits(next);
        setTwoFactorCode(next.join(''));
        if (val && idx < 5) inputsRef.current[idx + 1]?.focus();
    };

    const handleKeyDown = (e, idx) => {
        if (e.key === 'Backspace') {
            if (codeDigits[idx]) {
                const next = [...codeDigits];
                next[idx] = '';
                setCodeDigits(next);
                setTwoFactorCode(next.join(''));
            } else if (idx > 0) {
                inputsRef.current[idx - 1]?.focus();
                const next = [...codeDigits];
                next[idx - 1] = '';
                setCodeDigits(next);
                setTwoFactorCode(next.join(''));
            }
        } else if (e.key === 'ArrowLeft' && idx > 0) {
            inputsRef.current[idx - 1]?.focus();
        } else if (e.key === 'ArrowRight' && idx < 5) {
            inputsRef.current[idx + 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasted = (e.clipboardData || window.clipboardData)
            .getData('text')
            .replace(/\D/g, '')
            .slice(0, 6);
        if (!pasted) return;
        const digits = pasted.split('');
        const next = [...codeDigits];
        for (let i = 0; i < digits.length; i++) next[i] = digits[i];
        setCodeDigits(next);
        setTwoFactorCode(next.join(''));
        const focusIndex = Math.min(digits.length, 5);
        inputsRef.current[focusIndex]?.focus();
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await api.post('/auth/login', { email, password });

            if (res.data.requiresTwoFactor) {
                setTempUserId(res.data.userId);
                setRequiresTwoFactor(true);
                setLoading(false);
                return;
            }

            localStorage.setItem('token', res.data.token);
            navigate('/app');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const handleTwoFactorSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await api.post('/auth/login/2fa', {
                userId: tempUserId,
                token: twoFactorCode,
            });

            localStorage.setItem('token', res.data.token);
            navigate('/app');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid 2FA code.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSuccess = async (credentialResponse) => {
        setLoading(true);
        setError('');
        try {
            const res = await api.post('/auth/google', {
                token: credentialResponse.credential,
            });

            localStorage.setItem('token', res.data.token);
            navigate('/app');
        } catch (err) {
            setError(err.response?.data?.message || 'Google Login failed');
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
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        role="alert"
                                        initial={{ opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.2, ease }}
                                        className="mb-4 flex items-center gap-2 rounded-xl border border-[#e8a593] bg-[#fdf2ef] px-3.5 py-2.5 text-[13px] text-[#b23f1e]"
                                    >
                                        <span>⚠️</span>
                                        <span>{error}</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {!requiresTwoFactor ? (
                                <motion.form
                                    variants={stagger}
                                    initial="hidden"
                                    animate="show"
                                    onSubmit={handleLogin}
                                    className="space-y-4"
                                >
                                    <motion.div variants={item}>
                                        <h1 className="font-manrope text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-[40px]">
                                            Welcome back.
                                        </h1>
                                        <p className="mt-1.5 text-[15px] text-u-ink-2">
                                            Sign in to pick up where you left off.
                                        </p>
                                    </motion.div>

                                    <motion.div variants={item}>
                                        <label
                                            htmlFor="login-email"
                                            className="mb-1.5 block text-[13.5px] font-semibold text-u-ink"
                                        >
                                            Email
                                        </label>
                                        <input
                                            id="login-email"
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            autoComplete="email"
                                            placeholder="you@university.edu"
                                            required
                                            className={inputCls(false)}
                                        />
                                    </motion.div>

                                    <motion.div variants={item}>
                                        <div className="mb-1.5 flex items-baseline justify-between">
                                            <label
                                                htmlFor="login-password"
                                                className="text-[13.5px] font-semibold text-u-ink"
                                            >
                                                Password
                                            </label>
                                            <Link
                                                to="/forgot-password"
                                                className="text-[13px] font-semibold text-u-brand hover:underline"
                                            >
                                                Forgot password?
                                            </Link>
                                        </div>
                                        <div className="relative">
                                            <input
                                                id="login-password"
                                                type={showPassword ? 'text' : 'password'}
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                autoComplete="current-password"
                                                placeholder="Enter your password"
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
                                    </motion.div>

                                    <motion.div variants={item} className="pt-0.5">
                                        <motion.button
                                            type="submit"
                                            disabled={loading}
                                            whileTap={{ scale: 0.98 }}
                                            className="group flex h-11 w-full items-center justify-center gap-2 rounded-full bg-u-ink font-manrope text-[14.5px] font-bold text-white transition-colors duration-200 hover:bg-u-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-u-brand disabled:cursor-wait disabled:opacity-80"
                                        >
                                            {loading ? (
                                                <Loader2 size={17} className="animate-spin" aria-label="Signing in" />
                                            ) : (
                                                <>
                                                    Sign in
                                                    <ArrowRight
                                                        size={16}
                                                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                                                    />
                                                </>
                                            )}
                                        </motion.button>
                                    </motion.div>

                                    <motion.div variants={item} className="relative flex items-center justify-center">
                                        <div className="w-full border-t border-u-rule" />
                                        <span className="bg-u-canvas px-3 text-[11px] font-semibold uppercase tracking-widest text-u-mute">
                      Or
                    </span>
                                        <div className="w-full border-t border-u-rule" />
                                    </motion.div>

                                    <motion.div variants={item} className="flex w-full justify-center">
                                        <GoogleLogin
                                            onSuccess={handleGoogleSuccess}
                                            onError={() => setError('Google Login Failed. Please try again.')}
                                            theme="outline"
                                            size="large"
                                            width="420"
                                            text="continue_with"
                                        />
                                    </motion.div>

                                    <motion.p variants={item} className="pt-1 text-center text-[14px] text-u-ink-2">
                                        New to UniVerse?{' '}
                                        <Link to="/register" className="font-semibold text-u-brand hover:underline">
                                            Create an account
                                        </Link>
                                    </motion.p>
                                </motion.form>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.25, ease }}
                                >
                                    <div className="mx-auto mb-3.5 flex size-12 items-center justify-center rounded-full bg-u-brand-soft">
                                        <Smartphone className="h-5 w-5 text-u-brand" />
                                    </div>
                                    <h2 className="text-center font-manrope text-[26px] font-extrabold tracking-[-0.025em] text-u-ink">
                                        Two-factor authentication
                                    </h2>
                                    <p className="mt-1.5 mb-6 text-center text-[14px] text-u-ink-2">
                                        Enter the 6-digit code from your authenticator app to continue.
                                    </p>

                                    <form onSubmit={handleTwoFactorSubmit} className="space-y-4">
                                        <div className="flex items-center justify-center gap-2">
                                            {Array.from({ length: 6 }).map((_, i) => (
                                                <input
                                                    key={i}
                                                    ref={(el) => (inputsRef.current[i] = el)}
                                                    type="text"
                                                    inputMode="numeric"
                                                    maxLength={1}
                                                    value={codeDigits[i]}
                                                    onChange={(e) => handleDigitChange(e, i)}
                                                    onKeyDown={(e) => handleKeyDown(e, i)}
                                                    onPaste={handlePaste}
                                                    className="h-12 w-12 rounded-xl bg-white text-center font-mono text-lg text-u-ink ring-1 ring-u-rule transition-[box-shadow] focus:outline-none focus:ring-2 focus:ring-u-brand"
                                                    aria-label={`Digit ${i + 1}`}
                                                />
                                            ))}
                                        </div>

                                        <motion.button
                                            type="submit"
                                            disabled={loading || twoFactorCode.length !== 6}
                                            whileTap={{ scale: 0.98 }}
                                            className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-u-ink font-manrope text-[14.5px] font-bold text-white transition-colors duration-200 hover:bg-u-brand disabled:cursor-not-allowed disabled:opacity-70"
                                        >
                                            {loading ? (
                                                <Loader2 size={17} className="animate-spin" aria-label="Verifying" />
                                            ) : (
                                                'Verify & Log In'
                                            )}
                                        </motion.button>

                                        <div className="text-center">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setRequiresTwoFactor(false);
                                                    setCodeDigits(new Array(6).fill(''));
                                                    setTwoFactorCode('');
                                                    setError('');
                                                }}
                                                className="text-[13.5px] font-medium text-u-ink-2 transition-colors hover:text-u-brand"
                                            >
                                                Back to login
                                            </button>
                                        </div>
                                    </form>
                                </motion.div>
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
                                Waiting for you
                            </p>
                            <h2 className="mt-3 max-w-[16ch] font-manrope text-[32px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white xl:text-[38px]">
                                Your queue is already sorted.
                            </h2>
                            <div className="mt-8 overflow-hidden rounded-2xl bg-white font-inter text-u-ink shadow-[0_28px_56px_-22px_rgb(10_12_40/0.6)]">
                                <div className="flex items-center justify-between border-b border-u-rule px-4 py-3">
                  <span className="flex items-center gap-2 text-[13px] font-semibold">
                    <Gauge size={14} className="text-u-brand" /> Today
                  </span>
                                    <span className="text-[11.5px] text-u-mute">Sorted by impact</span>
                                </div>
                                {queueRows.map((r, i) => (
                                    <motion.div
                                        key={r.t}
                                        initial={{ opacity: 0, x: 12 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.4, ease, delay: 0.35 + i * 0.1 }}
                                        className="flex items-center gap-3 border-b border-u-rule px-4 py-3 text-[13px] last:border-0"
                                    >
                                        <span className="size-[15px] shrink-0 rounded-full border-[1.5px] border-[#c4c6d6]" />
                                        <span className="flex-1 truncate font-medium">{r.t}</span>
                                        <span className="hidden text-[12px] text-u-mute sm:inline">{r.c}</span>
                                        <span
                                            className={`w-8 rounded-md bg-u-sunk py-0.5 text-center text-[12px] font-bold tabular-nums ${
                                                r.hot ? 'text-[#b23f1e]' : 'text-u-brand'
                                            }`}
                                        >
                      {r.s}
                    </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </MotionConfig>
    );
};

export default Login;