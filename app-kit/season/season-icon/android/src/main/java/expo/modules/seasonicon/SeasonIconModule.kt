// 시즌 앱 아이콘 — 런처 이름표(activity-alias)를 하나만 켠다. 이름표는 plugins/withSeasonIcons.js가 매니페스트에 넣음: 평소 = .MainActivity, 시즌 = .Season_<이름>
// 이름표를 끄면 그 이름표로 연 화면을 시스템이 바로 닫는다. 그래서 사용자가 앱을 정말 떠났을 때만 바꾼다 — 멈춤(onPause)은 구글 로그인 창·권한 창이
// 앞에 뜰 때도 와서, 그때 바꾸면 로그인 도중 앱이 닫힌다(12-31 확인). 아래 left()가 거르고, 못 바꾼 날은 다음에 떠날 때 바꾼다.
package expo.modules.seasonicon

import android.app.ActivityManager
import android.app.KeyguardManager
import android.app.LocaleManager
import android.content.ComponentName
import android.content.Context
import android.content.pm.PackageManager
import android.content.res.Resources
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

private const val SEASON = ".Season_"
private const val WAIT = 1000L   // 떠난 뒤 이만큼 지나도 돌아오지 않았을 때 바꾼다(ms)

class SeasonIconModule : Module() {
  private var want: String? = null   // 다음에 뒤로 갈 때 맞출 시즌('' = 평소)

  private var front = true
  private val later = Handler(Looper.getMainLooper())

  companion object {
    @JvmStatic @Volatile var opened = false   // 앱이 다른 화면을 열었다 — AppActivity가 적고, 돌아오면 지운다
  }

  override fun definition() = ModuleDefinition {
    Name("SeasonIcon")

    Function("set") { name: String -> want = name }

    // 기기 언어 목록(앱별 언어를 빼고) — 앱 언어만 영어(영국)로 바꾼 기기도 지역은 대한민국이다
    Function("systemLocales") {
      val ctx = appContext.reactContext
      val list = if (Build.VERSION.SDK_INT >= 33 && ctx != null) ctx.getSystemService(LocaleManager::class.java).systemLocales.toLanguageTags()
      else if (Build.VERSION.SDK_INT >= 24) Resources.getSystem().configuration.locales.toLanguageTags() else ""
      list.split(",").filter { it.isNotEmpty() }
    }

    OnActivityEntersForeground {
      front = true
      opened = false
      later.removeCallbacksAndMessages(null)
    }

    OnActivityEntersBackground {
      front = false
      later.removeCallbacksAndMessages(null)
      later.postDelayed({
        val name = want
        val ctx = appContext.reactContext?.applicationContext
        if (name != null && ctx != null) runCatching { if (left(ctx)) apply(ctx, name) }
      }, WAIT)
    }
  }

  // 정말 떠났나 — 앱이 연 다른 화면(설정·스토어·메일·공유)에 가 있거나, 우리 화면 위에 로그인·권한 창이 떠 있거나, 화면을 끄거나 잠근 것이면 아니다
  private fun left(ctx: Context): Boolean {
    if (front || opened) return false
    if (!(ctx.getSystemService(Context.POWER_SERVICE) as PowerManager).isInteractive) return false
    if ((ctx.getSystemService(Context.KEYGUARD_SERVICE) as KeyguardManager).isKeyguardLocked) return false
    val tasks = (ctx.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager).appTasks.orEmpty()
    return tasks.all { t -> t.taskInfo?.topActivity.let { it == null || it.packageName == ctx.packageName } }
  }

  private fun apply(ctx: Context, name: String) {
    val pm = ctx.packageManager
    val flags = PackageManager.GET_ACTIVITIES or PackageManager.MATCH_DISABLED_COMPONENTS
    val aliases = pm.getPackageInfo(ctx.packageName, flags).activities.orEmpty()
      .filter { it.targetActivity != null && (it.name.contains(SEASON) || it.name.endsWith(".MainActivity")) }
    val normal = aliases.firstOrNull { it.name.endsWith(".MainActivity") } ?: return
    val on = aliases.firstOrNull { name.isNotEmpty() && it.name.endsWith(SEASON + name) } ?: normal   // 모르는 시즌이면 평소 아이콘
    // 켤 것을 먼저, 끌 것을 나중에 — 사이에 아이콘이 하나도 없는 때가 없게
    val order = listOf(on) + aliases.filter { it !== on }
    val change = order.mapNotNull { a ->
      val c = ComponentName(ctx.packageName, a.name)
      val now = pm.getComponentEnabledSetting(c)
      val isOn = now == PackageManager.COMPONENT_ENABLED_STATE_ENABLED || (now == PackageManager.COMPONENT_ENABLED_STATE_DEFAULT && a === normal)
      val to = if (a === on) PackageManager.COMPONENT_ENABLED_STATE_ENABLED else PackageManager.COMPONENT_ENABLED_STATE_DISABLED
      if (isOn == (a === on)) null else c to to
    }
    if (change.isEmpty()) return
    if (Build.VERSION.SDK_INT >= 33) {
      pm.setComponentEnabledSettings(change.map { (c, to) -> PackageManager.ComponentEnabledSetting(c, to, PackageManager.DONT_KILL_APP) })
    } else {
      change.forEach { (c, to) -> pm.setComponentEnabledSetting(c, to, PackageManager.DONT_KILL_APP) }
    }
  }
}
