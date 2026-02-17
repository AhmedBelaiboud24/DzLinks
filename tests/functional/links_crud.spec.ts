import { test } from '@japa/runner'
import User from '#models/user'

test.group('Links CRUD', () => {

    // Nettoyage : On supprime les users de test après chaque test si besoin
    // (SQLite le gère souvent via les transactions, mais c'est une sécurité)

    test('un utilisateur connecté peut voir la liste des liens', async ({ client }) => {
        // 1. On crée un faux utilisateur
        const user = await User.create({
            fullName: 'Test User',
            email: 'test@example.com',
            password: 'password123',
        })

        // 2. On simule la connexion et l'accès à la page
        const response = await client.get('/links').loginAs(user)

        // 3. On vérifie que ça marche (Status 200)
        response.assertStatus(200)
    })

    test('un utilisateur peut ajouter un lien valide', async ({ client }) => {
        const user = await User.findByOrFail('email', 'test@example.com')

        const response = await client.post('/links').withCsrfToken().loginAs(user).form({
            title: 'Mon Portfolio',
            url: 'https://mon-portfolio.com'
        })

        // On doit être redirigé vers la page précédente
        response.assertRedirectsTo('back')

        // On vérifie que le lien est bien dans la base de données
        const response2 = await client.get('/links').loginAs(user)
        response2.assertInertiaPropsContains({
            links: (links: any[]) => links.some(l => l.title === 'Mon Portfolio')
        })
    })

    test('le validateur bloque un lien invalide', async ({ client }) => {
        const user = await User.findByOrFail('email', 'test@example.com')

        const response = await client.post('/links').withCsrfToken().loginAs(user).form({
            title: '', // TITRE VIDE (Interdit)
            url: 'pas-une-url' // URL INVALIDE
        })

        // Le serveur ne doit pas rediriger "back" simplement, il doit renvoyer des erreurs de session
        response.assertHasValidationError('title')
        response.assertHasValidationError('url')
    })
})