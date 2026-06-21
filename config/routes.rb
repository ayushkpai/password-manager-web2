Rails.application.routes.draw do
  resources :vaults
  get "up" => "rails/health#show", as: :rails_health_check

  resources :passwords
end
