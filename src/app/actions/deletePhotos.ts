"use server";

import { createServerClient } from "@supabase/ssr";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

function extractFilePath(url: FormDataEntryValue ) {
  const parts = url.toString().split("/user_uploads/");
  if (parts.length < 2) {
    console.error("Invalid URL format");
    return "";
  }
  let filePath = parts[1];
  if (filePath.includes("?")) {
    filePath = filePath.split("?")[0];
  }
  return "user_uploads/" + filePath;
}

export async function deletePhoto(formData: FormData) : Promise<void> {
  const src = formData.get("photoPath");
  const filePath = extractFilePath(src!);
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
  console.log({ filePath });
  const { error } = await supabase.storage.from("photos").remove([filePath]);
  console.log({ error });
  if (error) {
    // return { success: false, error: error?.message };
    return
  }
  revalidatePath("/Photos");
  revalidatePath("/Favorites");

  // return { success: true , error: null};
  return 
}
