import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getURL } from '@/lib/utils';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  // if "next" is in search params, use it as the redirect URL
  const next = searchParams.get('next') ?? '/dashboard';
  const baseUrl = getURL();

  if (code) {
    const supabase = createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      // Ensure 'next' starts with a slash if it's a relative path
      const redirectPath = next.startsWith('/') ? next : `/${next}`;
      return NextResponse.redirect(`${baseUrl.replace(/\/$/, '')}${redirectPath}`);
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${baseUrl.replace(/\/$/, '')}/login?error=Could not authenticate user`);
}
