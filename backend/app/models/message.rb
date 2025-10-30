class Message < ApplicationRecord
  belongs_to :user
  belongs_to :room

  validates :content, presence: true
  after_create_commit :broadcast_message

  private

  def broadcast_message
    ChatChannel.broadcast_to(
      room,
      {
        id: id,
        content: content,
        user: {
          id: user.id,
          username: user.username
        },
        created_at: created_at.strftime("%H:%M")
      }
    )
  end
end
