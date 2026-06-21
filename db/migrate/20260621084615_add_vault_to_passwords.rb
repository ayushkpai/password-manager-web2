class AddVaultToPasswords < ActiveRecord::Migration[8.0]
  def change
    add_reference :passwords, :vault, foreign_key: true
  end
end
