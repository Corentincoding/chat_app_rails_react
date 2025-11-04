# frozen_string_literal: true
class Users::RegistrationsController < Devise::RegistrationsController
  include ActionController::Cookies
  rate_limit to: 10, within: 3.minutes, only: :create
  before_action :configure_permitted_parameters
  respond_to :json

  # méthode de création de compte custom
  def create
    user = User.new(sign_up_params)

    if user.save
      access_token = JsonWebToken.encode({ sub: user.id, email: user.email, username: user.username })

      refresh_token = SecureRandom.hex(64)
      user.update!(refresh_token: refresh_token)

      cookies[:refresh_token] = {
        value: refresh_token,
        httponly: true,
        secure: Rails.env.production?,
        expires: 30.days.from_now,
        same_site: :strict
      }

      ActionCable.server.broadcast("presence_channel", {
        user_id: user.id,
        email: user.email,
        username: user.username,
        status: "online"
      })


      render json: { accessToken: access_token }, status: :created
    else
      # on mappe les erreurs de validation en error_code
      error_code = if user.errors.added?(:email, :taken)
                    "email_already_taken"
                  elsif user.errors.added?(:password, :too_short)
                    "weak_password"
                  elsif user.errors.any?
                    "invalid_fields"
                  end

      render json: { error_code: error_code || "unexpected_error" }, status: :unprocessable_entity
    end
  end

  private

  def sign_up_params
    params.require(:user).permit(:email, :password, :password_confirmation, :username)
  end

   protected

  def configure_permitted_parameters
    devise_parameter_sanitizer.permit(:sign_up, keys: [:username])
  end
end
