import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'
import vine from '@vinejs/vine'

export default class AuthController {
    // 1. Affiche la page d'inscription
    async showRegister({ inertia }: HttpContext) {
        return inertia.render('Auth/Register')
    }

    // 2. Traite l'inscription
    async register({ request, auth, response }: HttpContext) {
        // Validation des données
        const data = await request.validateUsing(
            vine.compile(
                vine.object({
                    fullName: vine.string().maxLength(100),
                    email: vine.string().email().unique(async (db, value) => {
                        const user = await db.from('users').where('email', value).first()
                        return !user
                    }),
                    password: vine.string().minLength(8),
                })
            )
        )

        // Création de l'utilisateur
        const user = await User.create(data)

        // Connexion automatique après inscription
        await auth.use('web').login(user)

        return response.redirect('/links')
    }

    // 3. Affiche la page de connexion
    async showLogin({ inertia }: HttpContext) {
        return inertia.render('Auth/Login')
    }

    // 4. Traite la connexion
    async login({ request, auth, response, session }: HttpContext) {
        const { email, password } = request.all()
        console.log('Tentative de connexion pour:', email)

        try {
            const user = await User.verifyCredentials(email, password)
            console.log('Credentials vérifiés pour user ID:', user.id)

            await auth.use('web').login(user)
            console.log('Login effectué, redirection vers /links')

            return response.redirect('/links')
        } catch (error) {
            console.error('Erreur de connexion:', error)
            session.flash('errors.auth', 'Email ou mot de passe incorrect')
            return response.redirect().back()
        }
    }

    // 5. Déconnexion
    async logout({ auth, response }: HttpContext) {
        await auth.use('web').logout()
        return response.redirect('/login')
    }
}