import { fail, redirect } from '@sveltejs/kit'
import type { Actions, PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ locals: { supabase, safeGetSession } }) => {
  const { session } = await safeGetSession()

  if (!session) {
    redirect(303, '/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select(`first_name, last_name`)
    .eq('id', session.user.id)
    .single()

  return { session, profile }
}

export const actions: Actions = {
  update: async ({ request, locals: { supabase, safeGetSession } }) => {
    const formData = await request.formData()
    const first_name = formData.get('first_name') as string
    const last_name = formData.get('last_name') as string

    const { session } = await safeGetSession()

    const { error } = await supabase.from('profiles').upsert({
      id: session?.user.id,
      first_name,
      last_name,
      email: session?.user.email,
      updated_at: new Date(),
    })

    console.log(error)

    if (error) {
      return fail(500, {
        first_name,
        last_name,
      })
    }

    return {
      first_name,
      last_name,
    }
  },
  signout: async ({ locals: { supabase, safeGetSession } }) => {
    const { session } = await safeGetSession()
    if (session) {
      await supabase.auth.signOut()
      redirect(303, '/')
    }
  },
}