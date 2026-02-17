import { Head, useForm, usePage, Link as InertiaLink } from '@inertiajs/react'
import { FormEventHandler } from 'react'

interface LinkItem {
    id: number
    title: string
    url: string
}

export default function LinksIndex({ links }: { links: LinkItem[] }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        url: '',
    })

    const submit: FormEventHandler = (e) => {
        e.preventDefault()
        post('/links', { onSuccess: () => reset() })
    }

    const authUser = usePage<any>().props.auth?.user

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
            <Head title="Tableau de bord" />

            {/* Navbar */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-30">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-600">
                                DzLinks
                            </span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <a
                                href={`/u/${authUser?.id || 1}`}
                                target="_blank"
                                className="hidden sm:inline-flex items-center px-3 py-1.5 border border-indigo-600 text-indigo-600 rounded-full text-sm font-medium hover:bg-indigo-50 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                Voir mon profil
                            </a>
                            <div className="flex items-center space-x-2 border-l pl-4 ml-4 border-gray-200">
                                <span className="text-sm font-medium text-gray-500 hidden sm:block">
                                    {authUser?.fullName || 'Utilisateur'}
                                </span>
                                <InertiaLink
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="p-2 text-gray-400 hover:text-red-600 transition-colors rounded-full hover:bg-red-50"
                                    title="Se déconnecter"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                    </svg>
                                </InertiaLink>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Colonne Gauche: Editeur */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Carte Ajout */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
                                <h3 className="text-lg font-bold text-gray-800">Ajouter un nouveau lien</h3>
                            </div>
                            <div className="p-6">
                                <form onSubmit={submit} className="space-y-4">
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Titre</label>
                                            <input
                                                type="text"
                                                value={data.title}
                                                onChange={(e) => setData('title', e.target.value)}
                                                className="block w-full rounded-lg border-gray-200 bg-gray-50 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 transition-all text-sm p-3"
                                                placeholder="Mon Portfolio"
                                            />
                                            {errors.title && <div className="text-red-500 text-xs mt-1 font-medium">{errors.title}</div>}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">URL</label>
                                            <input
                                                type="url"
                                                value={data.url}
                                                onChange={(e) => setData('url', e.target.value)}
                                                className="block w-full rounded-lg border-gray-200 bg-gray-50 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 transition-all text-sm p-3"
                                                placeholder="https://monsite.com"
                                            />
                                            {errors.url && <div className="text-red-500 text-xs mt-1 font-medium">{errors.url}</div>}
                                        </div>
                                    </div>
                                    <div className="pt-2">
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all"
                                        >
                                            {processing ? 'Ajout en cours...' : 'Ajouter le lien'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Liste des Liens */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-bold text-gray-800 px-1">Vos liens actifs</h3>

                            {links.length === 0 ? (
                                <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center">
                                    <div className="mx-auto h-12 w-12 text-gray-300">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                        </svg>
                                    </div>
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun lien</h3>
                                    <p className="mt-1 text-sm text-gray-500">Commencez par ajouter votre premier lien ci-dessus.</p>
                                </div>
                            ) : (
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100 overflow-hidden">
                                    {links.map((link) => (
                                        <div key={link.id} className="p-4 sm:px-6 hover:bg-gray-50 transition flex items-center justify-between group">
                                            <div className="flex items-center space-x-4 overflow-hidden">
                                                <div className="bg-gray-100 p-2 rounded-lg text-gray-400 group-hover:text-indigo-600 transition-colors cursor-move">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                                    </svg>
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-bold text-gray-900 truncate">{link.title}</p>
                                                    <a href={link.url} target="_blank" className="text-xs text-gray-500 hover:text-indigo-600 hover:underline truncate block">
                                                        {link.url}
                                                    </a>
                                                </div>
                                            </div>
                                            <div className="flex items-center pl-4">
                                                <InertiaLink
                                                    href={`/links/${link.id}`}
                                                    method="delete"
                                                    as="button"
                                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Supprimer"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </InertiaLink>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Colonne Droite: Preview (Mobile simulation) */}
                    <div className="hidden lg:block">
                        <div className="sticky top-24">
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 text-center">Aperçu en direct</h3>
                            <div className="border-[12px] border-gray-800 rounded-[3rem] h-[600px] w-[300px] mx-auto overflow-hidden shadow-2xl relative bg-white ring-4 ring-gray-900/10">
                                <div className="absolute top-0 w-full h-full">
                                    <iframe
                                        src={`/u/${authUser?.id || 1}`}
                                        className="w-full h-full border-0"
                                        title="Preview"
                                    />
                                </div>
                                {/* Notch */}
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-xl z-10"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}