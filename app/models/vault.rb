class Vault < ApplicationRecord
  has_one_attached :icon
  belongs_to :user

  has_many :passwords,
    dependent: :destroy

  validates :name,
    presence: true
end
