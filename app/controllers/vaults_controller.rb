class VaultsController < ApplicationController
  before_action :require_signin
  before_action :set_vault, only: %i[show edit update destroy]

  def index
    @vaults = current_user.vaults
  end

  def show
  end

  def new
    @vault = current_user.vaults.new
  end

  def edit
  end

  def create
    @vault = current_user.vaults.new(vault_params)

    if @vault.save
      redirect_to @vault, notice: "Vault created"
    else
      render :new, status: :unprocessable_entity
    end
  end

  def update
    @vault = current_user.vaults.find(params[:id])

    @vault.icon.purge if params[:remove_icon] == "1"

    if @vault.update(vault_params)
      redirect_to @vault, notice: "Vault updated"
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    @vault.destroy!
    redirect_to vaults_path, alert: "Vault destroyed", status: :see_other
  end

  private

  def set_vault
    @vault = current_user.vaults.find(params[:id])
  end

  def vault_params
    params.require(:vault).permit(:name, :icon)
  end
end
