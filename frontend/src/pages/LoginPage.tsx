import LoginForm from "../components/form/SignInForm"

export default function LoginPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-80">
        <h1 className="text-2xl font-bold mb-4 text-center">Connexion</h1>
        <LoginForm />
      </div>
    </div>
  );
}
