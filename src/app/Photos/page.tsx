import PhotoGrid from "@/components/myui/PhotoGrid";
import PhotoUploader from "@/components/myui/PhotoUploader";
import SignOutButton from "@/components/myui/SignOutButton";

export default function Photos() {
    return (
        <main>
            <div>
                <div>
                    <h1>Photos</h1>
                </div>
                <PhotoUploader />
                <PhotoGrid/>
            </div>
            <div>
                <SignOutButton />
            </div>
        </main>
    )
}