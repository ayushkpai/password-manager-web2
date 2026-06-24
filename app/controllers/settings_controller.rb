class SettingsController < ApplicationController
def edit
 @user=current_user
end






def update
 @user=current_user



 if params[:remove_avatar_image]=="1"

   @user.avatar_image.purge

 end




 if @user.update(user_params)

   redirect_to settings_path,
   notice: "Settings saved"

 else

   render :edit

 end
end






def destroy
 current_user.destroy

 reset_session

 redirect_to root_path,
 alert: "Account deleted"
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
