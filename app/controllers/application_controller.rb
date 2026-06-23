class ApplicationController < ActionController::Base
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern

  helper_method :current_user


  private


  def require_signin
    return if controller_name == "sessions"
    return if controller_name == "users"

    unless current_user
      redirect_to root_path,
      alert: "Please sign in first"
    end
  end



  def current_user
    @current_user ||= User.find_by(
      id: session[:user_id]
    )
  end
end
