class ApiController < ActionController::API
  before_action :authenticate_request

  private

  def authenticate_request
    header = request.headers['Authorization']
    token = header.split(' ').last if header
    puts "début de la méthode de récupération"
    puts token
    decoded = JsonWebToken.decode(token)
    puts "token en récupération"
    puts decoded
    if decoded
      @current_user = User.find_by(id: decoded[:sub])
      puts @current_user
    else
      render json: { error: "Unauthorized" }, status: :unauthorized
    end
  end
end
