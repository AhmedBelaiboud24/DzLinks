import { Head } from '@inertiajs/react'

interface Link {
    id: number
    title: string
    url: string
}

interface ProfileProps {
    profile: {
        fullName: string
        links: Link[]
    }
}

export default function Show({ profile }: ProfileProps) {
    const { fullName, links } = profile
    const initial = fullName.charAt(0).toUpperCase()

    return (
        <>
            <Head title={`${fullName} - Links`} />

            <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 text-white">

                {/* Main Card / Container */}
                <div className="w-full max-w-md flex flex-col items-center space-y-8">

                    {/* Avatar & Name */}
                    <div className="flex flex-col items-center space-y-4">
                        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl ring-4 ring-white/30">
                            <span className="text-4xl font-bold text-indigo-600 select-none">
                                {initial}
                            </span>
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight text-center drop-shadow-md">
                            @{fullName}
                        </h1>
                    </div>

                    {/* Links List */}
                    <div className="w-full space-y-4">
                        {links.length > 0 ? (
                            links.map((link) => (
                                <a
                                    key={link.id}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full bg-white/90 hover:bg-white text-gray-900 font-medium py-4 px-6 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-center backdrop-blur-sm"
                                >
                                    {link.title}
                                </a>
                            ))
                        ) : (
                            <div className="text-center bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                                <p className="text-white/80 font-medium">
                                    Aucun lien public pour le moment.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <footer className="mt-12 text-sm font-medium text-white/60">
                        Propulsé par <span className="font-bold text-white">DzLinks</span>
                    </footer>

                </div>
            </div>
        </>
    )
}
