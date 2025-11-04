# frozen_string_literal: true

class Users::SessionsController < Devise::SessionsController
  include ActionController::Cookies
  respond_to :json

  def create
    email = params[:user][:email]
    password = params[:user][:password]
    user = User.find_by(email: email)

    if user.nil?
      render json: { error_code: "user_not_found" }, status: :unauthorized
    elsif !user.valid_password?(password)
      render json: { error_code: "invalid_password" }, status: :unauthorized
    else
      token = JsonWebToken.encode({ sub: user.id, email: user.email, username: user.username })
      refresh_token = SecureRandom.hex(64)
      user.update!(refresh_token: refresh_token, online: true)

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

      render json: { accessToken: token }, status: :ok
    end
  end

  def respond_to_on_destroy
    refresh_token = cookies[:refresh_token]
    user = User.find_by(refresh_token: refresh_token)

    if user
      cookies.delete(:refresh_token)
      user.update!(refresh_token: nil, online: false)
      ActionCable.server.broadcast("presence_channel", {
        user_id: user.id,
        email: user.email,
        username: user.username,
        status: "offline"
      })
      render json: { status: 200, message: 'Logged out successfully.' }, status: :ok
    else
      render json: { status: 401, message: "Couldn't find an active session." }, status: :unauthorized
    end
  end

end
