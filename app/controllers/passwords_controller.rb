class PasswordsController < ApplicationController
  before_action :set_password, only: %i[ edit update destroy ]

  # GET /passwords or /passwords.json
  def index
    @passwords = Password.all
  end

  # GET /passwords/new
  def new
    @password = Password.new
  end

  # GET /passwords/1/edit
  def edit
  end

  def create
    @password = Password.new(password_params)

    respond_to do |format|
      if @password.save
        format.html { redirect_to passwords_path, notice: "Password created" }
        format.json { render :show, status: :created, location: @password }
      else
        format.html { render :new, status: :unprocessable_entity }
        format.json { render json: @password.errors, status: :unprocessable_entity }
      end
    end
  end

  def update
    @password = Password.find(params[:id])

    if @password.update(password_params)
      respond_to do |format|
        format.html { redirect_to passwords_path, notice: "Password updated" }
      end
    else
      render :edit, status: :unprocessable_entity
    end
  end

  # DELETE /passwords/1 or /passwords/1.json
  def destroy
    @password.destroy!

    respond_to do |format|
      format.html { redirect_to passwords_path, alert: "Password destroyed", status: :see_other }
      format.json { head :no_content }
    end
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_password
      @password = Password.find(params.expect(:id))
    end

    # Only allow a list of trusted parameters through.
    def password_params
      params.require(:password).permit(:app, :link, :username, :password)
    end
end
