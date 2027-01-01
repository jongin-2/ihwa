// 시즌 앱 아이콘 — 지금 아이콘과 다르고 앱이 활성일 때만 바꾼다. 실패하면 다음에 앱을 열 때 다시 시도(지금 이름과 비교하므로 따로 적어 둘 것 없음)
import ExpoModulesCore
import UIKit

public class SeasonIconModule: Module {
  private var busy = false

  public func definition() -> ModuleDefinition {
    Name("SeasonIcon")

    Function("set") { (name: String) in
      DispatchQueue.main.async { [weak self] in self?.apply(name.isEmpty ? nil : "season_" + name) }
    }
  }

  private func apply(_ icon: String?) {
    let app = UIApplication.shared
    guard !busy, app.applicationState == .active, app.supportsAlternateIcons, app.alternateIconName != icon else { return }
    busy = true
    app.setAlternateIconName(icon) { [weak self] error in
      if let error { NSLog("[SeasonIcon] %@", error.localizedDescription) }
      DispatchQueue.main.async { self?.busy = false }
    }
  }
}
