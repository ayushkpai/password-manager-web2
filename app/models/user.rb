class User < ApplicationRecord
  has_many :passwords, dependent: :destroy
  has_many :vaults, dependent: :destroy
  validates :name, presence: true
  validates :email, presence: true, uniqueness: true
  has_secure_password
end
