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
            </div>
            <div>
                <SignOutButton />
            </div>
        </main>
    )
}