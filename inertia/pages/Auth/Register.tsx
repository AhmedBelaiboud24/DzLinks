import { Head, Link, useForm } from '@inertiajs/react'
import { FormEvent } from 'react'

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        fullName: '',
        email: '',
        password: '',
    })

    function submit(e: FormEvent) {
        e.preventDefault()
        post('/register')
    }

    return (
        <>
            <Head title="Inscription" />
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8 bg-white/10 backdrop-blur-lg p-10 rounded-2xl shadow-2xl border border-white/20">
                    <div>
                        <h2 className="mt-2 text-center text-3xl font-extrabold text-white tracking-tight">
                            Rejoignez DzLinks
                        </h2>
                        <p className="mt-2 text-center text-sm text-indigo-200">
                            Créez votre page de liens unique en quelques secondes.
                        </p>
                    </div>
                    <form className="mt-8 space-y-6" onSubmit={submit}>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-white/90 mb-1">Nom complet</label>
                                <input
                                    type="text"
                                    value={data.fullName}
                                    onChange={(e) => setData('fullName', e.target.value)}
                                    className="appearance-none block w-full px-4 py-3 bg-white/20 border border-transparent rounded-lg placeholder-white/50 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white/30 transition duration-200 sm:text-sm"
                                    placeholder="John Doe"
                                />
                                {errors.fullName && <div className="text-pink-300 text-xs mt-1 font-medium">{errors.fullName}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-white/90 mb-1">Email</label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="appearance-none block w-full px-4 py-3 bg-white/20 border border-transparent rounded-lg placeholder-white/50 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white/30 transition duration-200 sm:text-sm"
                                    placeholder="john@example.com"
                                />
                                {errors.email && <div className="text-pink-300 text-xs mt-1 font-medium">{errors.email}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-white/90 mb-1">Mot de passe</label>
                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="appearance-none block w-full px-4 py-3 bg-white/20 border border-transparent rounded-lg placeholder-white/50 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white/30 transition duration-200 sm:text-sm"
                                    placeholder="••••••••"
                                />
                                {errors.password && <div className="text-pink-300 text-xs mt-1 font-medium">{errors.password}</div>}
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-indigo-900 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-indigo-600 focus:ring-white transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {processing ? 'Création en cours...' : "S'inscrire gratuitement"}
                            </button>
                        </div>

                        <div className="text-center">
                            <Link href="/login" className="text-sm font-medium text-indigo-200 hover:text-white transition-colors">
                                Déjà un compte ? <span className="underline decoration-pink-500 underline-offset-4">Se connecter</span>
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}