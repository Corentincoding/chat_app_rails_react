import { useForm } from "react-hook-form";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserService from "../../services/UserService";
import { getErrorMessage } from "../../utils/errorMessages"

export interface LoginValue {
  email: string,
  password: string
}

export default function SignInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValue>();

  const navigate = useNavigate();
  const userService = new UserService();
  const [loginFailed, setLoginFailed] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const onSubmit = async (data: LoginValue) => {
    const response = await userService.login(data);
    if (response.status === 200) {
      navigate("/");
    } else {
      const errorCode = response
      const errorMessage = getErrorMessage(errorCode);
      setErrorMessage(errorMessage)
      setLoginFailed(true);
    }
  }

 return (
    <div className="flex min-h-screen flex-col justify-center items-center bg-gray-50 px-6 py-12">
      <div className="w-full max-w-sm">
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-8">
          Connexion
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-xl shadow-md">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-900">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Email"
              {...register("email", { required: "Email est requis" })}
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
              {...register("password", { required: "Mot de passe est requis" })}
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
              Connexion
            </button>
          </div>
        </form>

        {loginFailed && (
          <div className="mt-4 text-center text-red-600 font-semibold">
            <p>❌ {errorMessage}</p>
          </div>
        )}
      </div>
    </div>
  );

}
