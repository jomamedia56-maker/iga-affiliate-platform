
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://fxqcgpfzvudzueuplomx.supabase.co'

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_jvg6O_ICphV5Nc_WNiZ48w_fu92ABGf'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
)
