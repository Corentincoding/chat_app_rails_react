# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end
User.destroy_all
Room.destroy_all

# Création d’utilisateurs
alice = User.create!(email: "alice@test.com", password: "password", username: "Alice")
bob = User.create!(email: "bob@test.com", password: "password", username: "Bob")
corentin = User.create!(email: "coco@test.fr", password: "password", username: "Coco")

# Salon public
general = Room.create!(name: "Général", public: true)

# Salon privé
secret = Room.create!(name: "Secret", public: false)

# Membres
RoomMembership.create!(user: alice, room: general)
RoomMembership.create!(user: bob, room: general)
RoomMembership.create!(user: alice, room: secret)
RoomMembership.create!(user: corentin, room: secret)


# Messages
Message.create!(user: alice, room: general, content: "Salut tout le monde 👋")
Message.create!(user: bob, room: general, content: "Hello Alice !")

puts "Seeds créées"
