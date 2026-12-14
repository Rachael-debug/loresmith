import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginRequest } from '../api/auth';
import { useAuth } from '../auth/AuthContext';
import { IconEye, IconEyeClosed, IconSword } from '@tabler/icons-react';
import Input from '../components/ui/input';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const [viewPassword, setViewPassword] = useState(false)

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const data = await loginRequest(email, password);
            login(data.token, data.user);
            navigate('/dashboard'); // wherever your logged-in landing page is
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <main className="grid grid-cols-1 md:grid-cols-2 max-h-screen">
                <div className="h-screen overflow-y-auto">
                    <div className="flex sticky top-0  items-center gap-2 px-8 pt-4 pb-6 bg-shell-bg border-b border-shell-border">
                        <div className="flex h-6.5 w-6.5 items-center justify-center border border-white/10 text-white/50">
                            <IconSword size={15} />
                        </div>
                        <h1 className="text-sm font-shell-display ">Loresmith</h1>
                    </div>

                    <div className="flex flex-col items-center justify-center p-8 bg-shell-bg">
                        <h1 className="text-xl font-shell-display">Every world needs a keeper</h1>
                        <p className="text-shell-text-secondary font-shell-subbody italic mb-8">...and you are the chosen one</p>
                        <hr className="w-full border-border mb-8" />
                        <form onSubmit={handleSubmit} className='w-full flex flex-col gap-6 p-3'>
                            <h1 className="text-lg font-shell-display mb-4">Welcome back</h1>
                            {error && <p style={{ color: 'red' }}>{error}</p>}
                            <Input
                                label='Email'
                                type="email"
                                placeholder="Email"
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
                            <button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Logging in...' : 'Log In'}
                            </button>
                            <p className="text-sm text-center font-shell-subbody ">
                                New to Loresmith? <a href="/signup" className="text-blue-500 hover:underline">Create an account</a>
                            </p>
                        </form>
                    </div>
                </div>
                <div>
                    <img src="/map.jpg" alt="map" className="w-full h-40 md:h-screen object-cover rounded-l-3xl" />
                </div>
            </main>


        </>
    );
}