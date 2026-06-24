Rails.application.routes.draw do
  root "passwords#home"


  get "up" => "rails/health#show",
      as: :rails_health_check



  resources :passwords do
    member do
      get :reveal
    end
  end



  post "/signup",
       to: "users#create"


  post "/login",
       to: "sessions#create"


  delete "/logout",
         to: "sessions#destroy"




  resource :settings,
    only: [
      :edit,
      :update,
      :destroy
    ]



  resources :vaults
end
