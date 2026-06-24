class AddIconToVaults < ActiveRecord::Migration[8.0]
  def change
    add_column :vaults, :icon, :string
  end
end
