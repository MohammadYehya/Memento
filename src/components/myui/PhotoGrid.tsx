import { SupabaseClient, User } from "@supabase/supabase-js";
import Photo from "./Photo";
import { FileObject } from "@supabase/storage-js";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

async function fetchUserPhotos(
  user: User | null,
  supabaseServer: SupabaseClient
) {
  if (!user) return;

  // For supabase storage to work we need to make a bucket on Supabase
  // Since each photo is personal, we will make a private bucket
  // Make a general folder user_uploads
  // Then we need to add policies to be able to use this PRIVATE bucket through an authenticated user
  // Creating policies from Scratch
  // 1. SELECT, authenticated, ((bucket_id = 'photos'::text) AND (auth.uid() IS NOT NULL) AND (name ~~ (('user_uploads/'::text || auth.uid()) || '/%'::text)))
  // 2. INSERT, authenticated, ((bucket_id = 'photos'::text) AND (auth.uid() IS NOT NULL) AND (name ~~ (('user_uploads/'::text || auth.uid()) || '/%'::text)))
  // 3. DELETE, authenticated, ((bucket_id = 'photos'::text) AND ((name ~~ (('user_uploads/'::text || auth.uid()) || '/%'::text)) OR (name ~~ (('user_uploads/'::text || auth.uid()) || '/%/%::text'::text))))
  const folderPath = `user_uploads/${user.id}/`;
  const { data, error } = await supabaseServer.storage
    .from("photos")
    .list(folderPath);

  if (error) {
    console.error("Error fetching photos", error);
    return;
  }
  return data;
}

async function getPhotoUrls(
  photos: FileObject[],
  user: User | null,
  supabaseServer: SupabaseClient
) {
  return Promise.all(
    photos.map(async (photo) => {
      const { data, error } = await supabaseServer.storage
        .from("photos")
        .createSignedUrl(`user_uploads/${user?.id}/${photo.name}`, 60 * 60);
      if (error) {
        console.error("Error generating signed url", error);
        return null;
      }
      return { url: data.signedUrl, photoName: photo.name };
    })
  );
}

async function fetchFavoritePhotos(
  user: User | null,
  supabaseServer: SupabaseClient
) {
  // To store favorites we will create a relational table that stores if an image is favorited
  // In the sql editor we run this
  /* 
    create table favorites (
    id SERIAL primary key,
    user_id uuid references auth.users (id),
    photo_name varchar
  */
  // Then we set some policies
  /*
    create policy insert_favorite on favorites for insert with check (auth.uid() = user_id);
    create policy select_favorite on favorites for select using (auth.uid() = user_id);
    create policy delete_favorite on favorites for delete using (auth.uid() = user_id);
*/
  const { data, error } = await supabaseServer
    .from("favorites")
    .select("photo_name")
    .eq("user_id", user?.id);

  if (error) {
    console.error(`Error fetching favorites`, error);
    return [];
  }
  return data.map((favorite) => favorite.photo_name);
}

export default async function PhotoGrid({ favorites = false }) {
  const cookieStore = await cookies();

  const supabaseServer = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name) {
          return cookieStore.get(name)?.value;
        },
      },
    }
  );
  const {
    data: { user },
  } = await supabaseServer.auth.getUser();
  const photos = await fetchUserPhotos(user, supabaseServer);
  const photoObjects = await getPhotoUrls(photos!, user, supabaseServer);
  const favoritePhotoNames = await fetchFavoritePhotos(user, supabaseServer);
  const photosWithFavorites = photoObjects.map((photo) => ({
    ...photo,
    isFavorited: favoritePhotoNames.includes(photo?.photoName),
  }));
  const displayedPhotos = favorites
    ? photosWithFavorites.filter((photo) => photo.isFavorited)
    : photosWithFavorites;
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {displayedPhotos.map((photo) => (
        <Photo
          key={photo.photoName}
          src={photo.url!}
          alt={`Photo ${photo.photoName}`}
          width={200}
          height={200}
          photoName={photo.photoName!}
          isFavorited={photo.isFavorited}
        />
      ))}
    </div>
  );
}
