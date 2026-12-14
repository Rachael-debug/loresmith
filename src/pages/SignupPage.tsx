import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginRequest, signupRequest } from '../api/auth';
import { useAuth } from '../auth/AuthContext';
import { IconEye, IconEyeCancel, IconEyeClosed } from '@tabler/icons-react';
import Input from '../components/ui/input';

export default function SignupPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const [viewPassword, setViewPassword] = useState(false);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            await signupRequest(email, password);

            const data = await loginRequest(email, password);
            login(data.token, data.user);
            navigate('/dashboard');

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className='w-full flex flex-col gap-6 p-3 '>
            <h1 className="text-lg font-shell-display mb-4">Create Your Account</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <Input
                label="Email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <div className='relative flex'>
                <Input
                    label="Password"
                    type={viewPassword ? "text" : "password"}
                    placeholder="Create a password minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                // className='w-full'
                />
                <IconEyeClosed width={18} className={`absolute top-8 right-2 ${viewPassword ? 'hidden' : ''}`} onClick={() => setViewPassword(!viewPassword)} />
                <IconEye width={18} className={`absolute top-8 right-2 ${!viewPassword ? 'hidden' : ''}`} onClick={() => setViewPassword(!viewPassword)} />
            </div>
            <button type="submit" disabled={isSubmitting} className=" border border-shell-border bg-white/5 hover:bg-white/10 px-4 py-2 text-shell-text font-shell-display">
                {isSubmitting ? 'Creating account...' : 'Sign Up'}
            </button>

            <p className="text-sm text-center font-shell-subbody ">
                Already have an account? <a href="/login" className="text-blue-500 hover:underline">Log in</a>
            </p>
        </form>
    );
}