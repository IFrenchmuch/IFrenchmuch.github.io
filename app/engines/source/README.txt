How the browser engines in /app/engines were made

Each engine is its official release, compiled to WebAssembly with Emscripten 7.0.5.
A web page on this site can use only one processor core, so patch.py makes small
changes: work that would start a new thread runs right away instead, the engine reads
its commands from the page instead of a terminal, and the network file is built in.
The way the engines search and judge positions is not changed.

Engine       Release   Source                                             Network file
Altair       v7.0.0    https://github.com/Alex2262/AltairChessEngine      in the source
Berserk      14        https://github.com/jhonnold/berserk                berserk-9b84c340af7e.nn
Clover       v9.1      https://github.com/lucametehau/CloverEngine        in the source
Halogen      v16       https://github.com/KierenP/Halogen                 150521a9.nn
Obsidian     v16.0     https://github.com/gab8192/Obsidian                net87perm.bin
Patricia     5.1       https://github.com/Adam-Kulju/Patricia             in the source
Starzix      6.1       https://github.com/zzzzz151/Starzix                in the source
Stormphrax   v8.0.0    https://github.com/Ciekce/Stormphrax               undertown.nnue

The network files that are not in the source are the ones each engine's own makefile downloads.

To build one: check out the release under /tmp/e, put its network file where the makefile
expects it, put these files in /tmp/b, install Emscripten in /tmp/emsdk, and run
  ./build.sh <engine>

Berserk, Clover, Halogen, Obsidian and Stormphrax are under the GPLv3, Altair and Patricia
are under the MIT license, and Starzix is under the WTFPL. The changes in patch.py are under
the same license as the engine they change. License texts are in /app/engines/licenses.
