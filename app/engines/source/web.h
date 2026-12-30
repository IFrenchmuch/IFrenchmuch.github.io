// Lets a command line chess engine run inside a browser worker: one command per call, search on the same thread.
#pragma once
#include <emscripten.h>
#ifdef __cplusplus
#include <string>
inline std::string web_line; inline bool web_has = false;
inline bool web_getline(std::string& s) { if (!web_has) return false; web_has = false; s = web_line; return true; }
#endif
#ifdef __cplusplus
#include <functional>
#include <utility>
// Runs its work straight away instead of on another thread.
struct web_thread {
  web_thread() = default;
  template <class F, class... A> explicit web_thread(F&& f, A&&... a) { std::invoke(std::forward<F>(f), std::forward<A>(a)...); }
  bool joinable() const { return false; }
  void join() {}
};
#endif
