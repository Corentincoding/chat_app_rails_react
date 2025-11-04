Rails.application.routes.draw do

 devise_for :users,
  path: 'auth',
  path_names: { sign_in: 'sign_in', sign_out: 'sign_out', registration: 'register' },
  controllers: {
    sessions: 'users/sessions',
    registrations: 'users/registrations'
  }

  post '/auth/refresh', to: 'users/tokens#refresh'
  mount ActionCable.server => '/cable'

  resources :rooms, only: [:show] do
    resources :messages, only: [:create]
  end
  get "/chat/general", to: "rooms#general_chat"
  mount ActionCable.server => '/cable'

  resources :users, only: [:index] do
    collection do
      get :online
      get :offline
    end
  end


  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Defines the root path route ("/")
  # root "posts#index"
end
