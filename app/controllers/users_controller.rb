class UsersController < ApplicationController
def create
  @user = User.new(user_params)

  # default dicebear icon
  @user.avatar = "key" if @user.avatar.blank?


  if @user.save

    session[:user_id] = @user.id

    redirect_to root_path,
    notice: "Account created"

  else

    redirect_to root_path,
    alert: @user.errors.full_messages.join(", ")

  end
end

def update
  @user = current_user

  if @user.update(user_params)
    redirect_to root_path, notice: "Profile updated"
  else
    render :edit
  end
end

private


def user_params
params.require(:user)
.permit(
:name,
:email,
:password,
:password_confirmation,
:avatar,
:avatar_image
)
end
end
