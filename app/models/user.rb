class User < ApplicationRecord
  has_one_attached :avatar_image

  has_many :passwords, dependent: :destroy
  has_many :vaults, dependent: :destroy

  has_secure_password

  validates :name, presence: true
  validates :email, presence: true, uniqueness: true
end
