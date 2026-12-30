#!/bin/bash
# usage: build.sh <engine>. Copies the engine's release source from /tmp/e, patches it and builds /tmp/b/out/<engine>.js + .wasm
set -e
source /tmp/emsdk/emsdk_env.sh >/dev/null 2>&1
n=$1; W=/tmp/b/src/$n; O=/tmp/b/out; mkdir -p $O /tmp/b/src; rm -rf $W
F="-O3 -flto -msimd128 -mavx2 -mfma -DNDEBUG -w -I/tmp/b"
L="-sMODULARIZE -sEXPORT_NAME=EngineModule -sENVIRONMENT=worker,node -sALLOW_MEMORY_GROWTH -sMAXIMUM_MEMORY=2GB -sSTACK_SIZE=16MB -sINITIAL_MEMORY=192MB -sEXPORTED_FUNCTIONS=_main,_uci_line -sEXPORTED_RUNTIME_METHODS=ccall -sEXIT_RUNTIME=0"
get(){ cp -r /tmp/e/$1 $W; rm -rf $W/.git; python3 /tmp/b/patch.py $n $W; cd $W; }
case $n in
altair) get AltairChessEngine; em++ -include immintrin.h -include iterator $F $L -std=c++20 $(ls src/*.cpp | grep -v datagen) $X -o $O/$n.js;;
clover) get CloverEngine; cd src; emcc $F -std=gnu11 -c 3rdparty/Fathom/src/tbprobe.c -I3rdparty/Fathom/src -o tb.o 2>/dev/null || true; em++ $F $L -std=c++20 -DVERSION_NAME=\"9.1\" -DEVALFILE=\"quantised.nnue\" -I. -I3rdparty/Fathom main.cpp $(ls tb.o 2>/dev/null) -o $O/$n.js;;
starzix) get Starzix; em++ $F $L -std=c++23 -fconstexpr-steps=200000000 src/main.cpp -o $O/$n.js;;
obsidian) get Obsidian; emcc $F -fno-math-errno -c src/fathom/src/tbprobe.c -o tb.o; em++ $F $L -fno-math-errno -fno-exceptions -std=c++17 -DEvalFile=\"x\" src/*.cpp tb.o -o $O/$n.js;;
patricia) get Patricia; cd engine; em++ $F $L -ffast-math -std=c++20 src/patricia.cpp $(ls src/fathom/src/tbprobe.c* 2>/dev/null | head -1) -o $O/$n.js;;
halogen) get Halogen; D="-DUSE_SSE4 -DUSE_AVX -DUSE_AVX2"; cd src
  g++ -O2 -mavx2 -mfma -std=c++20 -I. $D tools/verbatim.cpp -o ../verbatim; ../verbatim ../150521a9.nn ../verbatim.nn
  em++ $F $L -std=c++20 -fno-exceptions -ffp-contract=off -I. $D main.cpp $(find chessboard evaluation movegen network numa search third-party/Pyrrhic uci utility -name '*.cpp') $(ls datagen/*.cpp) -o $O/$n.js;;
berserk) get berserk; cd src; emcc $F $L -std=gnu11 -DVERSION=\"14\" $(ls *.c | grep -v tune) nn/*.c pyrrhic/tbprobe.c ${DBG} -o $O/$n.js;;
stormphrax) get Stormphrax
  clang++ -std=c++20 -O1 -DNDEBUG -w -I3rdparty/fmt/include -DSP_ZEN2 -mavx2 -mfma -DSP_VERSION=8.0.0 preprocess/permute.cpp 3rdparty/fmt/src/format.cc -o permute; ./permute undertown.nnue permuted.nnue; ls -l permuted.nnue
  emcc $F -c 3rdparty/zstd/zstddeclib.c -o zstd.o
  em++ $F $L -std=c++20 -include cstdlib -fconstexpr-steps=200000000 -I3rdparty/fmt/include -DSP_ZEN2 -DSP_VERSION=8.0.0 $(find src -name '*.cpp') 3rdparty/fmt/src/format.cc 3rdparty/pyrrhic/tbprobe.cpp zstd.o -o $O/$n.js;;
esac
ls -l $O/$n.*
