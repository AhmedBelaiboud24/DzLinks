/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'
import LinksController from '#controllers/links_controller'

const AuthController = () => import('#controllers/auth_controller')

router.group(() => {
    router.get('/links', [LinksController, 'index'])
    router.post('/links', [LinksController, 'store'])
    router.delete('/links/:id', [LinksController, 'destroy']).as('links.destroy')
}).use(middleware.auth())

const ProfilesController = () => import('#controllers/profiles_controller')

router.on('/').renderInertia('home')
router.get('/u/:id', [ProfilesController, 'show'])


// Inscription
router.get('/register', [AuthController, 'showRegister']).as('auth.register.show')
router.post('/register', [AuthController, 'register']).as('auth.register')

// Connexion
router.get('/login', [AuthController, 'showLogin']).as('auth.login.show')
router.post('/login', [AuthController, 'login']).as('auth.login')

// Déconnexion (nécessite d'être connecté, on peut le mettre ici ou dans le groupe auth)
router.post('/logout', [AuthController, 'logout']).as('auth.logout')