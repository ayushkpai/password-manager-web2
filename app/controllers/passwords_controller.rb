class PasswordsController < ApplicationController
  before_action :set_password, only: %i[edit update destroy]

  # GET /passwords
  def index
    @passwords = Password.all
  end

  # GET /passwords/new
  def new
    @password = Password.new
  end

  # GET /passwords/:id/edit
  def edit
  end

  # POST /passwords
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

  # PATCH/PUT /passwords/:id
  def update
    if @password.update(password_params)
      respond_to do |format|
        format.html { redirect_to passwords_path, notice: "Password updated" }
      end
    else
      render :edit, status: :unprocessable_entity
    end
  end

  # DELETE /passwords/:id
  def destroy
    @password.destroy!

    respond_to do |format|
      format.html { redirect_to passwords_path, alert: "Password destroyed", status: :see_other }
      format.json { head :no_content }
    end
  end

  # GET /passwords/home
  def home
  end

  # =========================
  # SAFE REVEAL (FIXED)
  # =========================
  def reveal
    password = Password.find(params[:id])

    render json: {
      password: password.password
    }
  end

  private

  def set_password
    @password = Password.find(params[:id])
  end

  def password_params
    params.require(:password).permit(
      :app,
      :link,
      :username,
      :password,
      :vault_id
    )
  end
end
