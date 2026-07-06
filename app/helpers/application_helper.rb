module ApplicationHelper
  def avatar_for(user, classes: "")
    if user.avatar_image.attached?
      image_tag user.avatar_image, class: classes
    else
      seed = user.name.to_s.strip.presence || user.email.split("@").first

      url = "https://api.dicebear.com/9.x/initials/svg?seed=#{ERB::Util.url_encode(seed)}"

      image_tag url, class: classes
    end
  end
end
