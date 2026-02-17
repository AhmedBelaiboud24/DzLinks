import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class ProfilesController {
    async show({ params, inertia }: HttpContext) {
        // 1. Check user existence
        const user = await User.query()
            .where('id', params.id)
            .preload('links', (query) => {
                // Optionnel: ordonner par date de création, etc
                query.orderBy('created_at', 'desc')
            })
            .first()

        // 2. Render 404 if not found
        if (!user) {
            return inertia.render('Errors/NotFound')
        }

        // 3. Render Profile/Show if found
        return inertia.render('Profile/Show', {
            profile: {
                fullName: user.fullName || 'Utilisateur sans nom',
                links: user.links.map((link) => ({
                    id: link.id,
                    title: link.title,
                    url: link.url,
                })),
            },
        })
    }
}
