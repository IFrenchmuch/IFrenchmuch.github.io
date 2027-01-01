# Adds up the games in this folder's log files and writes website2\second-pc.json. Reads only, changes no log.
param([long]$Now = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds())
$base = 74500                                   # games finished before this program, already on the site
$old = 'tune4-log.txt', 'tune4-log-part1.txt', 'long3b-log.txt', 'website2-log.txt'   # logs those games came from
$savedEnd = 55.4; $savedWhole = 93.4            # positions saved in one game from an endgame, and in one whole game
$board = 71; $normal = 110                      # different positions on the board in those games
$looks = 13100.0                                # million positions trained on here before, in the old logs (long3b 13,000 and a card test of 100)
$inv = [Globalization.CultureInfo]::InvariantCulture
$games = 0.0; $short = 0.0; $run = $null
foreach ($f in Get-ChildItem -Filter '*-log.txt' -File) {
  if ($old -contains $f.Name) { continue }
  try { $s = [IO.File]::Open($f.FullName, 'Open', 'Read', 'ReadWrite, Delete') } catch { exit 3 }
  $r = New-Object IO.StreamReader($s); $g = 0.0; $p = 0.0; $q = 0.0; $m = 0.0; $goal = 0.0
  $end = $f.Name -like '*endgame*'; $saved = $(if ($end) { $savedEnd } else { $savedWhole })
  while ($null -ne ($l = $r.ReadLine())) {
    if ($l -match '^(?:FINAL )?(\d+) games\b') { $n = [double]$matches[1]; if ($n -lt $g) { $games += $g }; $g = $n; if ($l -match '^FINAL') { $games += $g; $g = 0.0 } }
    elseif ($l -match '^(?:done: )?(\d+) positions(?:,| in )') { $n = [double]$matches[1]; if ($n -lt $p * 0.9) { $q += $p / $saved; $p = 0.0 }; $p = [Math]::Max($p, $n); if ($l -match '^done') { $q += $p / $saved; $p = 0.0 } }
    elseif ($l -match '\btraining on (\d+) million\s*$') { $looks += $m; $m = 0.0; $goal = [double]$matches[1] }
    elseif ($l -match '^\s*(\d+) million(?:, +\d+ thousand a second|  train )') { $n = [double]$matches[1]; if ($n -lt $m) { $looks += $m }; $m = $n }
    elseif ($l -match '^\s*finished (\d+) million positions in') { $looks += [Math]::Max($m, [double]$matches[1]); $m = 0.0; $goal = 0.0 }
  }
  $looks += $m; if ($m -gt 0 -and $goal -gt $m) { $run = $m, $goal }
  $r.Close(); $games += $g; $q += $p / $saved
  if ($end) { $short += $q } else { $games += $q }
}
$total = [Math]::Floor($base + $games + $short); $less = [Math]::Floor($short * ($normal - $board))
$speed = 0.0; $each = $normal; $train = ''
if (Test-Path website2-last.txt) {
  $a = (Get-Content website2-last.txt -TotalCount 1).Split(' ')
  $t0 = [double]$a[0]; $g0 = [double]$a[1]; $s0 = [double]$a[2]
  if ($total -lt $g0) { exit 4 }                # a log got smaller or vanished: keep the last good count
  if ($Now - $t0 -gt 30 -and $Now - $t0 -lt 1800) { $speed = [Math]::Round(($total - $g0) / ($Now - $t0), 2) }
  if ($a.Count -gt 3 -and $run -and $Now - $t0 -gt 30 -and $Now - $t0 -lt 1800) {
    $v = [Math]::Floor(($looks - [double]::Parse($a[3], $inv)) * 1e6 / ($Now - $t0))
    if ($v -gt 0) { $train = [string]::Format($inv, ', "train": {{"time": {0}, "done": {1:0}, "speed": {2:0}, "total": {3:0}}}', $Now, $run[0] * 1e6, $v, $run[1] * 1e6) }
  }
  if ($total -gt $g0) { $each = [Math]::Round($normal - ($normal - $board) * [Math]::Min(1, ($short - $s0) / ($total - $g0))) }
}
[IO.File]::WriteAllText("$PWD/website2-last.txt", [string]::Format($inv, '{0} {1} {2:0.00} {3:0}', $Now, $total, $short, $looks))
$ahead = [Math]::Floor($total + $speed * 600)   # the site never guesses more than 10 minutes ahead
[IO.File]::WriteAllText("$PWD/website2/second-pc.json", [string]::Format($inv, '{{"time": {0}, "games": {1}, "speed": {2:0.##}, "total": {3}, "less": {4}, "each": {5}, "studied": {6:0}{7}}}', $Now, $total, $speed, $ahead, $less, $each, ($looks * 1e6), $train))
exit 0
