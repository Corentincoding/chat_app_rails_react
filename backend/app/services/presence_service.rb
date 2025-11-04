# app/services/presence_service.rb
class PresenceService
  REDIS = Redis.new(url: ENV.fetch("REDIS_URL", "redis://localhost:6379/1"))

  def self.add_user(user_id)
    REDIS.sadd("online_users", user_id)
  end

  def self.remove_user(user_id)
    REDIS.srem("online_users", user_id)
  end

  def self.online_user_ids
    REDIS.smembers("online_users").map(&:to_i)
  end
end
