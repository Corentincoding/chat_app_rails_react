class ChatChannel < ApplicationCable::Channel
  def subscribed
    stream_from "Chat_general"
  end

  def unsubscribed
    stop_all_streams
  end

  def speak(data)
    user = current_user
    room = Room.find_by(public: true)

    message = room.messages.create!(
      content: data["message"],
      user: user
    )

   ActionCable.server.broadcast("Chat_general", {
      id: message.id,
      content: message.content,
      user: {
        id: user.id,
        username: user.username
      },
      created_at: message.created_at.strftime("%H:%M")
    })
  end
end
