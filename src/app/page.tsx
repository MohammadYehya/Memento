import AuthForm from "@/components/myui/AuthForm";


export default function Home() {
  return (
    <main>
      <div>
        <h3 className="text-2xl">Welcome to Memento!</h3>
        <p>Sign in now!</p>
        <AuthForm/>
      </div>
    </main>
  );
}
