class RoomsController < ApiController
  before_action :authenticate_request
  
  def show
    room = Room.includes(messages: :user).find(params[:id])
    render json: room.as_json(include: { messages: { include: { user: { only: [:id, :username] } }, only: [:id, :content, :created_at] } })
  end

  def general_chat
    # On récupère la room publique (chat général)
    room = Room.includes(messages: :user).find_by(public: true)

    if room
      render json: room.as_json(
        include: {
          messages: {
            include: { user: { only: [:id, :username] } },
            only: [:id, :content, :created_at]
          }
        },
        only: [:id, :name, :public]
      )
    else
      render json: { error: "Aucune room publique trouvée" }, status: :not_found
    end
  end
end
