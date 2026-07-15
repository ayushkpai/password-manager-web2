Gem::Specification.new do |spec|
  spec.name        = "pm_web"
  spec.version     = "0.0.1"
  spec.author      = "Ayush Pai"
  spec.email       = "ayushpai@ayushpai.com"
  spec.summary     = "PM"
  spec.homepage    = "https://ayushpai.com"

  spec.files       = Dir["{bin}/*"]
  spec.executables = [ "pm_web" ]

  spec.required_ruby_version = ">= 3.2.0"
end
