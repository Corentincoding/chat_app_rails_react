import { useForm } from "react-hook-form";
import UserService from "../../services/UserService";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getErrorMessage } from "../../utils/errorMessages"

interface RegisterValue {
  username: string;
  email: string;
  password: string;
}

export default function SignUpForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterValue>();
  const [registerFailed, setRegisterFailed] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const userService = new UserService()

  const onSubmit = async (data: RegisterValue) => {
  try {
    const response = await userService.register(data); // retourne accessToken ou lève une erreur
    navigate("/"); // succès
  } catch (err: any) {
    const errorCode = err.response?.data?.error_code || "unexpected_error";
    const errorMessage = getErrorMessage(errorCode);
    setErrorMessage(errorMessage);
    setRegisterFailed(true);
  }
};


  return (
    <div className="flex min-h-screen flex-col justify-center items-center bg-gray-50 px-6 py-12">
      <div className="w-full max-w-sm">
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-8">
          Créer un compte
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-xl shadow-md">
          {/* Username */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-900">
              Nom d'utilisateur
            </label>
            <input
              id="username"
              type="text"
              placeholder="Nom d'utilisateur"
              {...register("username", { required: "Nom d'utilisateur requis" })}
              className="block w-full mt-2 rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
            {errors.username && (
              <p className="text-sm text-red-500 mt-1">{errors.username.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-900">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Email"
              {...register("email", { required: "Email requis" })}
              className="block w-full mt-2 rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-900">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              placeholder="Mot de passe"
              {...register("password", { required: "Mot de passe requis" })}
              className="block w-full mt-2 rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>
            )}
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              className="custom-button font-semibold rounded-md shadow-md"
            >
              S'inscrire
            </button>
          </div>
        </form>

        {registerFailed && (
          <div className="mt-4 text-center text-red-600 font-semibold">
            <p>❌ {errorMessage}</p>
          </div>
        )}
      </div>
    </div>
  );
}
