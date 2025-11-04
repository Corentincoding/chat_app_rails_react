module ApplicationCable
  class Connection < ActionCable::Connection::Base
    identified_by :current_user

    def connect
      self.current_user = find_verified_user
      reject_unauthorized_connection unless current_user
    end

    def disconnect
      Rails.logger.info "❌ Disconnect called for #{current_user&.email}"
      if current_user
        current_user.update!(online: false)
        broadcast_status("offline")
      end
    end

    private

    def broadcast_status(status)
      ActionCable.server.broadcast("presence_channel", {
        user_id: current_user.id,
        email: current_user.email,
        username: current_user.username,
        status: status
      })
    end

    def find_verified_user
      token = request.params[:token]
      decoded = JsonWebToken.decode(token)
      User.find_by(id: decoded[:sub]) if decoded
    end
  end
end
