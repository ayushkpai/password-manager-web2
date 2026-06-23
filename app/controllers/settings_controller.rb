class SettingsController < ApplicationController
  before_action :require_signin

  def edit
    @user = current_user
  end


def update
  @user = current_user

  if @user.update(user_params)
    redirect_to root_path,
      notice: "Settings updated"
  else
    render :edit,
      status: :unprocessable_entity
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
      :avatar
    )
end
end
