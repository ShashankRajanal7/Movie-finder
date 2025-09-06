import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://aofeqmnsvoftuzvselna.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY  // use Vite env variable
export const supabase = createClient(supabaseUrl, supabaseKey)
