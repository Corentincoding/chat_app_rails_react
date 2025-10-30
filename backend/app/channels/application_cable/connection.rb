module ApplicationCable
  class Connection < ActionCable::Connection::Base
    identified_by :current_user

    def connect
      self.current_user = find_verified_user
    end

    private

    def find_verified_user
      token = request.params[:token]
      reject_unauthorized_connection unless token.present?

      decoded = JWT.decode(
        token,
        Rails.application.credentials.devise[:jwt_secret_key],
        true,
        algorithm: 'HS256'
      )

      user_id = decoded[0]['sub']
      User.find_by(id: user_id) || reject_unauthorized_connection
    rescue JWT::DecodeError
      reject_unauthorized_connection
    end
  end
end
