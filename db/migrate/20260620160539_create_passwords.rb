class CreatePasswords < ActiveRecord::Migration[8.0]
  def change
    create_table :passwords do |t|
      t.string :app
      t.string :link
      t.string :password

      t.timestamps
    end
  end
end
