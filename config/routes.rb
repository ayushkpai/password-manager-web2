Rails.application.routes.draw do
  root "passwords#home"
  get "up" => "rails/health#show", as: :rails_health_check

  resources :passwords do
    member do
      get :reveal
    end
  end

  resources :vaults
end
