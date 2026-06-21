class Password < ApplicationRecord
  encrypts :password
  validates :app, :link, :password, presence: true
  belongs_to :vault

  before_save :normalize_link

  def normalize_link
    return if link.blank?
    self.link = "https://#{link.strip}" unless link.start_with?("http")
  end

  def domain
    URI.parse(link).host&.sub(/^www\./, "")
  rescue
    nil
  end
end
