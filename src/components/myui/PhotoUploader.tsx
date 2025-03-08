"use client";

import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { ChangeEvent, SyntheticEvent, useState } from "react";

type Props = {};
export default function PhotoUploader({}: Props) {
  const [uploading, setUploading] = useState(false);
  const router = useRouter()
  async function handlefileupload(event: ChangeEvent<HTMLInputElement>) {
    try {
      setUploading(true);
      const file = event.target.files![0];
      const fileExt = file.name.split(".").pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        throw new Error("User not authenticated for photo upload!");
      }
      const filePath = `user_uploads/${user.id}/${fileName}`;
      const { error } = await supabase.storage
        .from("photos")
        .upload(filePath, file);

      if (error) {
        throw error;
      }
      await fetch('/api/revalidate', {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({path: '/Photos'})
      })
      router.refresh()
    } catch (err) {
      console.log(err);
    } finally {
      setUploading(false);
    }
  }
  return (
    <label htmlFor="photo-upload">
      {uploading ? "Uploading..." : "Upload Photo"}
      <input
        type="file"
        id="photo-upload"
        onChange={(e) => handlefileupload(e)}
        disabled={uploading}
        className="hidden"
      />
    </label>
  );
}
