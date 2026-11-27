// Run after "cap add android": lock landscape, go fullscreen, and use our icon.
const fs = require('fs'), path = require('path');
const man = path.join(__dirname, 'android/app/src/main/AndroidManifest.xml');
let x = fs.readFileSync(man, 'utf8');
if (!x.includes('screenOrientation')) x = x.replace('<activity', '<activity android:screenOrientation="sensorLandscape"');
fs.writeFileSync(man, x);
const st = path.join(__dirname, 'android/app/src/main/res/values/styles.xml');
if (fs.existsSync(st)) {
  let s = fs.readFileSync(st, 'utf8');
  if (!s.includes('windowFullscreen')) s = s.replace(/(<style name="AppTheme.NoActionBar"[^>]*>)/, '$1\n        <item name="android:windowFullscreen">true</item>');
  fs.writeFileSync(st, s);
}
const icon = path.join(__dirname, '..', 'icons', 'icon-512.png');
for (const d of ['mdpi','hdpi','xhdpi','xxhdpi','xxxhdpi'])
  for (const n of ['ic_launcher.png','ic_launcher_round.png','ic_launcher_foreground.png']) {
    const f = path.join(__dirname, 'android/app/src/main/res/mipmap-' + d, n);
    if (fs.existsSync(f)) fs.copyFileSync(icon, f);
  }
console.log('android project patched');
