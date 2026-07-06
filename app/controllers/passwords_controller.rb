class PasswordsController < ApplicationController
  before_action :require_signin, except: %i[home]
  before_action :set_password, only: %i[edit update destroy reveal]

  def index
    @passwords = current_user.passwords
  end


  def new
    if current_user.vaults.any?
      @password = current_user.passwords.new
    else
      redirect_to new_vault_path,
      alert: "You dont have any vaults"
    end
  end

  def edit
  end


  def create
    @password = current_user.passwords.build(password_params)

    if params[:password][:vault_id].present?
      @password.vault = current_user.vaults.find(
        params[:password][:vault_id]
      )
    end

    respond_to do |format|
      if @password.save

        format.html do
          redirect_to passwords_path,
          notice: "Password created"
        end

        format.json do
          render :show,
          status: :created,
          location: @password
        end

      else

        format.html do
          render :new,
          status: :unprocessable_entity
        end

        format.json do
          render json: @password.errors,
          status: :unprocessable_entity
        end

      end
    end
  end



  def update
    if @password.update(password_params)

      redirect_to passwords_path,
      notice: "Password updated"

    else

      render :edit,
      status: :unprocessable_entity

    end
  end



  def destroy
    @password.destroy!

    redirect_to passwords_path,
    alert: "Password destroyed",
    status: :see_other
  end



  def home
  end



  def reveal
    render json: {
      password: @password.password
    }
  end



  private


  def set_password
    @password = current_user.passwords.find(params[:id])
  end


  def password_params
    params.require(:password)
      .permit(
        :app,
        :link,
        :username,
        :password,
        :vault_id
      )
  end
end
