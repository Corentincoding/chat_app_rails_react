# frozen_string_literal: true

class Users::TokensController < ApplicationController

  include ActionController::Cookies
  include ActionController::Helpers

  respond_to :json

  def refresh
    refresh_token = cookies[:refresh_token]
    Rails.logger.info "DEBUG: refresh_token reçu => #{refresh_token}"

    return render json: { error: 'Missing refresh token' }, status: :unauthorized unless refresh_token

    user = User.find_by(refresh_token: refresh_token)
    Rails.logger.info "DEBUG: utilisateur trouvé => #{user&.email}"

    return render json: { error: 'Invalid refresh token' }, status: :unauthorized unless user

    jwt = JsonWebToken.encode({ sub: user.id, email: user.email, username: user.username })
    new_refresh_token = SecureRandom.hex(64)
    user.update!(refresh_token: new_refresh_token)

    cookies[:refresh_token] = {
      value: new_refresh_token,
      httponly: true,
      secure: true,
      expires: 30.days.from_now,
      same_site: :strict
    }
    render json: { accessToken: jwt }, status: :ok
  end

end
