import type { HttpContext } from '@adonisjs/core/http'
import vine from '@vinejs/vine'


export default class LinksController {
    async index({ auth, inertia }: HttpContext) {
        const user = auth.user!
        await user.load('links')
        return inertia.render('Links/Index', {
            links: user.links
        })
    }

    async store({ request, auth, response }: HttpContext) {
        const playload = await vine.validate({
            schema: vine.object({
                title: vine.string().trim().minLength(2),
                url: vine.string().url()
            }),
            data: request.all()
        })
        await auth.user!.related('links').create(playload)
        return response.redirect().back()
    }

    async destroy({ params, auth, response }: HttpContext) {
        const link = await auth.user!.related('links').query().where('id', params.id).firstOrFail()
        await link.delete()
        return response.redirect().back()
    }
}