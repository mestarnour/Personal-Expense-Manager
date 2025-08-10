import { useEffect } from 'react';
import { Link, Head } from '@inertiajs/react';
import Checkbox from '@/Components/Checkbox';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';


export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout>
            <Head title="Log in" />
            <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white">
                {/* Barre supérieure */}
                <div className="absolute top-0 right-0 p-6 text-end">
                    <Link
                        href={route('register')}
                        className="font-semibold text-white hover:text-gray-300 transition duration-300"
                    >
                        Register
                    </Link>
                </div>

                {/* Contenu principal */}
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold drop-shadow-md">Log in to your account</h1>
                    {status && (
                        <div className="mb-4 font-medium text-sm text-green-600">{status}</div>
                    )}

                    <form onSubmit={submit} className="mt-6 w-96 space-y-6">
                        <div>
                            <InputLabel htmlFor="email" value="Email" />
                            <TextInput
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className="mt-1 block w-full p-3 rounded-lg text-gray-900"
                                autoComplete="username"
                                isFocused={true}
                                onChange={(e) => setData('email', e.target.value)}
                            />
                            <InputError message={errors.email} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="password" value="Password" />
                            <TextInput
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className="mt-1 block w-full p-3 rounded-lg text-gray-900"
                                autoComplete="current-password"
                                onChange={(e) => setData('password', e.target.value)}
                            />
                            <InputError message={errors.password} className="mt-2" />
                        </div>

                        <div className="block mt-4">
                            <label className="flex items-center">
                                <Checkbox
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                />
                                <span className="ms-2 text-sm text-gray-200">Remember me</span>
                            </label>
                        </div>

                        <div className="flex items-center justify-center mt-4">
                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="underline text-sm text-gray-200 hover:text-gray-100 rounded-md"
                                >
                                    Forgot your password?
                                </Link>
                            )}

                            <PrimaryButton className="ms-4 w-full py-3 px-4 text-white rounded-lg bg-indigo-600 hover:bg-indigo-700 transition duration-300" disabled={processing}>
                                Log in
                            </PrimaryButton>
                        </div>
                    </form>
                </div>

                {/* Bas de page */}
                <div className="absolute bottom-4 text-sm text-gray-300">
                    &copy; {new Date().getFullYear()} Gestion de Dépenses - Tous droits réservés.
                </div>
            </div>
        </GuestLayout>
    );
}
