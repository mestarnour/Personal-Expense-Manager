import { Link, Head } from "@inertiajs/react";

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome" />
            <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white">
                {/* Barre supérieure - contient uniquement un lien vers Dashboard si l'utilisateur est connecté */}
                <div className="absolute top-0 right-0 p-6 text-end">
                    {auth.user && (
                        <Link
                            href={route("dashboard")}
                            className="font-semibold text-white hover:text-gray-300 transition duration-300"
                        >
                            Dashboard
                        </Link>
                    )}
                </div>

                {/* Contenu principal */}
                <div className="text-center">
                    <h1 className="text-5xl font-extrabold drop-shadow-md">
                        Bienvenue dans votre Gestionnaire de Dépenses
                    </h1>
                    <p className="mt-4 text-lg font-light">
                        Planifiez, suivez et maîtrisez vos finances en toute simplicité.
                    </p>

                    {/* Boutons d'action : Connexion ou Inscription seulement si l'utilisateur est déconnecté */}
                    <div className="mt-8 space-x-4">
                        {!auth.user && (
                            <>
                                <Link
                                    href={route("login")}
                                    className="px-6 py-3 bg-white text-indigo-700 rounded-full shadow-lg font-medium hover:bg-gray-100 transition duration-300"
                                >
                                    Connexion
                                </Link>
                                <Link
                                    href={route("register")}
                                    className="px-6 py-3 bg-purple-600 text-white rounded-full shadow-lg font-medium hover:bg-purple-700 transition duration-300"
                                >
                                    Inscription
                                </Link>
                            </>
                        )}
                    </div>
                </div>

                {/* Bas de page */}
                <div className="absolute bottom-4 text-sm text-gray-300">
                    &copy; {new Date().getFullYear()} Gestion de Dépenses - Tous droits réservés.
                </div>
            </div>
        </>
    );
}
