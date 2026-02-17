import { Head, Link } from '@inertiajs/react'

export default function NotFound() {
    return (
        <>
            <Head title="Page Introuvable - 404" />

            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800 p-6">
                <h1 className="text-9xl font-black text-gray-200 select-none drop-shadow-sm">404</h1>

                <div className="text-center space-y-4 -mt-16 bg-white p-8 rounded-2xl shadow-xl relative z-10 w-full max-w-md">
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-600">
                        Oups ! Page introuvable
                    </h2>
                    <p className="text-gray-500">
                        Désolé, la page que vous recherchez semble avoir disparu dans les limbes du web.
                    </p>

                    <div className="pt-4">
                        <Link
                            href="/"
                            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors shadow-lg shadow-indigo-500/30"
                        >
                            Retour à l'accueil
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}
