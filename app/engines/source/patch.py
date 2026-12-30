#!/usr/bin/env python3
"""Turn each engine's source into a one-thread version a browser can run. usage: patch.py <engine> <source folder>"""
import re, sys, os
eng, root = sys.argv[1:3]
def sub(f, pairs):
    p = os.path.join(root, f); s = open(p, encoding='utf-8', errors='surrogateescape').read()
    for a, b in pairs:
        if s.count(a) != 1: sys.exit(f"{f}: expected once, found {s.count(a)}: {a[:80]!r}")
        s = s.replace(a, b)
    open(p, 'w', encoding='utf-8', errors='surrogateescape').write(s)
def embed(name, path): return f'extern "C" {{ alignas(64) extern const unsigned char {name}[]; }}\nalignas(64) const unsigned char {name}[] = {{\n#embed "{path}"\n}};'
LINE = 'extern "C" EMSCRIPTEN_KEEPALIVE void uci_line(const char* s) { web_line = s; web_has = true; %s }\n'

def endian(f):
    p = os.path.join(root, f); s = open(p).read()
    open(p, 'w').write(s.replace('defined(__linux__)', 'defined(__linux__) || defined(__EMSCRIPTEN__)'))

if eng == 'altair':
    sub('src/nnue.cpp', [('INCBIN(nnue, "src/solaris-net.bin");', embed('gnnueData', 'solaris-net.bin'))])
    sub('src/uci.cpp', [
        ('#include "uci.h"', '#include "web.h"\n#include "uci.h"'),
        ('''    engine->stopped = true;
    if (!search_threads.empty()) {
        search_threads[0].join();

        while (!engine->thread_states[0].terminated);  // to prevent some stupid exceptions
        if (engine->thread_states[0].terminated) search_threads.erase(search_threads.end() - 1);
    }

    search_threads.emplace_back(search, std::ref(*engine));
''', '    search(*engine);\n'),
        ('    std::cout << std::string(ENGINE_NAME) + " " + std::string(ENGINE_VERSION) + " by " + std::string(ENGINE_AUTHOR) << std::endl;\n    while (getline(std::cin, msg))', '    while (web_getline(msg))')])
    sub('src/main.cpp', [('#include "uci.h"', '#include "web.h"\n#include "uci.h"\nstatic UCI* web_uci;\n' + LINE % 'web_uci->uci_loop();'),
        ('    UCI main_uci;\n', '    web_uci = new UCI;\n    UCI& main_uci = *web_uci;\n'), ('    main_uci.uci_loop();\n', ''), ('        datagen.start_datagen();\n', '')])
elif eng == 'clover':
    sub('src/net.h', [('INCBIN(Net, EVALFILE);', embed('gNetData', 'quantised.nnue'))])
    sub('src/thread.h', [('        thread = std::thread(&SearchThread::main_loop, this);\n', ''),
        ('''        for (auto &thread : threads)
        {
            thread->cv.notify_all();
        }
''', '''        for (auto &thread : threads)
        {
            thread->start_search();
            thread->state &= ~ThreadStates::SEARCH;
        }
''')])
    sub('src/uci.h', [('#include "perft.h"', '#include "web.h"\n#include "perft.h"'),
        ('    std::string input;\n    while (getline(std::cin, input))', '}\n\nvoid UCI::web_loop()\n{\n    std::string input;\n    while (web_getline(input))'),
        ('    void is_ready();', '    void web_loop();\n    void is_ready();')])
    s = open(os.path.join(root, 'src/uci.h')).read()
    open(os.path.join(root, 'src/uci.h'), 'w').write(re.sub(r'\n  private:\n(?=(?:(?!\n  p).)*void web_loop)', '\n  public:\n', s, count=1, flags=re.S))
    sub('src/main.cpp', [('int main(int argc', 'static UCI* web_uci;\n' + LINE % 'web_uci->web_loop();' + 'int main(int argc'), ('#ifndef GENERATE\n    UCI uci;\n    uci.uci_loop();', '#ifndef GENERATE\n    web_uci = new UCI;\n    web_uci->uci_loop();')])
    p = os.path.join(root, 'src/search.h'); s = open(p).read()
    open(p, 'w').write(s.replace('checkers() != 0;', 'checkers() != 0ull;').replace('.checkers() != 0)', '.checkers() != 0ull)'))
    sub('src/tt.h', [('#include <thread>', '#include <thread>\n#include "web.h"'), ('std::vector<std::thread>', 'std::vector<web_thread>')])
elif eng == 'starzix':
    sub('src/nnue.hpp', [('INCBIN(NetFile, "src/net.bin");', embed('gNetFileData', 'net.bin'))])
    sub('src/search.hpp', [('            std::thread nativeThread([=, this]() mutable { loop(threadData); });\n', ''), ('            mNativeThreads.push_back(std::move(nativeThread));\n', ''),
        ('            td->wake(ThreadState::SEARCHING);\n', '            iterativeDeepening(*td);\n')])
    sub('src/main.cpp', [('#include "uci.hpp"', '#include "uci.hpp"\n#include "web.h"\nstatic Searcher* web_searcher;\n' + LINE % 'uci::runCommand(web_line, *web_searcher);'),
        ('    Searcher searcher = Searcher();', '    web_searcher = new Searcher();\n    Searcher& searcher = *web_searcher;'), ('    while (uci::runCommand(command, searcher))\n        std::getline(std::cin, command);\n', '')])
elif eng == 'obsidian':
    sub('src/search.h', [('  private:', '  public:')])
    sub('src/nnue.cpp', [('INCBIN(EmbeddedNNUE, EvalFile);', embed('gEmbeddedNNUEData', '../net87perm.bin'))])
    sub('src/threads.cpp', [('''    st->mutex.lock();
    st->searching = true;
    st->mutex.unlock();
    st->cv.notify_all();
''', '    st->searching = true;\n    st->startSearch();\n    st->searching = false;\n'), ('    searchThreads[index]->idleLoop();\n', ''), ('      stdThreads[i] = new std::thread(threadEntry, i);', '      threadEntry(i);'),
        ('      startSearchSingle(searchThreads[i]);\n      stdThreads[i]->join();\n', ''), ('      delete stdThreads[i];\n', '')])
    p = os.path.join(root, 'src/tt.cpp'); s = open(p).read()
    a = s.index('    const int threadCount = UCI'); b = s.index('  void nextSearch()')
    open(p, 'w').write(s[:a] + '    memset(buckets, 0, bucketCount * sizeof(Bucket));\n  }\n\n' + s[b:])
    sub('src/uci.cpp', [('  Position pos;\n  pos.setToFen(StartFEN);\n', '  static Position pos;\n  static bool web_first = true;\n  if (web_first) { pos.setToFen(StartFEN); web_first = false; }\n'),
        ('    if (argc == 1 && !std::getline(std::cin, cmd))\n      cmd = "quit";', '    if (!web_getline(cmd)) return;'), ('#include "uci.h"', '#include "web.h"\n#include "uci.h"')])
    sub('src/main.cpp', [('#include "uci.h"', '#include "web.h"\n#include "uci.h"\n' + LINE % 'UCI::loop(1, nullptr);'), ('  UCI::loop(argc, argv);\n\n  Threads::setThreadCount(0);\n', '  UCI::loop(1, argv);\n')])
elif eng == 'patricia':
    sub('engine/src/nnue.h', [(f'INCBIN(nnue{n}, "nets/{f}.nnue");', embed(f'g_nnue{n}Data', f'../nets/{f}.nnue')) for n, f in (('', 'fingolfin'), ('2', 'finarfin'), ('3', 'feanor'))])
    sub('engine/src/uci.h', [('#include "human.h"', '#include "web.h"\n#include "human.h"'),
        ('std::thread(search_human, std::ref(position), std::ref(thread_info));', 'std::thread();\n    search_human(position, thread_info);'),
        ('std::thread(search_position, std::ref(position), std::ref(thread_info),\n                    std::ref(TT));', 'std::thread();\n    search_position(position, thread_info, TT);'),
        ('  std::string input;\n\n  std::thread s;\n\n  while (getline(std::cin, input)) {', '}\n\nvoid web_uci(ThreadInfo &thread_info, Position &position) {\n  std::string input;\n\n  std::thread s;\n\n  while (web_getline(input)) {')])
    sub('engine/src/patricia.cpp', [('int main(int argc', 'static Position* web_position;\nstatic ThreadInfo* web_info;\n' + LINE % 'web_uci(*web_info, *web_position);' + 'int main(int argc'),
        ('  Position position;\n  std::unique_ptr<ThreadInfo> thread_info = std::make_unique<ThreadInfo>();', '  web_position = new Position;\n  web_info = new ThreadInfo;\n  Position& position = *web_position;\n  ThreadInfo* thread_info = web_info;')])
elif eng == 'halogen':
    endian('src/third-party/Pyrrhic/stdendian.h')
    sub('src/chessboard/board_state.cpp', [(f'from_chars(fen[{i}].begin(), fen[{i}].end(),', f'from_chars(fen[{i}].data(), fen[{i}].data() + fen[{i}].size(),') for i in (4, 5)] + [(f'if (ptr{i} != fen[{i+3}].end())', f'if (ptr{i} != fen[{i+3}].data() + fen[{i+3}].size())') for i in (1, 2)])
    p = os.path.join(root, 'src/uci/parse.h'); s = open(p).read(); s = s.replace('token.data(), token.end()', 'token.data(), token.data() + token.size()').replace('ptr != token.end()', 'ptr != token.data() + token.size()').replace('ptr == token.end()', 'ptr == token.data() + token.size()'); open(p, 'w').write(s)
    sub('src/utility/static_vector.h', [('typename decltype(elems_)::iterator', 'T*'), ('typename decltype(elems_)::const_iterator', 'const T*')])
    sub('src/network/network.cpp', [('INCBIN(Net, EVALFILE);', embed('gNetData', '../../verbatim.nn') + '\nconst unsigned int gNetSize = sizeof(gNetData);')])
    sub('src/search/thread.cpp', [('''    {
        std::lock_guard lock(mutex);
        tasks.push(std::move(func));
    }

    cv.notify_one();
''', '    func();\n')])
    p = os.path.join(root, 'src/search/thread.cpp'); s = open(p).read()
    a = s.index('    std::promise<SearchThread*> promise;'); b = s.index('void SearchThreadPool::stop_search()')
    open(p, 'w').write(s[:a] + '    search_threads.push_back(new SearchThread(search_threads.size(), shared_state));\n}\n\n' + s[b:])
    sub('src/uci/uci.h', [('#include <thread>', '#include <thread>\n#include "web.h"'), ('    std::thread main_search_thread;', '    web_thread main_search_thread;')])
    sub('src/uci/uci.cpp', [('main_search_thread = std::thread(', 'main_search_thread = web_thread(')])
    sub('src/search/transposition/table.cpp', [('#include <thread>', '#include <thread>\n#include "web.h"'), ('std::vector<std::thread>', 'std::vector<web_thread>')])
    sub('src/main.cpp', [('int main(int argc', 'static UCI::Uci* web_uci;\n' + LINE % 'web_uci->process_input(web_line);' + 'int main(int argc'), ('    UCI::UciOutput output;\n    SearchThreadPool pool { output, 1 };\n    UCI::Uci uci { version, pool, output };', '    static UCI::UciOutput output;\n    static SearchThreadPool& pool = *new SearchThreadPool(output, 1);\n    web_uci = new UCI::Uci(version, pool, output);\n    UCI::Uci& uci = *web_uci;'), ('    uci.process_input_stream(std::cin);\n', '')])
elif eng == 'berserk':
    endian('src/pyrrhic/stdendian.h')
    sub('src/nn/evaluate.c', [('INCBIN(Embed, EVALFILE);', embed('EmbedData', '../berserk-9b84c340af7e.nn').replace('extern "C" { ', '').replace('; }', ';', 1).replace('alignas', '_Alignas'))])
    p = os.path.join(root, 'src/thread.c'); s = open(p).read()
    a = s.index('// Wake a thread up'); b = s.index('// Build a thread')
    s = s[:a] + '''// There is only one thread here, so waking it runs the action straight away.
void ThreadWake(ThreadData* thread, int action) {
  if (action == THREAD_RESUME) return;
  thread->action = action;
  if (action == THREAD_TT_CLEAR) TTClearPart(thread->idx);
  else if (action == THREAD_SEARCH_CLEAR) SearchClearThread(thread);
  else if (action != THREAD_EXIT) MainSearch();
  thread->action = THREAD_SLEEP;
}

''' + s[b:]
    open(p, 'w').write(s)
    sub('src/thread.c', [('  ThreadIdle(thread);\n\n', ''), ('  pthread_create(&thread, NULL, ThreadInit, (void*) (intptr_t) i);\n', '  ThreadInit((void*) (intptr_t) i);\n'), ('  pthread_t thread;\n', '  pthread_t thread = 0;\n')])
    p = os.path.join(root, 'src/uci.c'); s = open(p).read(); assert s.count('  ThreadsExit();\n') == 1; open(p, 'w').write(s.replace('  ThreadsExit();\n', ''))
    sub('src/uci.c', [('void UCILoop() {\n  static char in[8192];\n\n  Board board;\n  ParseFen(START_FEN, &board);\n\n  setbuf(stdout, NULL);\n\n  Threads.searching = Threads.sleeping = 0;\n',
        'void uci_line(const char* s) {\n  strncpy(web_line, s, 8190);\n  web_has = 1;\n  UCILoop();\n}\n\nvoid UCILoop() {\n  static char in[8192];\n\n  static Board board;\n  static int web_first = 1;\n  if (web_first) {\n    web_first = 0;\n    ParseFen(START_FEN, &board);\n    setbuf(stdout, NULL);\n    Threads.searching = Threads.sleeping = 0;\n  }\n'),
        ('int ReadLine(char* in) {\n  if (fgets(in, 8192, stdin) == NULL)\n    return 0;\n', 'static char web_line[8192];\nstatic int web_has;\nint ReadLine(char* in) {\n  if (!web_has)\n    return 0;\n  web_has = 0;\n  strcpy(in, web_line);\n')])
elif eng == 'stormphrax':
    endian('3rdparty/pyrrhic/stdendian.h')
    sub('src/eval/nnue.cpp', [('    INCBIN(std::byte, defaultNet, SP_NETWORK_FILE);', '    alignas(64) const unsigned char g_defaultNetBytes[] = {\n#embed "../../permuted.nnue"\n    };\n    const std::byte* const g_defaultNetData = reinterpret_cast<const std::byte*>(g_defaultNetBytes);\n    const std::size_t g_defaultNetSize = sizeof(g_defaultNetBytes);')])
    sub('src/search.h', [('#include <thread>', '#include <thread>\n#include "web.h"'), ('std::vector<std::thread> m_threads', 'std::vector<web_thread> m_threads')] + [(f'm_{n}Barrier{{2}}', f'm_{n}Barrier{{1}}') for n in ('init', 'reset', 'idle', 'setup')])
    p = os.path.join(root, 'src/search.cpp'); s = open(p).read()
    a = s.index('        while (true) {\n            m_resetBarrier'); b = s.index('    Score Searcher::searchRoot(ThreadData& thread, bool actualSearch)')
    s = s[:a] + '    }\n\n' + s[b:]
    open(p, 'w').write(s)
    sub('src/search.cpp', [('        m_idleBarrier.arriveAndWait();\n        m_setupBarrier.arriveAndWait();\n', '        searchRoot(*m_threadData[0], true);\n')])
    sub('src/ttable.cpp', [('#include <thread>', '#include <thread>\n#include "web.h"'), ('std::vector<std::thread>', 'std::vector<web_thread>')])
    p = os.path.join(root, 'src/uci/uci.cpp'); s = open(p).read()
    s = s.replace('            for (std::string line{}; !m_quit && std::getline(std::cin, line);) {', '            for (std::string line{}; web_getline(line);) {').replace('#include "uci.h"', '#include "web.h"\n#include "uci.h"', 1)
    open(p, 'w').write(s)
    sub('src/uci/uci.cpp', [('            UciHandler handler{};\n            return handler.run(commands);', '            web_uci = new UciHandler;\n            return web_uci->run(commands);'), ('        i32 run(std::span<const std::string_view> commands) {', '        static UciHandler* web_uci;\n        void web_line_ready() { web_uci->run({}); }\n\n        i32 run(std::span<const std::string_view> commands) {')])
    sub('src/main.cpp', [('using namespace stormphrax;', 'namespace stormphrax::uci { void web_line_ready(); }\n#include "web.h"\n' + LINE % 'stormphrax::uci::web_line_ready();' + 'using namespace stormphrax;'), ('    eval::shutdown();\n', '')])
else: sys.exit('unknown engine')
