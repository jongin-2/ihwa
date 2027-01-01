Pod::Spec.new do |s|
  s.name           = 'SeasonIcon'
  s.version        = '1.0.0'
  s.summary        = '시즌 앱 아이콘 바꾸기'
  s.description    = '미리 넣어 둔 대체 아이콘을 시즌에 맞춰 고른다'
  s.author         = ''
  s.homepage       = 'https://github.com/jongin-2/ihwa'
  s.platforms      = { :ios => '15.1' }
  s.source         = { git: '' }
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.pod_target_xcconfig = { 'DEFINES_MODULE' => 'YES' }
  s.source_files = "**/*.{h,m,mm,swift}"
end
