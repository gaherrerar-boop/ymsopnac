import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = 'https://vitpurzrdraviixdvbdo.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZpdHB1cnpyZHJhdmlpeGR2YmRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3MTg0NTEsImV4cCI6MjA5MjI5NDQ1MX0.ccH0OUjCGgv9CPk8MYjd6yOi53v4Jo6LyLzMuMuE7n8'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

window.sb = supabase
