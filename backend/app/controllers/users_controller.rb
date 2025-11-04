class UsersController < ApiController

  def index
    users = User.all
    render json: users, only: [:id, :username]
  end

  def online
    users = User.where(online: true)
    render json: users, only: [:id, :username, :online]
  end

  def offline
    users = User.where(online: false)
    render json: users, only: [:id, :username, :online]
  end
end
