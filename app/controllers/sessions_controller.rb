class SessionsController < ApplicationController
  def create
    user = User.find_by(email: params[:email])

    if user&.authenticate(params[:password])
      session[:user_id] = user.id
      redirect_to root_path, notice: "Hello, #{current_user.name.capitalize}"
    else
      redirect_to root_path, alert: "Invalid email or password"
    end
  end

  def destroy
    reset_session
    redirect_to root_path, notice: "Bye"
  end
end
