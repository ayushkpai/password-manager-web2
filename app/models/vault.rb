class Vault < ApplicationRecord
  has_many :vaults, dependent: :destroy
  has_many :passwords, dependent: :destroy
  validates :name, presence: true
end
