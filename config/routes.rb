Rails.application.routes.draw do
  root "passwords#home"
  get "up" => "rails/health#show", as: :rails_health_check

  resources :passwords
  resources :vaults
end
