class Vault < ApplicationRecord
  belongs_to :user

  has_many :passwords,
    dependent: :destroy

  validates :name,
    presence: true
end
