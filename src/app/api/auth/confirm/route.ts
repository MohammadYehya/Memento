import { createServerClient } from "@supabase/ssr";
import { EmailOtpType } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  //These variables are self set. Meaning they are set as search params in the href of the confirmation email on Supabase
  const token_hash = searchParams.get("token_hash");
  const next = searchParams.get('next');
  const type = searchParams.get("type") as EmailOtpType;

  //Setting CookieStore for saving cookies
  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name) {
          return cookieStore.get(name)?.value;
        },
        set(name, value, options) {
          cookieStore.set({ name, value, ...options });
        },
        remove(name, options) {
          cookieStore.set({ name, value: "", ...options });
        },
      },
    }
  );

  if (token_hash && type){
    const {error} = await supabase.auth.verifyOtp({
      type, token_hash
    })
    if(!error) return NextResponse.redirect(next!)
  }

  return NextResponse.redirect(new URL('/error', request.url))
}
