// Openings for the versus page: name|moves. From github.com/lichess-org/chess-openings (public domain), 4 to 10 moves each,
// kept only when an engine scored the position between -0.5 and +0.9. If this list changes, change SEEN in versus.html too.
const BOOK="Van Geet Opening: Jendrossek Gambit|Nc3 d5 f4 d4 Ne4 f5 Nf2 Nf6 Nf3 c5 b4\n\
Réti Opening: Anglo-Slav Variation, New York System|Nf3 Nf6 c4 c6 b3 d5 Bb2 Bf5 d3\n\
Réti Opening: Anglo-Slav Variation, New York System|Nf3 Nf6 c4 c6 b3 d5 Bb2 Bf5 e3\n\
King's Indian Attack, with Bf5|Nf3 Nf6 g3 d5 Bg2 c6 O-O Bf5 d3 e6 Nbd2\n\
King's Indian Attack, with Bf5|Nf3 Nf6 g3 d5 Bg2 c6 O-O Bf5 d3 e6 Nh4\n\
King's Indian Attack, with Bf5|Nf3 Nf6 g3 d5 Bg2 c6 O-O Bf5 d3 h6 c4 dxc4\n\
Réti Opening: Anglo-Slav Variation, with g3|Nf3 Nf6 g3 d5 Bg2 c6 O-O Bf5 d3 h6 c4 e6\n\
King's Indian Attack: Yugoslav Variation|Nf3 Nf6 g3 d5 Bg2 c6 O-O Bg4\n\
King's Indian Attack, with e6|Nf3 Nf6 g3 d5 Bg2 e6 O-O Be7\n\
King's Indian Attack: Wahls Defense|Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O d3 d5\n\
Zukertort Opening: Double Fianchetto Attack|Nf3 Nf6 g3 g6 b3 Bg7 Bb2 O-O Bg2 d6 O-O\n\
Pterodactyl Defense|Nf3 c5 c4 g6 d4 Bg7 e4 Qa5+ Nc3 d6\n\
Modern Defense: Semi-Averbakh Variation, Polish Variation|Nf3 c5 c4 g6 d4 Bg7 e4 Qb6\n\
Colle System: Rhamphorhynchus Variation|Nf3 c5 e3 g6 d4 Bg7 dxc5 Qa5+\n\
Réti Opening: Anglo-Slav Variation, Bled Variation|Nf3 d5 b3 Nf6 Bb2 g6 c4 c6\n\
Réti Opening: Anglo-Slav Variation|Nf3 d5 c4 c6 g3 Nf6 Bg2 e6 b3 Be7 Bb2\n\
Réti Opening: Anglo-Slav Variation, Bogoljubow Variation, Stonewall Line|Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O b3 c6 Bb2\n\
Queen's Gambit Declined: Orthodox Defense, Capablanca Variation|Nf3 d5 d4 Nf6 c4 e6 Nc3 Be7 Bg5 O-O e3 Nbd7 Rc1 b6 cxd5 exd5 Bb5\n\
Queen's Gambit Declined: Orthodox Defense, Rubinstein Attack|Nf3 d5 d4 Nf6 c4 e6 Nc3 Be7 Bg5 O-O e3 Nbd7 Rc1 c6 Qc2 Ne4\n\
Semi-Slav Defense: Normal Variation|Nf3 d5 e3 Nf6 c4 c6 Nc3 e6 b3 Bd6 Bb2 O-O d4 Nbd7\n\
Queen's Indian Defense, with e3|Nf3 d5 e3 Nf6 c4 e6 Nc3 Be7 d4 O-O b3 b6 cxd5 exd5 Bb2 Bb7 Bd3\n\
English Opening: Agincourt Defense, Neo-Catalan Declined|Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 c4 O-O b3 c5 e3 Nc6\n\
English Opening: Agincourt Defense, Neo-Catalan Declined|Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 c4 O-O b3 c5 e3 d4\n\
Zukertort Opening: Reversed Grünfeld|Nf3 d5 g3 c5 Bg2 Nc6 d4 Nf6 O-O\n\
Zukertort Opening: Reversed Grünfeld|Nf3 d5 g3 c5 Bg2 Nc6 d4 e6 O-O\n\
King's Indian Attack: Sicilian Variation|Nf3 d5 g3 c5 Bg2 Nf6 O-O e6 d3\n\
King's Indian Attack: Keres Variation|Nf3 d5 g3 c6 Bg2 Bg4 O-O Nd7 d4 Ngf6 c4 e6 cxd5 exd5 Nc3 Bd6\n\
Queen's Pawn Game: Symmetrical Variation, Pseudo-Catalan|Nf3 d5 g3 c6 Bg2 Nf6 O-O Bg4 d4 e6\n\
King's Indian Attack: Pachman System|Nf3 d5 g3 g6 Bg2 Bg7 O-O e5 d3 Ne7\n\
Zukertort Opening: Shabalov Gambit|Nf3 e6 c4 a6 Nc3 c5 g3 b5\n\
Modern Defense: Semi-Averbakh Variation, Pterodactyl Variation Accepted|Nf3 g6 d4 Bg7 e4 d6 c4 c5 dxc5 Qa5+\n\
Polish Opening: King's Indian Variation, Sokolsky Attack|b4 Nf6 Bb2 g6 c4 Bg7 e3 d6 Nf3 O-O d4\n\
Polish Opening: Rooks Swap Line|b4 e6 Bb2 Nf6 b5 a6 a4 axb5 axb5 Rxa1 Bxa1\n\
English Opening: Symmetrical Variation, Rubinstein Variation|c4 Nf6 Nc3 c5 g3 d5 cxd5 Nxd5 Bg2 Nc7\n\
English Opening: Anglo-Indian Defense|c4 Nf6 Nc3 d5 cxd5 Nxd5 Nf3 c5 e3 e6\n\
English Opening: Anglo-Grünfeld Defense, Korchnoi Variation|c4 Nf6 Nc3 d5 cxd5 Nxd5 Nf3 g6 g3 Bg7 Bg2 e5\n\
English Opening: Anglo-Indian Defense, Anglo-Grünfeld Variation|c4 Nf6 Nc3 d5 cxd5 Nxd5 g3 g6 Bg2 Nb6\n\
English Opening: Anglo-Indian Defense, Anglo-Grünfeld Variation|c4 Nf6 Nc3 d5 cxd5 Nxd5 g3 g6 Bg2 Nxc3\n\
English Opening: Symmetrical Variation, Mecking Variation|c4 Nf6 Nf3 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 O-O O-O d4\n\
Réti Opening: Anglo-Slav Variation, Capablanca Variation|c4 Nf6 Nf3 c6 b3 d5 Bb2 Bg4 d3\n\
Réti Opening: Anglo-Slav Variation, Capablanca Variation|c4 Nf6 Nf3 c6 b3 d5 Bb2 Bg4 e3\n\
English Opening: Romanishin Gambit|c4 Nf6 Nf3 e6 g3 a6 Bg2 b5\n\
English Opening: Symmetrical Variation, Duchamp Variation|c4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O c5 Nc3 Nc6 d3\n\
English Opening: Anglo-Indian Defense, King's Indian Formation, Double Fianchetto|c4 Nf6 Nf3 g6 g3 b6 Bg2 Bb7\n\
Réti Opening: Anglo-Slav Variation, London Defensive System|c4 Nf6 g3 c6 Nf3 d5 b3 Bf5 Bb2\n\
Réti Opening: Anglo-Slav Variation, London Defensive System|c4 Nf6 g3 c6 Nf3 d5 b3 Bf5 Bg2 e6 Bb2\n\
Réti Opening: Anglo-Slav Variation, Torre System|c4 Nf6 g3 c6 Nf3 d5 b3 Bg4 Bb2\n\
Réti Opening: Anglo-Slav Variation, Torre System|c4 Nf6 g3 c6 Nf3 d5 b3 Bg4 Bg2 e6 Bb2\n\
Réti Opening: Anglo-Slav Variation, with dxc4|c4 Nf6 g3 c6 Nf3 d5 b3 dxc4\n\
Neo-Grünfeld Defense: Exchange Variation|c4 Nf6 g3 g6 Bg2 Bg7 d4 d5 cxd5 Nxd5 Nf3\n\
English Opening: Symmetrical Variation, Double Fianchetto|c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O b3\n\
English Opening: Symmetrical Variation, Botvinnik System Reversed, with Nf3|c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 e5 O-O Nge7 a3\n\
English Opening: Symmetrical Variation, Botvinnik System Reversed, with Nf3|c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 e5 O-O Nge7 d3 d6\n\
English Opening: Symmetrical Variation, Botvinnik System Reversed, with Nf3|c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 e5 O-O d6\n\
English Opening: Symmetrical Variation, Botvinnik System Reversed, with e3|c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 e3 e5\n\
Tarrasch Defense: Symmetrical Variation|c4 c5 Nf3 Nc6 Nc3 Nf6 e3 e6 d4 d5 cxd5 exd5\n\
English Opening: Symmetrical Variation, Three Knights, Fianchetto Variation|c4 c5 Nf3 Nc6 g3 g6 Bg2 Bg7 O-O d6 Nc3\n\
English Opening: Symmetrical Variation, Three Knights, Fianchetto Variation|c4 c5 Nf3 Nc6 g3 g6 Bg2 Bg7 O-O e6 Nc3\n\
English Opening: Symmetrical Variation|c4 c5 Nf3 Nf6 Nc3 Nc6 g3 d5 d4 cxd4\n\
Queen's Gambit Declined: Semi-Tarrasch Defense|c4 c5 Nf3 Nf6 Nc3 Nc6 g3 d5 d4 e6\n\
English Opening: Symmetrical Variation, Four Knights Variation, Keres-Parma System|c4 c5 Nf3 Nf6 Nc3 Nc6 g3 e6\n\
English Opening: Symmetrical Variation, Rubinstein Variation|c4 c5 Nf3 Nf6 Nc3 d5 cxd5 Nxd5 g3 Nc6 Bg2 Nc7\n\
English Opening: Symmetrical Variation, Botvinnik System|c4 c5 e4 Nc6 Nc3 g6 g3 Bg7 Bg2\n\
English Opening: Symmetrical Variation, Ultra-Symmetrical Variation|c4 c5 g3 g6 Bg2 Bg7 Nc3 Nc6\n\
Réti Opening: Anglo-Slav Variation, Gurevich System|c4 c6 Nf3 d5 e3 Nf6 Nc3 Nbd7 Qc2\n\
Réti Opening: Anglo-Slav Variation, Gurevich System|c4 c6 Nf3 d5 e3 Nf6 Nc3 Nbd7 b3 e5\n\
Réti Opening: Anglo-Slav Variation, Gurevich System|c4 c6 Nf3 d5 e3 Nf6 Nc3 e6 b3 Bd6\n\
Réti Opening: Anglo-Slav Variation, with g3|c4 c6 Nf3 d5 g3 Nf6 Bg2 Bf5 O-O e6 d3\n\
Réti Opening: Anglo-Slav Variation, with g3|c4 c6 Nf3 d5 g3 Nf6 Bg2 dxc4\n\
Réti Opening: Anglo-Slav Variation, with g3|c4 c6 Nf3 d5 g3 Nf6 b3 g6\n\
English Opening: King's English Variation, Troger Defense|c4 e5 Nc3 Nc6 g3 d6 Bg2 Be6\n\
English Opening: King's English Variation, Hungarian Attack|c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 Rb1\n\
English Opening: King's English Variation, Botvinnik System|c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 e4\n\
English Opening: King's English Variation, Bremen-Hort Variation|c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e3 d6 Nge2 Be6\n\
English Opening: Closed, Taimanov Variation|c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e3 d6 Nge2 Nh6\n\
English Opening: Closed, Taimanov Variation|c4 e5 Nc3 Nc6 g3 g6 Rb1 Nh6 Bg2 Bg7\n\
English Opening: King's English Variation, Four Knights Variation, Bradley Beach Variation|c4 e5 Nc3 Nf6 Nf3 Nc6 d4 e4\n\
English Opening: King's English Variation, Four Knights Variation|c4 e5 Nc3 Nf6 Nf3 Nc6 d4 exd4 Nxd4 Bb4 Bg5 h6 Bh4 Bxc3+ bxc3 Ne5\n\
English Opening: King's English Variation, Four Knights Variation, Quiet Line|c4 e5 Nc3 Nf6 Nf3 Nc6 e3 Bb4 Qc2 Bxc3\n\
English Opening: King's English Variation, Four Knights Variation, Quiet Line|c4 e5 Nc3 Nf6 Nf3 Nc6 e3 Bb4 Qc2 O-O Nd5 Re8 Qf5\n\
English Opening: King's English Variation, Four Knights Variation, Fianchetto Line|c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 Bg2 Bxc3 dxc3 d6 O-O O-O\n\
English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with .. d6|c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bc5 d3 d6 Bg2 O-O O-O\n\
English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with .. d6, a6|c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bc5 d3 d6 Bg2 a6\n\
English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with .. d6, h6|c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bc5 d3 d6 Bg2 h6\n\
English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with Bc5|c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Bc5\n\
English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with Nb6|c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6\n\
English Opening: King's English Variation, Bellon Gambit|c4 e5 Nc3 Nf6 Nf3 e4 Ng5 b5\n\
English Opening: King's English Variation, Adhiban Gambit|c4 e5 Nc3 Nf6 Nf3 e4 Ng5 c6\n\
English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, Delayed .. Nc6|c4 e5 Nc3 Nf6 g3 Bb4 Bg2 O-O Nf3 Re8 O-O e4 Nd4 Nc6\n\
English Opening: King's English Variation, Reversed Closed Sicilian|c4 e5 Nc3 Nf6 g3 Bb4 e4 O-O Nge2 Nc6 Bg2\n\
English Opening: King's English Variation, Two Knights Variation, Keres Variation|c4 e5 Nc3 Nf6 g3 Bc5 Bg2 c6\n\
English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with .. d6, Be7|c4 e5 Nc3 Nf6 g3 Nc6 Bg2 d6 d3 Be7 Nf3 O-O\n\
English Opening: King's English Variation, Reversed Closed Sicilian|c4 e5 g3 Nf6 Bg2 Nc6 Nc3 Bb4 Nd5\n\
English Opening: King's English Variation, Reversed Closed Sicilian|c4 e5 g3 Nf6 Bg2 Nc6 Nc3 Bb4 e4 d6 Nge2 Bg4\n\
English Opening: King's English Variation, Four Knights Variation, Fianchetto Line|c4 e5 g3 Nf6 Bg2 d5 cxd5 Nxd5 Nf3 Nc6 d3 Be7 O-O O-O\n\
English Opening: Anglo-Indian Defense, Queen's Indian Variation|c4 e6 Nc3 Nf6 Nf3 b6 e4 Bb7 Bd3\n\
English Opening: Anglo-Indian Defense, Flohr-Mikenas-Carls Variation, Nei Gambit|c4 e6 Nc3 Nf6 e4 c5 e5 Ng8\n\
English Opening: Symmetrical Variation, Anti-Benoni Variation, Geller Variation|c4 e6 Nf3 Nf6 Nc3 c5 d4 Nc6 g3 cxd4 Nxd4 Qb6\n\
English Opening: Symmetrical Variation, Anti-Benoni Variation, Spielmann Defense|c4 e6 Nf3 Nf6 Nc3 c5 d4 cxd4 Nxd4 Nc6\n\
English Opening: Symmetrical Variation, Hedgehog Defense|c4 e6 Nf3 Nf6 Nc3 c5 g3 b6 Bg2 Bb7 O-O Be7\n\
English Opening: Agincourt Defense, Wimpy System|c4 e6 Nf3 Nf6 b3 d5 Bb2 c5 e3\n\
English Opening: Anglo-Indian Defense, Queen's Indian Formation|c4 e6 Nf3 Nf6 g3 b6 Bg2 Bb7\n\
English Opening: Agincourt Defense, Catalan Defense, Semi-Slav Defense|c4 e6 Nf3 Nf6 g3 d5 Bg2 c6\n\
English Opening: Agincourt Defense, Catalan Defense Accepted|c4 e6 Nf3 Nf6 g3 d5 Bg2 dxc4\n\
English Opening: Symmetrical, Hedgehog, Flexible Formation|c4 e6 Nf3 c5 Nc3 Nf6 g3 b6 Bg2 Bb7 O-O Be7 d4 cxd4 Qxd4 d6 Rd1 a6 b3 Nbd7\n\
English Opening: Agincourt Defense|c4 e6 Nf3 d5 b3 Nf6 Bb2 Be7 e3 O-O d4\n\
English Opening: Agincourt Defense, Bogoljubow Defense|c4 e6 Nf3 d5 g3 Nf6 Bg2 Bd6\n\
English Opening: Agincourt Defense, Neo-Catalan Declined|c4 e6 Nf3 d5 g3 Nf6 Bg2 Be7 O-O O-O b3\n\
English Opening: Agincourt Defense, Keres Defense|c4 e6 Nf3 d5 g3 Nf6 Bg2 Be7 O-O c5 cxd5 Nxd5 Nc3 Nc6\n\
English Opening: Agincourt Defense, Neo-Catalan Declined, Early b3|c4 e6 Nf3 d5 g3 Nf6 Bg2 Be7 b3 b6\n\
English Opening: Agincourt Defense, Neo-Catalan Declined, Early b3|c4 e6 Nf3 d5 g3 Nf6 Bg2 Be7 b3 c5\n\
Catalan Opening: Closed|c4 e6 Nf3 d5 g3 Nf6 Bg2 Be7 d4 O-O O-O c6\n\
King's Indian Attack: Yugoslav Variation|c4 e6 Nf3 d5 g3 Nf6 Bg2 b6 O-O\n\
English Opening: Agincourt Defense, Tarrasch Defense|c4 e6 Nf3 d5 g3 Nf6 Bg2 c5 b3 Nc6 O-O Be7\n\
English Opening: Agincourt Defense, Catalan Defense|c4 e6 Nf3 d5 g3 b6 Bg2 Bb7 O-O\n\
English Defense: Hartlaub Gambit Declined|c4 e6 d4 b6 Nc3 Bb7 e4 f5 d5\n\
English Opening: Symmetrical Variation, Anti-Benoni Variation, Spielmann Defense|c4 e6 d4 c5 Nf3 cxd4 Nxd4 Nf6\n\
English Opening: King's English Variation, Botvinnik System, Prickly Pawn Pass System|c4 g6 Nc3 Bg7 g3 Nf6 Bg2 O-O e4 d6 Nge2 e5 O-O c6 d3 a6\n\
Mikenas Defense: Pozarek Gambit|d4 Nc6 c4 e5 dxe5 Nxe5 Nc3 Nxc4\n\
Trompowsky Attack: Edge Variation, Hergert Gambit|d4 Nf6 Bg5 Ne4 Bh4 c6 Nd2 Qa5 c3 Nxd2 Qxd2 d5 e4\n\
Trompowsky Attack: Edge Variation, Hergert Gambit|d4 Nf6 Bg5 Ne4 Bh4 d5 f3 Nf6 Nc3 Bf5 e4\n\
Trompowsky Attack: Raptor Variation, Hergert Gambit|d4 Nf6 Bg5 Ne4 h4 Nxg5 hxg5 e5\n\
Richter-Veresov Attack: Two Knights System, Grünfeld Defense|d4 Nf6 Nc3 d5 Bg5 Nbd7 Nf3 g6\n\
Pseudo Queen's Indian Defense|d4 Nf6 Nf3 b6 e3 Bb7 Bd3 e6 Nbd2 c5 b3 Be7\n\
Marienbad System: Berg Variation|d4 Nf6 Nf3 b6 g3 Bb7 Bg2 c5 c4 cxd4 Qxd4\n\
London System: Poisoned Pawn Variation|d4 Nf6 Nf3 d5 Bf4 c5 e3 Qb6 Nc3\n\
Queen's Indian Defense, with e3|d4 Nf6 Nf3 d5 c4 e6 e3 b6 b3 Bb7 Bd3 Nbd7 O-O Bd6 Bb2 O-O Nbd2\n\
Torre Attack: Classical Defense, Petrosian Gambit|d4 Nf6 Nf3 e6 Bg5 c5 e3 b6 d5\n\
Queen's Pawn Game: Torre Attack, Breyer Variation|d4 Nf6 Nf3 e6 Bg5 d5 e3 c5 c3 Qb6\n\
Queen's Gambit Declined: Capablanca Variation|d4 Nf6 Nf3 e6 c4 d5 Bg5 c6 Nbd2 Nbd7 e3\n\
Queen's Indian Defense, with e3|d4 Nf6 Nf3 e6 e3 b6 Bd3 Bb7 Nbd2 c5 b3 Be7 Bb2 d6 O-O O-O c4\n\
Queen's Indian Defense, with e3|d4 Nf6 Nf3 e6 e3 b6 Bd3 Bb7 O-O Be7 c4 O-O Nc3\n\
Queen's Pawn Game: Colle System|d4 Nf6 Nf3 e6 e3 b6 Bd3 Bb7 O-O c5 b3 Be7 Bb2 O-O Nbd2 d5\n\
Queen's Indian Defense, with e3|d4 Nf6 Nf3 e6 e3 b6 Bd3 Bb7 O-O c5 c4 Be7\n\
Rubinstein Opening: Bogoljubow Defense|d4 Nf6 Nf3 e6 e3 c5 Bd3 d5 b3 Nc6 O-O Bd6 Bb2 O-O\n\
Rubinstein Opening: Classical Defense|d4 Nf6 Nf3 e6 e3 c5 Bd3 d5 b3 Nc6 O-O Be7 Bb2 O-O\n\
Queen's Pawn Game: Colle System, Traditional Colle|d4 Nf6 Nf3 e6 e3 c5 Bd3 d5 c3\n\
London System, with Bd3|d4 Nf6 Nf3 g6 Bf4 Bg7 e3 d6 Bd3\n\
London System, with Be2|d4 Nf6 Nf3 g6 Bf4 Bg7 e3 d6 Be2 O-O\n\
London System, with Be2|d4 Nf6 Nf3 g6 Bf4 Bg7 e3 d6 h3 c5 Be2\n\
Torre Attack: Fianchetto Defense, Euwe Variation|d4 Nf6 Nf3 g6 Bg5 Bg7 Nbd2 c5\n\
Queen's Pawn Game: Torre Attack, Grünfeld Variation, Main Line|d4 Nf6 Nf3 g6 Bg5 Bg7 Nbd2 d5 e3 O-O\n\
Queen's Pawn Game: Barry Attack, Tarzan Attack|d4 Nf6 Nf3 g6 Nc3 d5 Bf4 Bg7 Qd2\n\
Queen's Pawn Game: Barry Attack, Grünfeld Variation|d4 Nf6 Nf3 g6 Nc3 d5 Bf4 Bg7 e3 O-O Be2\n\
King's Indian Defense: Semi-Classical Variation, Hollywood Variation|d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O e3 d6 Be2 Nc6\n\
Grünfeld Defense: Exchange Variation, Modern Exchange Variation|d4 Nf6 Nf3 g6 c4 Bg7 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5 Rb1\n\
Grünfeld Defense: Exchange Variation, Modern Exchange Variation, Kramnik's Line|d4 Nf6 Nf3 g6 c4 Bg7 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 c5 h3\n\
Neo-Grünfeld Defense: Delayed Exchange Variation|d4 Nf6 Nf3 g6 c4 Bg7 g3 O-O Bg2 d5 cxd5 Nxd5 O-O c5 dxc5\n\
Indian Defense: Colle System, King's Indian Variation|d4 Nf6 Nf3 g6 e3 Bg7 Bd3 d6\n\
Neo-Grünfeld Defense: Classical Variation, Polgar Variation|d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d5 c4 Nc6\n\
Neo-Grünfeld Defense: Classical Variation, Modern Defense|d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d5 c4 dxc4\n\
English Opening: Symmetrical Variation, Anti-Benoni Variation, Kasparov-Vaganian Gambit|d4 Nf6 c4 c5 Nf3 cxd4 Nxd4 e5 Nb5 d5\n\
Benko Gambit: Nescafe Frappe Attack|d4 Nf6 c4 c5 d5 b5 cxb5 a6 Nc3 axb5 e4 b4 Nb5 d6 Bc4\n\
Benko Gambit Accepted: Pawn Return Variation|d4 Nf6 c4 c5 d5 b5 cxb5 a6 b6\n\
Benko Gambit: Nd2 Variation|d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 Nf3 g6 Nd2\n\
Benko Gambit: Fianchetto Variation|d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 Nf3 g6 g3\n\
Benko Gambit Accepted: Yugoslav|d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4\n\
Benko Gambit Accepted: Yugoslav|d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 g6 Nc3 Bxa6 e4 Bxf1 Kxf1 d6 Nge2\n\
Benko Gambit|d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 g6 Nc3 Bxa6 e4 Bxf1 Kxf1 d6 g3\n\
Benko Gambit Accepted: Central Storming Variation|d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 g6 Nc3 Bxa6 f4\n\
Benko Gambit Accepted: Fianchetto Variation|d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 g6 Nc3 Bxa6 g3 d6 Bg2 Bg7 Nf3\n\
Benko Gambit Accepted: Modern Variation|d4 Nf6 c4 c5 d5 b5 cxb5 a6 e3\n\
Benko Gambit Accepted: Dlugy Variation|d4 Nf6 c4 c5 d5 b5 cxb5 a6 f3\n\
Benoni Defense: Classical Variation, Czerniak Defense, Tal Line|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O Re8 Nd2 Nbd7\n\
Benoni Defense: Classical Variation, Full Line|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O a6 a4\n\
Benoni Defense: King's Pawn Line, with Be3|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f3 Bg7 Be3\n\
Benoni Defense: King's Pawn Line, with Bg5|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f3 Bg7 Bg5\n\
Benoni Defense: King's Pawn Line, with Nge2|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f3 Bg7 Nge2\n\
Benoni Defense: Taimanov Variation|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Bb5+\n\
Benoni Defense: Four Pawns Attack, Main Line|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Nf3 O-O Be2 Nbd7 O-O Re8\n\
Benoni Defense: Four Pawns Attack, Main Line|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Nf3 O-O Be2 Re8\n\
Benoni Defense: Mikenas Variation|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 e5\n\
Grünfeld Defense: Three Knights Variation, Burille Variation, Reversed Tarrasch|d4 Nf6 c4 c5 e3 g6 Nc3 Bg7 Nf3 O-O Be2 cxd4 exd4 d5 O-O Nc6\n\
King's Indian Defense: Orthodox Variation, Positional Defense|d4 Nf6 c4 d6 Nc3 Nbd7 e4 e5 Nf3 g6 Be2 Bg7 O-O O-O\n\
Old Indian Defense: Duz-Khotimirsky Variation|d4 Nf6 c4 d6 Nc3 e5 e3 Nbd7 Bd3\n\
Indian Defense: Budapest Gambit Accepted, Main Line, Alekhine Variation, Abonyi Variation|d4 Nf6 c4 e5 dxe5 Ng4 e4 Nxe5\n\
Indian Defense: Budapest Gambit Accepted, Main Line, Alekhine Variation, Tartakower Defense|d4 Nf6 c4 e5 dxe5 Ng4 e4 d6\n\
Nimzo-Indian Defense: Leningrad Variation, Averbakh Gambit|d4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 Bh4 c5 d5 b5\n\
Nimzo-Indian Defense: Leningrad Variation, Benoni Defense|d4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 Bh4 c5 d5 d6\n\
Nimzo-Indian Defense: St. Petersburg Variation|d4 Nf6 c4 e6 Nc3 Bb4 Nf3 Bxc3+ bxc3 b6 e3 Bb7 Bd3 O-O O-O\n\
Nimzo-Indian Defense: St. Petersburg Variation|d4 Nf6 c4 e6 Nc3 Bb4 Nf3 b6 e3 Ne4 Qc2 Bb7 Bd3 Bxc3+ bxc3 f5 O-O\n\
Nimzo-Indian Defense: Three Knights Variation, Euwe Variation|d4 Nf6 c4 e6 Nc3 Bb4 Nf3 c5 d5 Ne4\n\
Nimzo-Indian Defense: Romanishin Variation|d4 Nf6 c4 e6 Nc3 Bb4 Nf3 c5 g3 O-O Bg2\n\
Nimzo-Indian Defense: Romanishin Variation, English Hybrid|d4 Nf6 c4 e6 Nc3 Bb4 Nf3 c5 g3 cxd4 Nxd4 O-O Bg2 d5 cxd5 Nxd5\n\
Nimzo-Indian Defense: Spielmann Variation, Stahlberg Variation|d4 Nf6 c4 e6 Nc3 Bb4 Qb3 c5 dxc5 Nc6 Nf3 Ne4 Bd2 Nxc5 Qc2 f5 g3\n\
Nimzo-Indian Defense: Spielmann Variation, Carlsbad Variation|d4 Nf6 c4 e6 Nc3 Bb4 Qb3 c5 dxc5 Nc6 Nf3 Ne4 Bd2 Nxd2\n\
Nimzo-Indian Defense: Classical Variation, Zurich Variation|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 Nc6 Nf3 O-O e3\n\
Nimzo-Indian Defense: Classical Variation, Zurich Variation|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 Nc6 Nf3 d6 Bd2\n\
Nimzo-Indian Defense: Classical Variation, Vitolins-Adorjan Gambit|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b5\n\
Nimzo-Indian Defense: Classical Variation, Keres Defense|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6\n\
Nimzo-Indian Defense: Classical Variation, Berlin Variation|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O e3 d5 Nf3 c5\n\
Nimzo-Indian Defense: Classical Variation, Berlin Variation, Macieja System|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 c5 dxc5 O-O a3 Bxc5 Nf3 b6\n\
Nimzo-Indian Defense: Classical Variation, Noa Variation, Botvinnik Variation|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3 Bxc3+ Qxc3 Nc6\n\
Nimzo-Indian Defense: Classical Variation, Noa Variation, San Remo Variation|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3 Bxc3+ Qxc3 Ne4 Qc2 Nc6 e3 e5\n\
Nimzo-Indian Defense: Classical Variation, Modern Variation|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3 Bxc3+ Qxc3 Ne4 Qc2 c5\n\
Nimzo-Indian Defense: Classical Variation, Romanishin Gambit|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3 Bxc3+ Qxc3 c5\n\
Nimzo-Indian Defense: Classical Variation, Belyavsky Gambit|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5 Qxd5 Nf3 Qf5 Qd1 e5\n\
Nimzo-Indian Defense: Classical Variation, Noa Variation|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5 exd5\n\
Nimzo-Indian Defense: Sämisch Variation|d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 O-O\n\
Nimzo-Indian Defense: Sämisch Variation, O'Kelly Variation|d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 b6\n\
Nimzo-Indian Defense: Rubinstein System, Taimanov Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 Nc6\n\
Nimzo-Indian Defense: St. Petersburg Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 Ne4 Qc2 f5 Nf3 b6 Bd3 Bb7\n\
Nimzo-Indian Defense: St. Petersburg Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 c5 Nf3 b6 O-O Bb7 Na4 Qe7\n\
Nimzo-Indian Defense: Ragozin Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 Nc6 O-O dxc4\n\
Nimzo-Indian Defense: Normal Variation, Schlechter Defense|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 b6\n\
Nimzo-Indian Defense: Normal Variation, Gligoric System|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nbd7\n\
Nimzo-Indian Defense: Normal Variation, Bernstein Defense|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 dxc4 Bxc4\n\
Nimzo-Indian Defense: Normal Variation, Gligoric System, Bernstein Defense|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 dxc4 Bxc4 cxd4\n\
Nimzo-Indian Defense: Normal Variation, Gligoric System, Keres Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O b6\n\
Nimzo-Indian Defense: Normal Variation, Gligoric System, Bronstein Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O dxc4 Bxc4 Nbd7\n\
Nimzo-Indian Defense: Normal Variation, Gligoric System, Smyslov Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O dxc4 Bxc4 Qe7\n\
Nimzo-Indian Defense: Normal Variation, Gligoric System, Exchange Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O dxc4 Bxc4 cxd4 exd4\n\
Nimzo-Indian Defense: Normal Variation, Botvinnik System|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 a3 Bxc3+ bxc3\n\
Nimzo-Indian Defense: Simagin Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Ne2 d5 a3 Bd6\n\
Nimzo-Indian Defense: Normal Variation, Ragozin Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Nf3 d5 Bd2 Nc6 a3\n\
Nimzo-Indian Defense: Normal Variation, Sämisch Deferred|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Nf3 d5 a3\n\
Nimzo-Indian Defense: Sämisch Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O a3 Bxc3+ bxc3\n\
Nimzo-Indian Defense: St. Petersburg Variation, with Ne4|d4 Nf6 c4 e6 Nc3 Bb4 e3 b6 Bd3 Bb7 Nf3 Ne4\n\
Nimzo-Indian Defense: St. Petersburg Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 b6 Bd3 Bb7 Nf3 O-O O-O c5 Na4 cxd4 a3 Be7\n\
Nimzo-Indian Defense: Normal Variation, Schlechter Defense|d4 Nf6 c4 e6 Nc3 Bb4 e3 b6 Bd3 Bb7 Nf3 O-O O-O d5\n\
Nimzo-Indian Defense: St. Petersburg Variation, Fischer Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 b6 Ne2 Ba6\n\
Nimzo-Indian Defense: St. Petersburg Variation, American Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 b6 Ne2 Ne4\n\
Nimzo-Indian Defense: St. Petersburg Variation, Romanishin-Psakhis Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 b6 Ne2 c5 a3 Ba5\n\
Nimzo-Indian Defense: Rubinstein System, Hübner Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Nc6 Nf3 Bxc3+ bxc3 d6 O-O O-O\n\
Nimzo-Indian Defense: Sämisch Variation, Capablanca Variation|d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Nc6 a3 Bxc3+ bxc3 O-O Ne2 b6 e4 Ne8\n\
Nimzo-Indian Defense: Rubinstein System, Rubinstein Variation, Main Line|d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Ne2 cxd4 exd4 O-O a3\n\
Nimzo-Indian Defense: Rubinstein System, Rubinstein Variation, Sherbakov Attack|d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Ne2 cxd4 exd4 O-O c5\n\
Nimzo-Indian Defense: Sämisch Variation, Romanovsky Variation|d4 Nf6 c4 e6 Nc3 Bb4 f3 d5 a3 Bxc3+ bxc3 c5 cxd5 Nxd5 dxc5 f5\n\
Nimzo-Indian Defense: Sämisch Variation, Botvinnik Variation|d4 Nf6 c4 e6 Nc3 Bb4 f3 d5 a3 Bxc3+ bxc3 c5 e3 O-O cxd5 Nxd5\n\
Tarrasch Defense: Classical Variation, Bogoljubow Variation|d4 Nf6 c4 e6 Nc3 c5 Nf3 d5 cxd5 exd5 g3 Nc6 Bg2 Be7 O-O O-O Bg5 Be6 Rc1 c4\n\
Queen's Gambit Declined: Lasker Defense|d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 e3 Ne4\n\
Queen's Gambit Declined: Orthodox Defense, Pillsbury Variation|d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 b6 cxd5 exd5 Bd3\n\
Queen's Gambit Declined: Neo-Orthodox Variation|d4 Nf6 c4 e6 Nc3 d5 Bg5 Be7 e3 O-O Rc1\n\
Queen's Gambit Declined: Harrwitz Attack, Two Knights Defense, Blockade Line|d4 Nf6 c4 e6 Nc3 d5 Nf3 Be7 Bf4 O-O e3 Nbd7 c5\n\
Queen's Gambit Declined: Orthodox Defense, Rubinstein Attack|d4 Nf6 c4 e6 Nc3 d5 Nf3 Be7 Bg5 O-O e3 Nbd7 Rc1 c6 a3 a6 Qc2\n\
Queen's Gambit Declined: Exchange Variation, Chameleon Variation|d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5 Be7 e3 O-O Bd3 Nbd7 Qc2 Re8 Nge2 Nf8 O-O-O\n\
Queen's Gambit Declined: Exchange Variation, Carlsen Variation|d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5 Be7 e3 h6 Bh4 Bg4\n\
Queen's Gambit Declined: Exchange Variation, Reshevsky Variation|d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5 c6 Qc2 Be7 e3 Nbd7 Bd3\n\
Queen's Gambit Declined: Exchange Variation, Reshevsky Variation|d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5 c6 Qc2 Be7 e3 O-O Bd3 h6 Bh4\n\
Queen's Gambit Declined: Exchange Variation, Positional Variation|d4 Nf6 c4 e6 Nc3 d5 cxd5 exd5 Bg5 c6 e3 Be7\n\
Bogo-Indian Defense: Retreat Variation|d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Be7\n\
Bogo-Indian Defense: Exchange Variation|d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Bxd2+\n\
Bogo-Indian Defense: Haiti Variation|d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Nc6\n\
Bogo-Indian Defense: Nimzowitsch Variation|d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7\n\
Queen's Indian Defense: Yates Variation|d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 a5 g3 b6 Bg2 Bb7\n\
Bogo-Indian Defense: Vitolins Variation|d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 c5\n\
Queen's Indian Defense, with e3|d4 Nf6 c4 e6 Nf3 Bb4+ Nbd2 b6 a3 Bxd2+ Qxd2 Bb7 e3\n\
Queen's Indian Defense, with e3, Bb4+ Line|d4 Nf6 c4 e6 Nf3 Bb4+ Nbd2 b6 e3 Bb7\n\
Nimzo-Indian Defense: Three Knights Variation, Shocron Gambit|d4 Nf6 c4 e6 Nf3 Bb4+ Nc3 c5 d5 b5\n\
Queen's Indian Defense: Kasparov Variation|d4 Nf6 c4 e6 Nf3 b6 Nc3 Bb4 Bg5 h6 Bh4 Bb7\n\
Queen's Indian Defense: Kasparov Variation, Botvinnik Attack|d4 Nf6 c4 e6 Nf3 b6 Nc3 Bb7 Bg5 h6 Bh4 g5 Bg3 Nh5\n\
Queen's Indian Defense: Kasparov-Petrosian Variation, Polovodin Gambit|d4 Nf6 c4 e6 Nf3 b6 Nc3 Bb7 a3 d5 cxd5 Nxd5 e4\n\
Queen's Gambit Declined: Pillsbury Attack|d4 Nf6 c4 e6 Nf3 b6 Nc3 d5 cxd5 exd5 Bg5 Be7 e3 O-O Bd3 Bb7 Ne5\n\
Queen's Indian Defense: Petrosian Variation, Farago Defense|d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 Qc2 Bb7\n\
Queen's Indian Defense: Kasparov-Petrosian Variation, Marco Defense|d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 Be7\n\
Queen's Indian Defense: Kasparov-Petrosian Variation, Andersson Variation|d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 Ne4\n\
Queen's Indian Defense: Kasparov-Petrosian Variation, Romanishin Attack|d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 Nxd5 Bd2\n\
Queen's Indian Defense: Kasparov-Petrosian Variation, Rashkovsky Attack|d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 Nxd5 Qa4+\n\
Queen's Indian Defense: Kasparov-Petrosian Variation, Kasparov Attack|d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 Nxd5 Qc2\n\
Queen's Indian Defense: Kasparov-Petrosian Variation, Petrosian Attack|d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 Nxd5 e3\n\
Queen's Indian Defense: Kasparov-Petrosian Variation, Classical Variation|d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 exd5\n\
Queen's Indian Defense: Kasparov-Petrosian Variation, Hedgehog Variation|d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 g6\n\
Queen's Indian Defense: Spassky System|d4 Nf6 c4 e6 Nf3 b6 e3 Bb7 Bd3 c5 Nc3 cxd4 exd4 Be7 O-O d5 cxd5 Nxd5\n\
Queen's Indian Defense: Averbakh Variation|d4 Nf6 c4 e6 Nf3 b6 e3 Bb7 Bd3 c5 O-O Be7 b3 O-O Bb2 cxd4 Nxd4\n\
Queen's Indian Defense: Spassky System|d4 Nf6 c4 e6 Nf3 b6 e3 Bb7 Bd3 d5\n\
Queen's Indian Defense: Fianchetto Variation, Nimzowitsch Variation, Nimzowitsch Attack|d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 Qa4\n\
Queen's Indian Defense: Fianchetto Variation, Nimzowitsch Variation, Timman's Line|d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 Qb3\n\
Queen's Indian Defense: Fianchetto Variation, Check Variation, Intermezzo Line|d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7\n\
Queen's Indian Defense: Fianchetto Variation, Check Variation, Modern Line|d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Qe7\n\
Queen's Indian Defense: Riumin Variation|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Bb4+ Bd2 Be7 O-O O-O Nc3 d5\n\
Bogo-Indian Defense: Monticelli Trap|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Bb4+ Bd2 Bxd2+ Qxd2 O-O Nc3 Ne4 Qc2 Nxc3 Ng5\n\
Queen's Indian Defense: Capablanca Variation|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Bb4+ Nbd2 O-O O-O a5\n\
Queen's Indian Defense: Capablanca Variation|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Bb4+ Nbd2 O-O O-O d5\n\
Queen's Indian Defense: Opocensky Variation|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 Nc3 Ne4 Bd2\n\
Queen's Indian Defense: Classical Variation, Tiviakov Defense|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O Nc3 Na6\n\
Queen's Indian Defense: Classical Variation, Traditional Variation, Main Line|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O Nc3 Ne4 Qc2 Nxc3 Qxc3\n\
Queen's Indian Defense: Classical Variation, Traditional Variation, Nimzowitsch Line|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O Nc3 d5\n\
Queen's Indian Defense: Fianchetto Variation, Kramnik Variation|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O Re1\n\
Queen's Indian Defense: Euwe Variation|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O b3\n\
Queen's Indian Defense: Classical Variation, Taimanov Gambit|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O d5 exd5 Nd4\n\
Queen's Indian Defense: Classical Variation, Polugaevsky Gambit|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O d5 exd5 Nh4\n\
Queen's Indian Defense: Buerger Variation|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 c5 d5 exd5 Ng5\n\
Queen's Indian Defense: Fianchetto Variation, Rubinstein Variation|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 c5 d5 exd5 Nh4\n\
Blumenfeld Countergambit: Spielmann Variation|d4 Nf6 c4 e6 Nf3 c5 d5 b5 Bg5 exd5 cxd5 h6\n\
Blumenfeld Countergambit Accepted|d4 Nf6 c4 e6 Nf3 c5 d5 b5 dxe6 fxe6 cxb5 d5\n\
Benoni Defense: Uhlmann Variation|d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bg5\n\
Benoni Defense: Knight's Tour Variation|d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 Nd2\n\
Benoni Defense: Classical Variation, Argentine Counterattack|d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 e4 Bg7 Be2 O-O O-O a6 a4 Bg4\n\
Benoni Defense: Classical Variation, Averbakh-Grivas Attack|d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 e4 Bg7 Bg5\n\
Benoni Defense: Classical Variation, New York Variation|d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 e4 Bg7 h3\n\
Benoni Defense: Fianchetto Variation|d4 Nf6 c4 e6 Nf3 c5 d5 exd5 cxd5 d6 Nc3 g6 g3\n\
Queen's Gambit Declined: Vienna Variation|d4 Nf6 c4 e6 Nf3 d5 Bg5 Bb4+\n\
Queen's Gambit Declined: Traditional Variation|d4 Nf6 c4 e6 Nf3 d5 Bg5 dxc4 Qa4+ c6 Qxc4\n\
Queen's Gambit Declined: Capablanca Variation|d4 Nf6 c4 e6 Nf3 d5 Bg5 h6\n\
Queen's Gambit Declined: Westphalian Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Bb4 Bg5 Nbd7 e3 c5\n\
Queen's Gambit Declined: Ragozin Defense, Vienna Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Bb4 Bg5 dxc4\n\
Queen's Gambit Declined: Ragozin Defense, Alekhine Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Bb4 Qa4+\n\
Queen's Gambit Declined: Harrwitz Attack, Two Knights Defense|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bf4 O-O e3 Nbd7\n\
Queen's Gambit Declined: Harrwitz Attack|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5 Qc2 Nc6 Rd1 Qa5 a3\n\
Queen's Gambit Declined: Harrwitz Attack|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5 Qc2 Nc6 a3 Qa5 O-O-O\n\
Queen's Gambit Declined: Miles Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O Qc2\n\
Queen's Gambit Declined: Orthodox Defense, Botvinnik Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O e3 Nbd7 Bd3 c6\n\
Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation, Flohr Line|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O e3 Nbd7 Qc2 c5 cxd5\n\
Queen's Gambit Declined: Orthodox Defense, Henneberger Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O e3 Nbd7 Rc1 a6 c5 c6 Bd3\n\
Queen's Gambit Declined: Orthodox Defense, Swiss, Carlsbad Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O e3 Nbd7 Rc1 a6 cxd5\n\
Queen's Gambit Declined: Orthodox Defense, Rubinstein Attack|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O e3 Nbd7 Rc1 c6 Qc2 a6\n\
Queen's Gambit Declined: Anti-Tartakower Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O e3 h6 Bxf6\n\
Queen's Gambit Declined: Lasker Defense, Teichmann Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 h6 Bh4 O-O e3 Ne4 Bxe7 Qxe7 Qc2\n\
Queen's Gambit Declined: Tartakower Defense|d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 h6 Bh4 O-O e3 b6\n\
Queen's Gambit Declined: Knight Defense, Alekhine Gambit|d4 Nf6 c4 e6 Nf3 d5 Nc3 Nbd7 Bg5 h6 Bh4 dxc4\n\
Queen's Gambit Declined: Exchange Variation, Sämisch Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Nbd7 cxd5 exd5 Bf4\n\
Queen's Gambit Declined: Exchange Variation, Reshevsky Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Nbd7 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nf8 Qc2\n\
Queen's Gambit Declined: Exchange Variation, Reshevsky Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Nbd7 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 O-O Qc2\n\
Queen's Gambit Declined: Exchange Variation, Reshevsky Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 Nbd7 cxd5 exd5 Bg5 c6 e3 Be7 Qc2\n\
Queen's Gambit Declined: Semi-Tarrasch Defense, Main Line|d4 Nf6 c4 e6 Nf3 d5 Nc3 c5 cxd5 Nxd5 e3 Nc6 Bd3\n\
Queen's Gambit Declined: Semi-Tarrasch Defense, Exchange Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 c5 cxd5 Nxd5 e4 Nxc3 bxc3\n\
Queen's Gambit Declined: Semi-Tarrasch Defense|d4 Nf6 c4 e6 Nf3 d5 Nc3 c5 cxd5 Nxd5 g3 Nc6 Bg2\n\
Queen's Gambit Declined: Semi-Tarrasch Defense, Endgame Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 c5 cxd5 cxd4 Qxd4 exd5 e4 dxe4 Qxd8+\n\
Queen's Gambit Declined: Vienna Variation, Quiet Variation|d4 Nf6 c4 e6 Nf3 d5 Nc3 dxc4 e3\n\
Queen's Indian Defense, with e3|d4 Nf6 c4 e6 Nf3 d5 e3 Be7 Nc3 O-O b3 b6\n\
Queen's Indian Defense, with e3|d4 Nf6 c4 e6 Nf3 d5 e3 Be7 b3 O-O Bb2 b6 Nbd2 Bb7 Bd3\n\
Queen's Indian Defense, with e3|d4 Nf6 c4 e6 Nf3 d5 e3 Be7 b3 O-O Bd3 b6\n\
Queen's Indian Defense, with e3|d4 Nf6 c4 e6 Nf3 d5 e3 b6 Nc3 Bb7\n\
Queen's Indian Defense, with e3|d4 Nf6 c4 e6 Nf3 d5 e3 b6 Nc3 Bd6 Bd3 O-O O-O Bb7\n\
Queen's Gambit Declined: Exchange Variation|d4 Nf6 c4 e6 Nf3 d5 e3 b6 Nc3 Bd6 cxd5 exd5\n\
Queen's Gambit Declined: Tarrasch Defense|d4 Nf6 c4 e6 Nf3 d5 e3 c5 cxd5 exd5 Nc3 a6 Be2 Nc6\n\
Catalan Opening: Closed|d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Bd2 Be7 Bg2 O-O O-O c6 Bf4 b6\n\
Bogo-Indian Defense: Retreat Variation|d4 Nf6 c4 e6 Nf3 d5 g3 Bb4+ Bd2 Be7 Bg2 O-O O-O c6 Qc2 Nbd7 Bf4 b6 Nbd2 Ba6\n\
Catalan Opening: Closed Variation, Traditional Variation|d4 Nf6 c4 e6 Nf3 d5 g3 Be7 Bg2 O-O O-O Nbd7 Qc2 c6 Nbd2 b6\n\
Catalan Opening: Closed, Main Line|d4 Nf6 c4 e6 Nf3 d5 g3 Be7 Bg2 O-O O-O c6 Qc2 b6 Nbd2 Bb7 e4 Nbd7\n\
Catalan Opening: Open Defense, Classical Line|d4 Nf6 c4 e6 Nf3 d5 g3 Be7 Bg2 O-O O-O dxc4\n\
Catalan Opening: Open Defense|d4 Nf6 c4 e6 Nf3 d5 g3 c6 Bg2 dxc4\n\
Bogo-Indian Defense: Retreat Variation|d4 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2 d5 Nf3 Nbd7 O-O O-O Qc2 c6 Rc1\n\
Bogo-Indian Defense: Retreat Variation|d4 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2 d5 Nf3 Nbd7 O-O O-O Qc2 c6 Rd1 h6\n\
Bogo-Indian Defense: Retreat Variation|d4 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2 d5 Nf3 Nbd7 O-O O-O Qc2 c6 b3\n\
Bogo-Indian Defense: Retreat Variation|d4 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2 d5 Nf3 O-O O-O\n\
Bogo-Indian Defense: Retreat Variation|d4 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2 d5 Nf3 O-O Qc2 c6 O-O\n\
Catalan Opening: Closed, Spassky Gambit|d4 Nf6 c4 e6 g3 Be7 Bg2 d5 Nf3 O-O O-O Nbd7 Qc2 c6 b3 b6 Rd1 Bb7 Nc3 b5\n\
Benoni Defense: Fianchetto Variation, Hastings Defense|d4 Nf6 c4 e6 g3 c5 d5 exd5 cxd5 d6 Nc3 g6 Bg2 Bg7 Nf3 O-O O-O Nbd7\n\
Catalan Opening: Closed, Botvinnik Variation|d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Nc3 c6 Qd3\n\
Catalan Opening: Closed|d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Qc2 c6 Bf4 b6 Nbd2 Bb7 e4\n\
Catalan Opening: Closed, Sokolsky Variation|d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Qc2 c6 Nbd2 b6 b3 a5 Bb2 Ba6\n\
Catalan Opening: Closed|d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Qc2 c6 b3 b6\n\
Catalan Opening: Closed|d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 b6 Nbd2 Bb7 e4 Na6\n\
Catalan Opening: Closed|d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 b6 Rd1 Nbd7 Bf4\n\
Catalan Opening: Tarrasch Defense|d4 Nf6 c4 e6 g3 d5 Bg2 c5 Nf3 Nc6\n\
Catalan Opening: Open Defense, Classical Line|d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7\n\
Catalan Opening: Open Defense, Modern Sharp Variation|d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Nc6 Qa4 Bb4+\n\
Catalan Opening: Open Defense, Alekhine Variation|d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Qa4+ Nbd7 Qxc4 a6 Qc2\n\
King's Indian Defense: Semi-Classical Variation, Queenside Storm Line|d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O e3 d6 Be2 Nbd7 O-O e5 b4\n\
King's Indian Defense: Semi-Classical Variation, Exchange Variation|d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O e3 d6 Be2 Nbd7 O-O e5 dxe5 dxe5\n\
King's Indian Defense: Semi-Classical Variation, Benoni Variation|d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O e3 d6 Be2 c6\n\
Neo-Grünfeld Defense: Delayed Exchange Variation|d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O g3 d5 cxd5 Nxd5 Bg2 c5 O-O\n\
King's Indian Defense: Smyslov Variation|d4 Nf6 c4 g6 Nc3 Bg7 Nf3 d6 Bg5\n\
King's Indian Defense: Fianchetto Variation, Larsen Defense|d4 Nf6 c4 g6 Nc3 Bg7 Nf3 d6 g3 O-O Bg2 c6 O-O Bf5\n\
King's Indian Defense: Fianchetto Variation, Benjamin Defense|d4 Nf6 c4 g6 Nc3 Bg7 Nf3 d6 g3 O-O Bg2 c6 O-O Qb6\n\
King's Indian Defense: Semi-Averbakh System|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Be3\n\
King's Indian Defense: Averbakh Variation, Modern Defense, Burgess Line|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 Na6 Qd2 c6\n\
King's Indian Defense: Averbakh Variation, Geller Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 Nbd7\n\
King's Indian Defense: Averbakh Variation, Nc6 Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 Nc6\n\
King's Indian Defense: Averbakh Variation, Spanish Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 a6\n\
King's Indian Defense: Averbakh Variation, Main Line|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 c5 d5 e6\n\
King's Indian Defense: Averbakh Variation, Benoni Defense, Exchange Variation|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 c5 dxc5\n\
King's Indian Defense: Averbakh Variation, Flexible Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 h6\n\
King's Indian Defense: Four Pawns Attack|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O f4\n\
King's Indian Defense: Accelerated Averbakh Variation|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Bg5\n\
King's Indian Defense: Kazakh Variation|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 Na6\n\
King's Indian Defense: Orthodox Variation, Positional Defense, Closed Line|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 Nbd7 O-O e5 d5\n\
King's Indian Defense: Orthodox Variation, Gligoric-Taimanov System|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 Be3\n\
King's Indian Defense: Orthodox Variation, Glek Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Na6\n\
King's Indian Defense: Orthodox Variation, Positional Defense, Main Line|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nbd7 Re1 c6 Bf1 a5\n\
King's Indian Defense: Orthodox Variation, Korchnoi Attack|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Bd2\n\
King's Indian Defense: Orthodox Variation, Modern System|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Nd2\n\
King's Indian Defense: Orthodox Variation, Classical System, Neo-Classical Line|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3\n\
King's Indian Defense: Orthodox Variation, Classical System, Traditional Line|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 f3 f5\n\
King's Indian Defense: Orthodox Variation, Bayonet Attack, Yepishin's Line|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 b4 Nh5 Qc2\n\
King's Indian Defense: Orthodox Variation, Bayonet Attack, Sokolov's Line|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 b4 Nh5 Re1\n\
King's Indian Defense: Orthodox Variation, Ukrainian Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O a5\n\
King's Indian Defense: Orthodox Variation, Donner Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O c6\n\
King's Indian Defense: Petrosian Variation, Normal Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5 Nbd7\n\
King's Indian Defense: Petrosian Variation, Stein Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5 a5\n\
King's Indian Defense: Exchange Variation|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5\n\
King's Indian Defense: Larsen Variation|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be3\n\
King's Indian Defense: Zinnowitz Variation|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Bg5\n\
King's Indian Defense: Kramer Variation|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nge2\n\
King's Indian Defense: Sämisch Variation, Ruban Variation|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 Nc6 Nge2 Rb8\n\
King's Indian Defense: Sämisch Variation, Panno Main Line|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 Nc6 Nge2 a6 Qd2 Rb8\n\
King's Indian Defense: Sämisch Variation, Double Fianchetto|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 b6\n\
King's Indian Defense: Sämisch Variation, Sämisch Gambit Accepted|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 dxc5 dxc5 Qxd8 Rxd8 Bxc5\n\
King's Indian Defense: Sämisch Variation, Byrne Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c6 Bd3 a6\n\
King's Indian Defense: Sämisch Variation, Closed Variation, Main Line|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 Nge2 c6 d5 cxd5\n\
King's Indian Defense: Sämisch Variation, Closed Variation|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 c6\n\
King's Indian Defense: Steiner Attack|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Bg5 c5 d5 e6 Qd2 exd5 Nxd5\n\
Benoni Defense: King's Pawn Line, with Bg5|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Bg5 c5 d5 e6 Qd2 exd5 exd5\n\
King's Indian Defense: Steiner Attack|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Bg5 c5 d5 e6 Qd2 h6 Bxh6\n\
King's Indian Defense: Steiner Attack|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Bg5 c5 d5 h6 Bf4\n\
Benoni Defense: King's Pawn Line, with Nge2|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Nge2 c5 d5 e6 Ng3 exd5 cxd5\n\
King's Indian Defense: Four Pawns Attack, Modern Defense|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 Na6\n\
King's Indian Defense: Four Pawns Attack, Exchange Variation|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 Be2 cxd4 Nxd4 Nc6 Be3\n\
King's Indian Defense: Pomar System|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 g3 O-O Bg2 e5 Nge2\n\
King's Indian Defense: Karpov System|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 h3 O-O Be3\n\
Grünfeld Defense: Brinckmann Attack, Reshevsky Gambit|d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 Rc1 O-O e3 c5 dxc5 Qa5\n\
Grünfeld Defense: Brinckmann Attack, Grünfeld Gambit, Botvinnik Variation|d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 O-O Rc1 c5 dxc5 Be6\n\
Grünfeld Defense: Brinckmann Attack, Grünfeld Gambit Accepted|d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 O-O cxd5 Nxd5 Nxd5 Qxd5 Bxc7\n\
Grünfeld Defense: Lundin Variation|d4 Nf6 c4 g6 Nc3 d5 Bg5 Ne4 Nxe4 dxe4 Qd2 c5\n\
Grünfeld Defense: Three Knights Variation, Hungarian Variation|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Bf4 O-O e3\n\
Grünfeld Defense: Three Knights Variation, Petrosian System|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Bg5\n\
Grünfeld Defense: Flohr Variation|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qa4+\n\
Grünfeld Defense: Russian Variation, Prins Variation|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 Na6\n\
Grünfeld Defense: Russian Variation, Byrne Variation|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 Nc6\n\
Grünfeld Defense: Russian Variation, Hungarian Variation|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 a6\n\
Grünfeld Defense: Russian Variation, Szabo Variation|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 c6\n\
Grünfeld Defense: Opocensky Variation|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 e3 O-O Bd2\n\
Grünfeld Defense: Three Knights Variation, Paris Variation|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 e3 O-O Bd3\n\
Grünfeld Defense: Botvinnik Variation|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 e3 O-O Qb3 e6\n\
Grünfeld Defense: Makogonov Variation|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 e3 O-O b4\n\
Grünfeld Defense: Exchange Variation, Nadanian Attack|d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 Na4\n\
Grünfeld Defense: Exchange Variation, Simagin's Improved Variation|d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 O-O Ne2 Nc6\n\
Grünfeld Defense: Exchange Variation, Larsen Variation|d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 O-O Ne2 Qd7 O-O b6\n\
Grünfeld Defense: Exchange Variation, Simagin's Lesser Variation|d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 O-O Ne2 b6\n\
Grünfeld Defense: Exchange Variation, Spassky Variation|d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 O-O\n\
Grünfeld Defense: Exchange Variation, Modern Exchange Variation, Pawn Grab Line|d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Rb1 O-O Be2 Nc6 d5 Bxc3+\n\
Grünfeld Defense: Pachman Variation|d4 Nf6 c4 g6 Nc3 d5 e3 Bg7 Qb3 dxc4 Bxc4 O-O Nf3 Nbd7 Ng5\n\
Grünfeld Defense: Lutikov Variation, Murrey Attack|d4 Nf6 c4 g6 Nc3 d5 f3 c5 cxd5 Nxd5 Na4\n\
Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 c6 O-O d5 cxd5 cxd5 Nc3 Nc6 Bf4\n\
Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 c6 O-O d5 cxd5 cxd5 Nc3 Ne4\n\
Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 c6 O-O d5 cxd5 cxd5 Ne5 Nc6 Nc3\n\
Neo-Grünfeld Defense: Delayed Exchange Variation|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d5 cxd5 Nxd5 O-O Nb6\n\
King's Indian Defense: Fianchetto Variation, Classical Main Line|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5 e4 c6 h3\n\
King's Indian Defense: Fianchetto Variation, Panno Variation, Blockade Line|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6 Nc3 a6 d5 Na5 Nd2 c5 Qc2 e5\n\
King's Indian Defense: Fianchetto Variation, Panno Variation, Korchnoi Line|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6 Nc3 a6 h3 Rb8 Be3 b5 Nd2\n\
King's Indian Defense: Fianchetto Variation, Uhlmann-Szabo System|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6 Nc3 e5\n\
King's Indian Defense: Fianchetto Variation, Yugoslav Variation, Advance Line|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O c5 Nc3 Nc6 d5\n\
King's Indian Defense: Fianchetto Variation, Yugoslav Variation, Exchange Line|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O c5 Nc3 Nc6 dxc5 dxc5\n\
King's Indian Defense: Fianchetto Variation, Kavalek Defense|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O c6 Nc3 Qa5\n\
King's Indian Defense: Fianchetto Variation, Pterodactyl Variation|d4 Nf6 c4 g6 Nf3 Bg7 g3 c5 Bg2 Qa5+\n\
King's Indian Defense: Fianchetto Variation, Hungarian Variation|d4 Nf6 c4 g6 Nf3 Bg7 g3 d6 Bg2 O-O O-O Nbd7 Nc3 a6\n\
King's Indian Defense: Fianchetto Variation, Double Fianchetto Attack|d4 Nf6 c4 g6 Nf3 Bg7 g3 d6 Bg2 O-O O-O Nbd7 Nc3 e5 b3\n\
King's Indian Defense: Fianchetto Variation, Yugoslav System|d4 Nf6 c4 g6 Nf3 Bg7 g3 d6 Bg2 O-O O-O c5\n\
Benoni Defense: King's Pawn Line|d4 Nf6 c4 g6 f3 c5 d5 d6 e4 Bg7 Nc3 e6 Be3 O-O Qd2 exd5 cxd5\n\
King's Indian Defense: Fianchetto Variation, Debrecen Defense|d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 d6 Nf3 Nbd7\n\
King's Indian Defense: Fianchetto Variation, Lesser Simagin (Spassky)|d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 d6 Nf3 Nc6 O-O Bf5\n\
King's Indian Defense: Fianchetto Variation, Yugoslav Variation, Rare Line|d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 d6 Nf3 c5\n\
Neo-Grünfeld Defense: Exchange Variation|d4 Nf6 c4 g6 g3 Bg7 Bg2 d5 cxd5 Nxd5\n\
Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation|d4 Nf6 c4 g6 g3 d5 Bg2 Bg7 Nf3 O-O O-O c6 cxd5 cxd5 Ne5 Bf5 Nc3\n\
Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation|d4 Nf6 c4 g6 g3 d5 Bg2 Bg7 Nf3 O-O O-O c6 cxd5 cxd5 Ne5 Ng4\n\
Neo-Grünfeld Defense: Ultra-Delayed Exchange Variation|d4 Nf6 c4 g6 g3 d5 Bg2 Bg7 Nf3 O-O O-O c6 cxd5 cxd5 Ne5 e6 Nc3\n\
Neo-Grünfeld Defense: with g3|d4 Nf6 c4 g6 g3 d5 Bg2 Bg7 cxd5 Nxd5 e4 Nb6 Ne2\n\
Indian Defense: Gibbins-Weidenhagen Gambit, Stummer Gambit|d4 Nf6 g4 Nxg4 e4 d6 Be2 Nf6 Nc3\n\
Queen's Gambit Declined: Baltic Defense, Pseudo-Slav|d4 d5 Nf3 Bf5 c4 e6 Nc3 c6\n\
Queen's Pawn Game: London System|d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 Nbd2 e6 c3\n\
Queen's Pawn Game: Torre Attack|d4 d5 Nf3 Nf6 Bg5 e6 Nbd2 Be7 c3 Nbd7 e3\n\
Queen's Pawn Game: Torre Attack|d4 d5 Nf3 Nf6 Bg5 e6 e3 Nbd7 Bd3\n\
Queen's Pawn Game: Torre Attack|d4 d5 Nf3 Nf6 Bg5 e6 e3 c5 Nbd2 Nc6 c3\n\
Queen's Pawn Game: Torre Attack|d4 d5 Nf3 Nf6 Bg5 e6 e3 c5 c3 Nbd7 Nbd2 Bd6\n\
Queen's Pawn Game: Torre Attack|d4 d5 Nf3 Nf6 Bg5 e6 e3 c5 c3 Nbd7 Nbd2 Be7\n\
Queen's Pawn Game: Torre Attack|d4 d5 Nf3 Nf6 Bg5 e6 e3 c5 c3 Nc6 Bd3\n\
Semi-Slav Defense: Stonewall Defense|d4 d5 Nf3 Nf6 c4 c6 Nc3 e6 e3 Ne4 Bd3 f5\n\
Semi-Slav Defense: Stoltz Variation|d4 d5 Nf3 Nf6 c4 c6 e3 e6 Nc3 Nbd7 Qc2 Bd6 b3 O-O Bb2\n\
Queen's Gambit Declined: Orthodox Defense, Rauzer Variation|d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bg5 O-O e3 Nbd7 Qb3\n\
Queen's Gambit Declined: Orthodox Defense, Janowski Variation|d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bg5 O-O e3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5 h4\n\
Queen's Gambit Declined: Orthodox Defense, Rubinstein Attack|d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bg5 O-O e3 Nbd7 Rc1 c6 Qc2 a6 cxd5 exd5 Bd3\n\
Rubinstein Opening: Semi-Slav Defense|d4 d5 Nf3 Nf6 e3 e6 Bd3 Bd6 O-O O-O b3 Nbd7 Bb2 c6 Nbd2\n\
Queen's Pawn Game: Colle System|d4 d5 Nf3 Nf6 e3 e6 b3 c5 Bb2 Nc6 Bd3\n\
Queen's Pawn Game: Colle System|d4 d5 Nf3 Nf6 e3 e6 b3 c5 Bb2 Nc6 Nbd2\n\
Queen's Pawn Game: Colle System, Grünfeld Formation|d4 d5 Nf3 Nf6 e3 g6 Bd3 Bg7\n\
Slav Defense: Modern Line|d4 d5 Nf3 Nf6 g3 c6 Bg2 Bg4 O-O Nbd7 c4\n\
Queen's Pawn Game: Zukertort Variation|d4 d5 Nf3 c5 e3 Nf6 Nbd2 e6 b3\n\
Queen's Pawn Game: Levitsky Attack, Euwe Variation, Modern Line|d4 d5 Nf3 c6 Bg5 h6 Bh4 Qb6\n\
Queen's Gambit Declined: Baltic Defense, Pseudo-Chigorin|d4 d5 c4 Bf5 Nc3 e6 Nf3 Nc6\n\
Queen's Gambit Declined: Baltic Defense, Argentinian Gambit|d4 d5 c4 Bf5 cxd5 Bxb1 Qa4+ c6 dxc6 Nxc6\n\
Queen's Gambit Declined: Chigorin Defense, Modern Gambit|d4 d5 c4 Nc6 Nc3 dxc4 Nf3 Nf6\n\
Queen's Gambit Declined: Chigorin Defense|d4 d5 c4 Nc6 Nc3 e6 Nf3 Nf6 a3\n\
Queen's Gambit Declined: Chigorin Defense, Exchange Variation, Costa's Line|d4 d5 c4 Nc6 cxd5 Qxd5 e3 e5 Nc3 Bb4 Bd2 Bxc3 Bxc3 exd4 Ne2\n\
Queen's Gambit Declined: Semi-Tarrasch Defense, with e3|d4 d5 c4 c5 Nf3 Nf6 Nc3 e6 e3 Nc6 Bd3\n\
Queen's Gambit Declined: Austrian Defense, Haberditz Variation|d4 d5 c4 c5 cxd5 Nf6 e4 Nxe4 dxc5 Qa5+\n\
Semi-Slav Defense: Romih Variation|d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Bd3 Bb4\n\
Semi-Slav Defense: Chigorin Defense|d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Bd3 Bd6 Qc2\n\
Semi-Slav Defense: Bogoljubow Variation|d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Bd3 Be7\n\
Semi-Slav Defense: Meran Variation, Wade Variation|d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bb7\n\
Semi-Slav Defense: Meran Variation, Old Variation|d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 a6 e4 c5 e5\n\
Semi-Slav Defense: Chigorin Defense|d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Qc2 Bd6 b3 O-O Bb2 Qe7 Bd3\n\
Semi-Slav Defense: Chigorin Defense|d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Qc2 Bd6 b3 O-O Bb2 Re8 Bd3\n\
Semi-Slav Defense: Main Line|d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 Qc2 b6 b3 Bb7 Bd3 Be7 O-O O-O Bb2\n\
Semi-Slav Defense: Chigorin Defense|d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 Nbd7 b3 Bd6 Bb2 O-O Bd3\n\
Semi-Slav Defense: Accelerated Meran Variation|d4 d5 c4 c6 Nc3 Nf6 e3 e6 Nf3 a6\n\
Grünfeld Defense: Flohr Defense|d4 d5 c4 c6 Nc3 Nf6 e3 g6 Nf3 Bg7 Bd3 O-O O-O Bf5\n\
Grünfeld Defense: Smyslov Defense|d4 d5 c4 c6 Nc3 Nf6 e3 g6 Nf3 Bg7 Bd3 O-O O-O Bg4\n\
Slav Defense: Süchting Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 Qb6\n\
Slav Defense: Chebanenko Variation, Advance System|d4 d5 c4 c6 Nf3 Nf6 Nc3 a6 c5\n\
Slav Defense: Chebanenko Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 a6 e3 Bf5\n\
Slav Defense: Czech Variation, Krause Attack, Fazekas Gambit|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 Na6 e4\n\
Slav Defense: Czech Variation, Carlsbad Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 Nbd7 Nxc4 Qc7 g3 e5\n\
Slav Defense: Czech Variation, Wiesbaden Variation, Sharp Line|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 e6 f3 Bb4 e4\n\
Slav Defense: Czech Variation, Bled Attack|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Nh4\n\
Slav Defense: Czech Variation, Lasker Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 Na6\n\
Slav Defense: Czech Variation, Dutch Variation, Sämisch Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2 Ne4 g4\n\
Slav Defense: Steiner Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bg4\n\
Slav Defense: Smyslov Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Na6\n\
Slav Defense: Soultanbeieff Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 e6\n\
Slav Defense: Alekhine Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e3\n\
Slav Defense: Geller Gambit|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4 b5 e5\n\
Queen's Gambit Declined: Cambridge Springs Defense, Bogoljubow Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 Nbd7 e3 Qa5 Nd2 Bb4 Qc2\n\
Queen's Gambit Declined: Cambridge Springs Defense, Rubinstein Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 Nbd7 e3 Qa5 Nd2 dxc4\n\
Queen's Gambit Declined: Cambridge Springs Defense, Yugoslav Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 Nbd7 e3 Qa5 cxd5 Nxd5\n\
Semi-Slav Defense: Botvinnik Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 dxc4 e4 b5 e5 h6 Bh4 g5 Nxg5\n\
Semi-Slav Defense: Anti-Moscow Gambit|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bh4\n\
Semi-Slav Defense: Hastings Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bxf6 Qxf6 Qb3\n\
Semi-Slav Defense: Meran Variation, Reynolds' Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 a6 e4 c5 d5\n\
Semi-Slav Defense: Meran Variation, Lundin Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 b4\n\
Semi-Slav Defense: Stoltz Variation, Center Variation, Mikhalchishin Line|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Qc2 Bd6 e4 dxe4 Nxe4 Nxe4 Qxe4 e5 dxe5\n\
Semi-Slav Defense: Stoltz Variation, Shabalov Attack|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Qc2 Bd6 g4\n\
Slav Defense: Schlechter Variation|d4 d5 c4 c6 Nf3 Nf6 Nc3 g6\n\
Slav Defense: Exchange Variation, Trifunovic Variation|d4 d5 c4 c6 Nf3 Nf6 cxd5 cxd5 Nc3 Nc6 Bf4 Bf5 e3 e6 Qb3 Bb4\n\
Slav Defense: Quiet Variation, Schallopp Defense|d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6\n\
Slav Defense: Quiet Variation, Amsterdam Variation|d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 cxd5 Nc3 e6 Ne5 Nfd7\n\
Slav Defense: Quiet Variation, Landau Variation|d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 cxd5 cxd5 Qb3 Qc8 Bd2 e6 Na3\n\
Slav Defense: Quiet Variation, Pin Defense|d4 d5 c4 c6 Nf3 Nf6 e3 Bg4\n\
Queen's Gambit Declined: Semmering Variation|d4 d5 c4 c6 Nf3 Nf6 e3 e6 Nbd2 Nbd7 Bd3 c5\n\
Queen's Gambit Declined: Stonewall Variation|d4 d5 c4 c6 Nf3 Nf6 e3 e6 Nbd2 Ne4 Bd3 f5\n\
Slav Defense: Modern Line|d4 d5 c4 c6 Nf3 Nf6 g3 Bg4 Bg2 e6 O-O\n\
Slav Defense: Modern Line|d4 d5 c4 c6 Nf3 Nf6 g3 dxc4 Bg2 g6\n\
Semi-Slav Defense: Chigorin Defense|d4 d5 c4 c6 Nf3 e6 e3 Nf6 Nc3 Bd6 Bd3 dxc4 Bxc4 b5 Bd3 Nbd7 O-O O-O Qc2\n\
Slav Defense: Exchange Variation, Symmetrical Line|d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Nf3 Nc6 Bf4 Bf5\n\
Slav Defense: Exchange Variation, Boor Attack|d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 f3\n\
Queen's Gambit Accepted: Bogoljubow Defense|d4 d5 c4 dxc4 Nf3 Nf6 Nc3 a6 e4\n\
Queen's Gambit Accepted: Gunsberg Defense, Prianishenmo Gambit|d4 d5 c4 dxc4 Nf3 Nf6 Nc3 c5 d5 e6 e4 exd5 e5\n\
Queen's Gambit Accepted: Mannheim Variation|d4 d5 c4 dxc4 Nf3 Nf6 Qa4+ c6 Qxc4 e6 Qc2\n\
Queen's Gambit Accepted: Winawer Defense|d4 d5 c4 dxc4 Nf3 Nf6 e3 Be6\n\
Queen's Gambit Accepted: Janowski-Larsen Variation|d4 d5 c4 dxc4 Nf3 Nf6 e3 Bg4\n\
Queen's Gambit Accepted: Normal Variation, Traditional System|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 Be7 O-O O-O Nc3\n\
Queen's Gambit Accepted: Normal Variation, Traditional System|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 Be7 O-O a6\n\
Queen's Gambit Accepted: Classical Defense, Main Line|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 a6 Nc3 b5 Bb3 Bb7 O-O c5\n\
Queen's Gambit Accepted: Classical Defense, Steinitz Variation, Development Variation|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O Nc6\n\
Queen's Gambit Accepted: Classical Defense, Main Line|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 Nc3\n\
Queen's Gambit Accepted: Classical Defense, Alekhine System, Main Line|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 Qe2 b5 Bb3 Bb7 Nc3\n\
Queen's Gambit Accepted: Classical Defense, Alekhine System, Smyslov Variation|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 Qe2 b5 Bb3 Bb7 Rd1 Nbd7 Nc3 Bd6\n\
Queen's Gambit Accepted: Classical Defense, Rubinstein Variation|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 a4\n\
Queen's Gambit Accepted: Furman Variation|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 dxc5 Bxc5\n\
Queen's Gambit Accepted: Classical Defense, Steinitz Variation, Exchange Variation|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O cxd4\n\
Queen's Gambit Accepted: Classical, Furman Variation|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 Qe2 a6 dxc5 Bxc5 O-O Nc6 e4 b5 e5\n\
Queen's Gambit Accepted: Smyslov Variation|d4 d5 c4 dxc4 Nf3 Nf6 e3 g6\n\
Queen's Gambit Accepted: Alekhine Defense, Alatortsev Variation|d4 d5 c4 dxc4 Nf3 a6 e3 Bg4 Bxc4 e6 d5\n\
Queen's Gambit Accepted: Alekhine Defense, Haberditz Variation|d4 d5 c4 dxc4 Nf3 a6 e3 b5\n\
Queen's Gambit Accepted: Classical Defense, Rubinstein Variation|d4 d5 c4 dxc4 Nf3 e6 e3 Nf6 Bxc4 Be7 O-O O-O Nc3 a6 a4 c5\n\
Queen's Gambit Accepted: Classical Defense, Russian Gambit|d4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 e4\n\
Queen's Gambit Accepted: Old Variation, Christensen Gambit|d4 d5 c4 dxc4 e3 e5 Bxc4 exd4 Qb3 Qe7 Nf3\n\
Queen's Gambit Accepted: Old Variation, Billinger Gambit|d4 d5 c4 dxc4 e3 e5 Bxc4 exd4 Qb3 Qe7 a3\n\
Queen's Gambit Accepted: Linares Variation|d4 d5 c4 dxc4 e4 c5 d5 Nf6 Nc3 b5\n\
Queen's Gambit Accepted: Central Variation, Rubinstein Defense, Yefimov Gambit|d4 d5 c4 dxc4 e4 c5 d5 b5\n\
Queen's Gambit Declined: Albin Countergambit, Krenosz Variation|d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 Nbd2 Bg4 h3 Bxf3 Nxf3 Bb4+ Bd2 Qe7\n\
Queen's Gambit Declined: Albin Countergambit, Balogh Variation|d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 Nbd2 Qe7\n\
Queen's Gambit Declined: Albin Countergambit, Fianchetto Variation, Be6 Line|d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6\n\
Queen's Gambit Declined: Albin Countergambit, Fianchetto Variation, Bf5 Line|d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Bf5\n\
Queen's Gambit Declined: Albin Countergambit, Lasker Trap|d4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3\n\
Queen's Gambit Declined: Harrwitz Attack, Fianchetto Defense|d4 d5 c4 e6 Nc3 Be7 Nf3 Nf6 Bf4 O-O e3 b6\n\
Queen's Gambit Declined: Uhlmann Variation|d4 d5 c4 e6 Nc3 Be7 Nf3 Nf6 Bg5 h6 Bh4 O-O Rc1 dxc4\n\
Queen's Gambit Declined: Lasker Defense, Main Line|d4 d5 c4 e6 Nc3 Be7 Nf3 Nf6 Bg5 h6 Bh4 O-O e3 Ne4 Bxe7 Qxe7 cxd5 Nxc3 bxc3\n\
Queen's Gambit Declined: Tartakower Defense, Makogonov Exchange Variation|d4 d5 c4 e6 Nc3 Be7 Nf3 Nf6 Bg5 h6 Bh4 O-O e3 b6 cxd5 Nxd5\n\
Queen's Gambit Declined: Tartakower Defense, Exchange Variation|d4 d5 c4 e6 Nc3 Be7 Nf3 Nf6 Bg5 h6 Bh4 O-O e3 b6 cxd5 exd5\n\
Queen's Gambit Declined: Modern Variation, Heral Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 Bxf6\n\
Queen's Gambit Declined|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 Nf3 c6 e3 dxc4 Bxc4\n\
Queen's Gambit Declined: Orthodox Defense, Main Line|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 Nbd7 Nf3 O-O Rc1 h6 Bh4 c5\n\
Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Qc2 a6 cxd5 exd5 Bd3 Re8\n\
Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Qc2 c5\n\
Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Qc2 c6 Rd1 a6\n\
Queen's Gambit Declined: Orthodox Defense, Rubinstein Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Qc2 c6 a3\n\
Queen's Gambit Declined: Orthodox Defense, Bd3 Line|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5 Bxe7 Qxe7\n\
Queen's Gambit Declined: Orthodox Defense, Bd3 Line|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 h6 Bh4\n\
Queen's Gambit Declined: Rochlin Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 Nf3 c6 Rc1 Qa5 Bd2\n\
Queen's Gambit Declined: Alekhine Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 Nf3 c6 e4\n\
Queen's Gambit Declined: Manhattan Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 Bb4\n\
Queen's Gambit Declined: Cambridge Springs Defense, Capablanca Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Bxf6\n\
Queen's Gambit Declined: Cambridge Springs Defense, Argentine Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2 Bb4 Qc2 O-O Bh4\n\
Queen's Gambit Declined: Capablanca Variation, Anti-Cambridge Springs Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 a3\n\
Queen's Gambit Declined: Semi-Tarrasch Defense, Krause Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 c5 Nf3 cxd4 Nxd4 e5 Ndb5 a6 Qa4\n\
Queen's Gambit Declined: Pseudo-Tarrasch Variation, Primitive Pillsbury Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 c5 Nf3 cxd4 Qxd4\n\
Queen's Gambit Declined: Pseudo-Tarrasch Variation, Canal Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 c5 cxd5 Qb6\n\
Queen's Gambit Declined: Orthodox Defense, Fianchetto Variation|d4 d5 c4 e6 Nc3 Nf6 Bg5 c6 Nf3 Be7 e3 Nbd7 Rc1 O-O Bd3 dxc4 Bxc4 b5\n\
Queen's Gambit Declined: Harrwitz Attack, Orthodox Defense|d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bf4 O-O e3 c6\n\
Queen's Gambit Declined: Three Knights Variation|d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 e3 O-O\n\
Queen's Gambit Declined: Semi-Tarrasch Defense, Pillsbury Variation|d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 Bg5\n\
Queen's Gambit Declined: Semi-Tarrasch Defense, Levenfish Variation|d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 e3 Nc6 Bd3 Bd6 O-O O-O Qe2 Qe7 dxc5 Bxc5 e4\n\
Queen's Gambit Declined: Semi-Tarrasch Defense|d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 e3 Nc6 a3 cxd4 exd4 Bd6\n\
Queen's Gambit Declined: Exchange Variation, Reshevsky Variation|d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Nge2 O-O O-O Re8 Qc2 Nf8\n\
Queen's Gambit Declined: Exchange Variation|d4 d5 c4 e6 Nc3 Nf6 e3 Be7 cxd5 exd5 Bd3 O-O Nf3 c6\n\
Tarrasch Defense: von Hennig Gambit|d4 d5 c4 e6 Nc3 c5 cxd5 cxd4 Qxd4 Nc6 Qd1 exd5 Qxd5 Be6\n\
Queen's Gambit Declined: Tarrasch Defense|d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 Bg5 Be7 Bxe7 Ngxe7\n\
Tarrasch Defense: Classical Variation, Endgame Variation|d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O Bg5 Be6\n\
Tarrasch Defense: Classical Variation, Advance Variation|d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O Bg5 c4\n\
Tarrasch Defense: Classical Variation, Petursson Variation|d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O Bg5 cxd4 Nxd4 Re8\n\
Tarrasch Defense: Classical Variation, Réti Variation|d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O dxc5 Bxc5 Na4\n\
Tarrasch Defense: Wagner Variation|d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Bg4\n\
Tarrasch Defense: Dubov Tarrasch|d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 cxd4 Nxd4 Bc5\n\
Tarrasch Defense: Swedish Variation, Central Break|d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 c4 e4\n\
Tarrasch Defense: Tarrasch Gambit|d4 d5 c4 e6 Nc3 c5 cxd5 exd5 dxc5 d4 Na4 b5\n\
Tarrasch Defense: Marshall Gambit|d4 d5 c4 e6 Nc3 c5 cxd5 exd5 e4\n\
Tarrasch Defense: Symmetrical Variation|d4 d5 c4 e6 Nc3 c5 e3 Nf6 Nf3 Nc6\n\
Semi-Slav Defense: Rubinstein System|d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 e3 Nbd7 Ne5\n\
Semi-Slav Defense: Normal Variation|d4 d5 c4 e6 Nc3 c6 Nf3 Nf6 e3 Nbd7 b3 Bd6 Bb2 O-O Be2\n\
Semi-Slav Defense: Noteboom Variation, Anti-Noteboom Variation, Belyavsky Line|d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 Bg5 f6\n\
Semi-Slav Defense: Noteboom Variation, Abrahams Variation|d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 a4 Bb4 e3 Bxc3+ bxc3 b5 axb5 cxb5\n\
Queen's Gambit Declined: Semi-Slav, Abrahams Variation|d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 a4 Bb4 e3 b5 Bd2 a5\n\
Queen's Gambit Declined: Semi-Slav, Koomen Variation|d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 e3 b5 a4 Bb4 Bd2 Qe7\n\
Semi-Slav Defense: Noteboom Variation, Anti-Noteboom Gambit|d4 d5 c4 e6 Nc3 c6 Nf3 dxc4 g3\n\
Semi-Slav Defense: Meran Variation, Pirc Variation|d4 d5 c4 e6 Nc3 c6 e3 Nf6 Nf3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 a6 e4 b4\n\
Semi-Slav Defense: Meran Variation|d4 d5 c4 e6 Nc3 c6 e3 Nf6 Nf3 a6 Bd3 dxc4 Bxc4 b5 Bd3 c5 O-O Bb7 Qe2 Nbd7\n\
Semi-Slav Defense: Meran Variation|d4 d5 c4 e6 Nc3 c6 e3 Nf6 Nf3 a6 Bd3 dxc4 Bxc4 b5 Bd3 c5 a4\n\
Semi-Slav Defense: Anti-Noteboom, Stonewall Variation, Portisch Gambit|d4 d5 c4 e6 Nc3 c6 e3 f5 g4\n\
Semi-Slav Defense: Marshall Gambit, Tolush Variation|d4 d5 c4 e6 Nc3 c6 e4 dxe4 Nxe4 Bb4+ Bd2 Qxd4 Bxb4 Qxe4+ Be2 c5 Bxc5 Qxg2\n\
Semi-Slav Defense: Marshall Gambit, Forgotten Variation|d4 d5 c4 e6 Nc3 c6 e4 dxe4 Nxe4 Bb4+ Nc3\n\
Queen's Gambit Declined: Lasker Defense|d4 d5 c4 e6 Nf3 Nf6 Nc3 Nc6 Bg5 Be7 e3 O-O Rc1 h6 Bh4 Ne4\n\
Queen's Gambit Declined: Exchange Variation|d4 d5 c4 e6 Nf3 Nf6 Nc3 Nc6 cxd5 exd5 Bg5 Be7 e3\n\
Queen's Gambit Declined|d4 d5 c4 e6 Nf3 Nf6 Nc3 dxc4 Bg5 Be7 e4\n\
Queen's Gambit Accepted|d4 d5 c4 e6 Nf3 Nf6 Nc3 dxc4 e4\n\
Queen's Gambit Declined: Spielmann Variation|d4 d5 c4 e6 Nf3 Nf6 e3 c6 Nbd2 g6\n\
Queen's Gambit Declined: Tarrasch Defense, Pseudo-Tarrasch Bishop Attack|d4 d5 c4 e6 Nf3 c5 cxd5 exd5 Bg5\n\
Queen's Gambit Declined: Tarrasch Defense, Stoltz Variation|d4 d5 c4 e6 Nf3 c5 cxd5 exd5 g3 Nc6 Bg2 Nf6 O-O Be7 Nc3 O-O Bg5 Be6 Rc1 b6\n\
Queen's Gambit Declined: Semi-Slav, Junge Variation|d4 d5 c4 e6 Nf3 c6 Nc3 dxc4 a4 Bb4 e3 b5 Bd2 Qb6\n\
Queen's Gambit Declined|d4 d5 c4 e6 Nf3 c6 Qc2 dxc4 Qxc4 Nf6 g3\n\
Blackmar-Diemer Gambit Declined: Lamb Defense|d4 d5 e4 dxe4 Nc3 Nf6 f3 Nc6\n\
Blackmar-Diemer Gambit Declined: Gedult Defense|d4 d5 e4 dxe4 Nc3 Nf6 f3 a6\n\
Blackmar-Diemer Gambit Declined: Brombacher Countergambit|d4 d5 e4 dxe4 Nc3 Nf6 f3 c5\n\
Blackmar-Diemer Gambit Declined: O'Kelly Defense|d4 d5 e4 dxe4 Nc3 Nf6 f3 c6\n\
Blackmar-Diemer Gambit Declined: Langeheinicke Defense|d4 d5 e4 dxe4 Nc3 Nf6 f3 e3\n\
Blackmar-Diemer Gambit Declined: Weinsbach Defense, Pfrang Gambit|d4 d5 e4 dxe4 Nc3 Nf6 f3 e6 fxe4\n\
Blackmar-Diemer Gambit Accepted: Teichmann Defense, Classical Variation|d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 Qxf3 c6 Be3\n\
Blackmar-Diemer Gambit Accepted: Teichmann Defense, Ciesielski Variation|d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 Qxf3 c6 Qf2\n\
Blackmar-Diemer Gambit Accepted: Teichmann Defense, Seidel-Hall Attack|d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 Qxf3 c6 g4\n\
Blackmar-Diemer Gambit Accepted: Schlutter Defense|d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Nbd7\n\
Blackmar-Diemer Gambit Accepted: Pietrowsky Defense|d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Nc6\n\
Blackmar-Diemer Gambit Accepted: Holwell Defense|d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Qd6\n\
Blackmar-Diemer Gambit Accepted: Kaulich Defense|d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 c5\n\
Blackmar-Diemer Gambit Accepted: Ziegler Defense|d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 c6\n\
Blackmar-Diemer Gambit Accepted: Euwe Defense, Duthilleul Gambit|d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 e6 Bd3\n\
Zukertort Opening: Wade Defense, Chigorin Plan|d4 d6 Nf3 Bg4 c4 Nd7 Qb3 Rb8\n\
Robatsch Defense: Rossolimo Variation|d4 d6 Nf3 g6 c4 Bg7 e4 Bg4\n\
Catalan Opening: Closed, Zagoryansky Variation|d4 e6 c4 Nf6 Nf3 d5 g3 Be7 Bg2 O-O O-O Nbd7 Qc2 c6 Rd1 b6 a4\n\
English Defense: Perrin Variation|d4 e6 c4 b6 e4 Bb7 Bd3 Nc6\n\
English Defense: Poli Gambit|d4 e6 c4 b6 e4 Bb7 f3 f5 exf5 Nh6\n\
Dutch Defense: Hort-Antoshin System|d4 f5 c4 Nf6 g3 d6 Bg2 c6 Nc3 Qc7\n\
Dutch Defense: Nimzo-Dutch Variation, Alekhine Variation|d4 f5 c4 Nf6 g3 e6 Bg2 Bb4+ Bd2 Be7\n\
Dutch Defense: Alekhine Variation|d4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nf3 O-O O-O Ne4\n\
Dutch Defense: Stonewall Variation, Chekhover Variation|d4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nf3 O-O O-O d5 Nc3 c6 Qc2 Qe8 Bg5\n\
Dutch Defense: Stonewall Variation|d4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nf3 O-O O-O d5 b3 c6 Ba3\n\
Dutch Defense: Classical Variation, Huisl Variation|d4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nf3 O-O O-O d6 Nc3 Ne4\n\
Dutch Defense: Classical Variation, Ilyin-Zhenevsky Variation, Alatortsev-Lisitsyn Line|d4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nf3 O-O O-O d6 Nc3 Qe8 Qc2\n\
Dutch Defense: Classical Variation, Ilyin-Zhenevsky Variation, Winter Variation|d4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nf3 O-O O-O d6 Nc3 Qe8 Re1\n\
Dutch Defense: Classical Variation, Ilyin-Zhenevsky Variation, Modern Main Line|d4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nf3 O-O O-O d6 Nc3 Qe8 b3\n\
Dutch Defense: Classical Variation, Buenos Aires Variation|d4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nf3 O-O O-O d6 Nc3 a5\n\
Dutch Defense: Classical Variation, Blackburne Attack|d4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nh3\n\
Dutch Defense: Classical Variation|d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nf3\n\
Dutch Defense: Leningrad Variation|d4 f5 c4 Nf6 g3 g6 Bg2 Bg7 Nf3\n\
Dutch Defense: Stonewall Variation, Modern Variation|d4 f5 c4 e6 Nf3 Nf6 g3 c6 Bg2 d5 O-O Bd6\n\
Dutch Defense: Staunton Gambit, Nimzowitsch Variation|d4 f5 e4 fxe4 Nc3 Nf6 Bg5 b6\n\
Dutch Defense: Staunton Gambit, Chigorin Variation|d4 f5 e4 fxe4 Nc3 Nf6 Bg5 c6\n\
Dutch Defense: Staunton Gambit, Lasker Variation|d4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 f3\n\
Dutch Defense: Staunton Gambit, Alekhine Variation|d4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 h4\n\
Dutch Defense: Leningrad Variation, Matulovic Variation|d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Nc6\n\
Dutch Defense: Leningrad Variation, Warsaw Variation|d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 c6\n\
Dutch Defense: Leningrad, Basman System|d4 f5 g3 c6 Bg2 g6 Nf3 Bg7 O-O Nh6\n\
Queen's Pawn Game: London System, Pterodactyl Variation|d4 g6 Nf3 Bg7 Bf4 c5 c3 cxd4 cxd4 Qa5+\n\
Colle System: Pterodactyl Variation|d4 g6 Nf3 Bg7 e3 c5 Bd3 Qa5+\n\
Colle System: Siroccopteryx Variation|d4 g6 Nf3 Bg7 e3 c5 Bd3 cxd4 Nxd4 Qa5+\n\
Pterodactyl Defense: Fianchetto, Queen Pterodactyl|d4 g6 Nf3 Bg7 g3 c5 Bg2 Qa5+\n\
Modern Defense: Beefeater Variation|d4 g6 c4 Bg7 Nc3 c5 d5 Bxc3+ bxc3 f5\n\
Modern Defense: Kotov Variation|d4 g6 c4 Bg7 Nc3 d6 e4 Nc6\n\
Modern Defense: Averbakh Variation, Pseudo-Sämisch|d4 g6 c4 Bg7 e4 d6 Be3 Nf6 f3\n\
Pterodactyl Defense: Central, Bogolubovia|d4 g6 c4 Bg7 e4 d6 Nc3 c5 Nge2 Qa5\n\
Amsterdam Attack|e3 e5 c4 d6 Nc3 Nc6 b3 Nf6\n\
Nimzowitsch Defense: Scandinavian Variation, Bogoljubow Variation, Richter Gambit|e4 Nc6 d4 d5 Nc3 dxe4 d5 Nb8 f3\n\
Nimzowitsch Defense: Scandinavian Variation, Bogoljubow Variation, Nimzowitsch Gambit|e4 Nc6 d4 d5 Nc3 dxe4 d5 Ne5\n\
Nimzowitsch Defense: Kennedy Variation, Riemann Defense|e4 Nc6 d4 e5 dxe5 Nxe5 f4 Nc6\n\
Nimzowitsch Defense: Kennedy Variation, Main Line|e4 Nc6 d4 e5 dxe5 Nxe5 f4 Ng6\n\
Alekhine Defense: Kmoch Variation|e4 Nf6 e5 Nd5 Bc4 Nb6 Bb3 c5 d3\n\
Alekhine Defense: Hunt Variation, Mikenas Gambit|e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5 Bc4 e6 Nc3 d6 Nxd5 exd5 Bxd5\n\
Alekhine Defense: Hunt Variation, Matsukevich Gambit|e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5 Nc3 Nxc3 dxc3 d6 Bg5\n\
Alekhine Defense: Modern Variation, Vitolins Attack|e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 c4 Nb6 d5\n\
Alekhine Defense: Modern Variation, Panov Variation|e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 h3\n\
Alekhine Defense: Modern Variation, Larsen-Haakert Variation|e4 Nf6 e5 Nd5 d4 d6 Nf3 Nc6\n\
Alekhine Defense: Modern Variation, Larsen Variation|e4 Nf6 e5 Nd5 d4 d6 Nf3 dxe5\n\
Alekhine Defense: Modern Variation, Keres Variation|e4 Nf6 e5 Nd5 d4 d6 Nf3 g6 Bc4 Nb6 Bb3 Bg7 a4\n\
Alekhine Defense: Modern Variation, Alekhine Gambit|e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 Nf3 Bg4 Be2\n\
Alekhine Defense: Exchange Variation, Voronezh Variation|e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 cxd6 Nc3 g6 Be3 Bg7 Rc1 O-O b3\n\
Alekhine Defense: Four Pawns Attack, Trifunovic Variation|e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 Bf5\n\
Alekhine Defense: Four Pawns Attack, Korchnoi Variation|e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Bf5 Nc3 e6 Nf3 Be7 Be2 O-O O-O f6\n\
Alekhine Defense: Four Pawns Attack, Main Line|e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3\n\
Alekhine Defense: Four Pawns Attack, Ilyin-Zhenevsky Variation|e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Nf3 Bg4 e6 fxe6 c5\n\
Alekhine Defense: Four Pawns Attack, Fianchetto Variation|e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 g6\n\
Sicilian Defense: Grand Prix Attack, Schofman Variation|e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bc4 e6 f5\n\
Sicilian Defense: Closed|e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3\n\
Sicilian Defense: Closed, Botvinnik Defense, with Nge2|e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Nge2 e5\n\
Sicilian Defense: Closed, Botvinnik Defense, Edge Variation|e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 f4 e5 Nh3 Nge7\n\
Sicilian Defense: Closed, Smyslov Variation|e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 e6 Be3 Nd4 Nce2\n\
Sicilian Defense: Closed, Carlsen Variation|e4 c5 Nc3 d6 d4 cxd4 Qxd4 Nc6 Qd2\n\
Sicilian Defense: Closed|e4 c5 Nc3 e6 f4 Nc6 Nf3 d5 Bb5\n\
Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Gurgenidze Variation|e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5 b4\n\
Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Fianchetto Variation, Totsky Attack|e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 Nf6 Qa4\n\
Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Fianchetto Variation, Lutikov Gambit|e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 Nf6 d4\n\
Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Fianchetto Variation, Gufeld Gambit|e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 c3 e5 d4\n\
Sicilian Defense: Closed, Anti-Sveshnikov Variation, with Nf6|e4 c5 Nf3 Nc6 Nc3 e5 Bc4 Be7 d3 Nf6\n\
Sicilian Defense: Closed, Anti-Sveshnikov Variation, Kharlov-Kramnik Line|e4 c5 Nf3 Nc6 Nc3 e5 Bc4 Be7 d3 d6 Nd2 Bg5\n\
Sicilian Defense: Classical Variation, Anti-Sozin Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bc4 Qb6\n\
Sicilian Defense: Sozin Attack, Fischer Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bc4 e6 Bb3 Be7 Be3 O-O f4\n\
Sicilian Defense: Velimirovic Attack|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bc4 e6 Be3 Be7 Qe2\n\
Sicilian Defense: Magnus Smith Trap|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bc4 g6 Nxc6 bxc6 e5\n\
Sicilian Defense: Boleslavsky Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Be2 e5 Nb3\n\
Sicilian Defense: Boleslavsky Variation, Louma Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Be2 e5 Nxc6\n\
Sicilian Defense: Dragon Variation, Classical Variation, Grigoriev Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Be2 g6 Be3 Bg7 Qd2 O-O O-O-O\n\
Sicilian Defense: Richter-Rauzer Variation, Modern Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bg5 Bd7 Qd2\n\
Sicilian Defense: Richter-Rauzer Variation, Podebrady Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bg5 e6 Nb3\n\
Sicilian Defense: Richter-Rauzer Variation, Classical Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bg5 e6 Qd2 Be7 O-O-O O-O f4 e5\n\
Sicilian Defense: Richter-Rauzer Variation, Neo-Modern Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bg5 e6 Qd2 a6 O-O-O Bd7 f4 Be7\n\
Sicilian Defense: Richter-Rauzer Variation, Dragon Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bg5 g6\n\
Sicilian Defense: Spielmann Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Nde2\n\
Sicilian Defense: Lasker-Pelikan Variation, Schlechter Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nb3\n\
Sicilian Defense: Lasker-Pelikan Variation, Bird Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 Be6\n\
Sicilian Defense: Lasker-Pelikan Variation, Sveshnikov Variation, Novosibirsk Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 Bg7\n\
Sicilian Defense: Lasker-Pelikan Variation, Sveshnikov Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 f5\n\
Sicilian Defense: Lasker-Pelikan Variation, Sveshnikov Variation, Chelyabinsk Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5\n\
Sicilian Defense: Lasker-Pelikan Variation, Retreat Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nf3\n\
Sicilian Defense: Lasker-Pelikan Variation, Exchange Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Nxc6\n\
Sicilian Defense: Godiva Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Qb6\n\
Sicilian Defense: Flohr Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Qc7\n\
Sicilian Defense: O'Kelly Variation, Maróczy Bind, Geller Line|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 a6 c4 e5\n\
Sicilian Defense: Nimzo-American Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 d5\n\
Sicilian Defense: Kalashnikov Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6\n\
Sicilian Defense: Dragon Variation, Modern Bc4 Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 d6\n\
Sicilian Defense: Dragon Variation, Classical Variation, Alekhine Line|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Be2 O-O O-O d6 Nb3 a5\n\
Sicilian Defense: Accelerated Dragon, Exchange Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nxc6\n\
Sicilian Defense: Accelerated Dragon, Maróczy Bind, Breyer Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 Ng4\n\
Sicilian Defense: Accelerated Dragon, Simagin Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Nc2 d6 Be2 Nh6\n\
Sicilian Defense: Accelerated Dragon, Maróczy Bind, Gurgenidze Variation|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Nf6 Nc3 Nxd4 Qxd4 d6\n\
Sicilian Defense: Najdorf Variation, Opocensky Variation|e4 c5 Nf3 Nf6 Nc3 d6 d4 cxd4 Nxd4 a6 Be2 e5 Nb3 Be6 Be3\n\
Sicilian Defense: Nimzowitsch Variation, Main Line|e4 c5 Nf3 Nf6 e5 Nd5 Nc3 e6 Nxd5 exd5 d4 Nc6\n\
Sicilian Defense: O'Kelly Variation, Venice System, Gambit Line|e4 c5 Nf3 a6 c3 d5 exd5 Nf6\n\
Sicilian Defense: O'Kelly Variation, Normal System, Taimanov Line|e4 c5 Nf3 a6 d4 cxd4 Nxd4 e5\n\
Sicilian Defense: Moscow Variation, Haag Gambit|e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c3 Nf6 d4\n\
Sicilian Defense: Moscow Variation, Sokolsky Variation|e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4\n\
Sicilian Defense: Moscow Variation, Dorfman Gambit|e4 c5 Nf3 d6 Bb5+ Nc6 O-O Bd7 Qe2 g6 e5\n\
Sicilian Defense: Moscow Variation, Moscow Gambit|e4 c5 Nf3 d6 Bb5+ Nc6 O-O Bd7 c3 Nf6 Re1 a6 Bxc6 Bxc6 d4 Bxe4 Bg5\n\
Sicilian Defense: Delayed Alapin Variation, Basman-Palatnik Double Gambit|e4 c5 Nf3 d6 c3 Nf6 Be2 Nc6 d4 cxd4 cxd4 Nxe4 d5 Qa5+ Nc3 Nxc3 bxc3\n\
Sicilian Defense: Modern Variations, Anti-Qxd4 Move Order Accepted|e4 c5 Nf3 d6 d4 Nf6 dxc5 Nxe4\n\
Sicilian Defense: Modern Variations, Ginsberg Gambit|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Bc4\n\
Sicilian Defense: Kupreichik Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Bd7\n\
Sicilian Defense: Sozin Attack, Main Line, Sherbakov Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bc4 e6 Be3 Be7 Bb3 O-O O-O Na5 f4 b6\n\
Sicilian Defense: Classical Variation, Dragon Transfer|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Be2 Nxd4 Qxd4 g6\n\
Sicilian Defense: Boleslavsky Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Be2 e5\n\
Sicilian Defense: Richter-Rauzer Variation, Modern Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 Bd7\n\
Sicilian Defense: Richter-Rauzer Variation, Vitolins Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e6 Bb5\n\
Sicilian Defense: Richter-Rauzer Variation, Exchange Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e6 Nxc6\n\
Sicilian Defense: Richter-Rauzer Variation, Classical Variation, Kantscher Line|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e6 Qd2 Be7 O-O-O Nxd4 Qxd4 a6 f4 b5\n\
Sicilian Defense: Richter-Rauzer Variation, Classical Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e6 Qd2 Be7 O-O-O O-O f4 Nxd4 Qxd4\n\
Sicilian Defense: Richter-Rauzer Variation, Ivanov Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e6 Qd2 Qb6\n\
Sicilian Defense: Richter-Rauzer Variation, Neo-Modern Variation, Early Deviations|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e6 Qd2 a6\n\
Sicilian Defense: Richter-Rauzer Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e6 Qd3\n\
Sicilian Defense: Classical Variation, Fianchetto Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 g3\n\
Sicilian Defense: Sozin Attack, Flank Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 Bb3 b5\n\
Sicilian Defense: Najdorf Variation, Yates Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bd3\n\
Sicilian Defense: Najdorf Variation, Opocensky Variation, Modern Line|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O Be6\n\
Sicilian Defense: Najdorf Variation, Opocensky Variation, Traditional Line|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O\n\
Sicilian Defense: Najdorf Variation, Scheveningen Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e6 O-O Nbd7\n\
Sicilian Defense: Scheveningen Variation, Classical Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e6 O-O Qc7\n\
Sicilian Defense: Najdorf Variation, English Attack, Anti-English|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 Ng4\n\
Sicilian Defense: Najdorf Variation, English Attack|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3\n\
Sicilian Defense: Najdorf Variation, English Attack|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 h3\n\
Sicilian Defense: Najdorf Variation, English Attack|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be7 f3\n\
Sicilian Defense: Najdorf Variation, English Attack|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be7 h3\n\
Sicilian Defense: Scheveningen Variation, English Attack, with Qd2|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e6 Qd2\n\
Sicilian Defense: Scheveningen Variation, English Attack, with f3|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e6 f3\n\
Sicilian Defense: Scheveningen Variation, Delayed Keres Attack, Perenyi Gambit|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e6 g4 e5 Nf5 g6 g5\n\
Sicilian Defense: Najdorf Variation, Main Line|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7\n\
Sicilian Defense: Najdorf Variation, Browne Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 h6 Bh4 Qc7\n\
Sicilian Defense: Najdorf Variation, Neo-Classical Defense|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Nc6\n\
Sicilian Defense: Najdorf Variation, Poisoned Pawn Accepted|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Qb6 Qd2 Qxb2 Rb1 Qa3\n\
Sicilian Defense: Najdorf Variation, Polugaevsky Variation, Simagin Line|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 b5 e5 dxe5 fxe5 Qc7 Qe2\n\
Sicilian Defense: Najdorf Variation, Petronić Attack|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Rg1\n\
Sicilian Defense: Scheveningen Variation, Classical Variation, Paulsen Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 f4 e6 Be2 Qc7 O-O Nc6\n\
Sicilian Defense: Najdorf Variation, Zagreb Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 g3\n\
Sicilian Defense: Najdorf Variation, Adams Attack|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 h3\n\
Sicilian Defense: Venice Attack|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Bb5+\n\
Sicilian Defense: Dragon Variation, Classical Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O Nc6 Be3\n\
Sicilian Defense: Dragon Variation, Classical Variation, Maróczy Line|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O O-O Be3 Nc6 Nb3 Be6 f4 Na5\n\
Sicilian Defense: Dragon Variation, Classical Variation, Tartakower Line|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O O-O Be3 Nc6 Nb3 Be6 f4 Qc8\n\
Sicilian Defense: Dragon Variation, Classical Variation, Battery Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O O-O Be3 Nc6 Qd2\n\
Sicilian Defense: Dragon Variation, Classical Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 Be2 Nc6 Nb3\n\
Sicilian Defense: Dragon Variation, Yugoslav Attack, Sosonko Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 Nc6 Qd2 O-O Bc4 Nd7\n\
Sicilian Defense: Dragon Variation, Yugoslav Attack, Czerniak Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 Nc6 Qd2 O-O Bc4 Nxd4 Bxd4 Be6\n\
Sicilian Defense: Dragon Variation, Yugoslav Attack, Modern Line|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 Nc6 Qd2 O-O O-O-O\n\
Sicilian Defense: Dragon Variation, Yugoslav Attack, Main Line|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 Bb3\n\
Sicilian Defense: Dragon Variation, Yugoslav Attack, Chinese Dragon|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rb8\n\
Sicilian Defense: Dragon Variation, Yugoslav Attack, Old Line|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8\n\
Sicilian Defense: Dragon Variation, Yugoslav Attack, Panov Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 g4\n\
Sicilian Defense: Dragon Variation, Yugoslav Attack, Hungarian Dragon|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Nc6 f3 h5\n\
Sicilian Defense: Dragon Variation, Levenfish Variation, Main Line|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 f4 Nbd7\n\
Sicilian Defense: Dragon Variation, Fianchetto Variation|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 g3\n\
Sicilian Defense: Prins Variation, Venice Attack|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3 e5 Bb5+\n\
Sicilian Defense: Dragon Variation, Accelerated Dragon|e4 c5 Nf3 d6 d4 cxd4 Nxd4 g6\n\
Sicilian Defense: Chekhover Variation, Zaitsev Defense|e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 Qd7\n\
Sicilian Defense: Kan Variation, Wing Attack, Fianchetto Variation|e4 c5 Nf3 e6 Nc3 a6 g3 b5 d4 cxd4 Nxd4\n\
Sicilian Defense: Delayed Alapin Variation|e4 c5 Nf3 e6 c3 d5 exd5 Qxd5 d4 Nf6\n\
Sicilian Defense: Delayed Alapin Variation|e4 c5 Nf3 e6 c3 d5 exd5 exd5 Bb5+ Nc6 O-O Bd6 d4\n\
Sicilian Defense: Paulsen-Basman Defense|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Bc5\n\
Sicilian Defense: Taimanov Variation, Modern Line|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nb5 d6 c4 Nf6 N1c3 a6 Na3 Be7 Be2 O-O O-O b6\n\
Sicilian Defense: Taimanov Variation, Gary Gambit|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nb5 d6 c4 Nf6 N1c3 a6 Na3 d5\n\
Sicilian Defense: Four Knights Variation, American Attack|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Nf6 Ndb5 Bb4 Nd6+\n\
Sicilian Defense: Four Knights Variation, Cobra Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Nf6 Ndb5 Bc5\n\
Sicilian Defense: Four Knights Variation, Sveshnikov Transfer|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Nf6 Ndb5 d6\n\
Sicilian Defense: Four Knights Variation, Exchange Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Nf6 Nxc6\n\
Sicilian Defense: Scheveningen Variation, Classical Main Line|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be2 a6 O-O Nf6 Be3 Be7 f4 d6 Qe1 O-O\n\
Sicilian Defense: Scheveningen Variation, Classical Variation, Paulsen Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be2 a6 O-O Nf6 Be3 d6 f4\n\
Sicilian Defense: Scheveningen Variation, Classical Variation, Paulsen Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be2 a6 O-O Nf6 Kh1 Be7 f4 d6 a4\n\
Sicilian Defense: Taimanov Variation, Bastrikov Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Be2\n\
Sicilian Defense: Taimanov Variation, Bastrikov Variation, Ponomariov Gambit|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Ndb5 Qb8 Be3 a6 Bb6\n\
Sicilian Defense: Taimanov Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 a6\n\
Sicilian Defense: Scheveningen Variation, Modern Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 d6 Be2 Nf6\n\
Sicilian Defense: Pin Variation, Jaffe Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Bb4 Bd3 e5\n\
Sicilian Defense: Pin Variation, Koch Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Bb4 e5\n\
Sicilian Defense: Scheveningen Variation, Vitolins Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bb5+\n\
Sicilian Defense: Sozin Attack|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Bc4\n\
Sicilian Defense: Scheveningen Variation, Modern Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 d6 Be2 Be7 O-O O-O f4 Nc6 Be3 Bd7 Nb3\n\
Sicilian Defense: Scheveningen Variation, Tal Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 d6 f4 Nc6 Be3 Be7 Qf3\n\
Sicilian Defense: Scheveningen Variation, Fianchetto Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 d6 g3\n\
Sicilian Defense: Scheveningen Variation, Keres Attack|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 d6 g4\n\
Sicilian Defense: Kveinys Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Qb6\n\
Sicilian Defense: Kan Variation, Polugaevsky Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Bc5\n\
Sicilian Defense: Kan Variation, Gipslis Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Nf6 O-O d6 c4 g6\n\
Sicilian Defense: Kan Variation, Swiss Cheese Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 g6\n\
Sicilian Defense: Kan Variation, Wing Attack, Christiansen's Dream|e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Nc3 b5 Bd3 Qb6 Be3 Bc5 Qg4\n\
Sicilian Defense: Kan Variation, Wing Attack, Spraggett Attack|e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Nc3 b5 Bd3 Qb6 Nf3\n\
Sicilian Defense: Kan Variation, Knight Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Nc3 b5 g3 Bb7 Bg2\n\
Sicilian Defense: Kan Variation, Maróczy Bind, Bronstein Variation|e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 c4 Nf6 Nc3 Bb4 Bd3 Nc6 Bc2\n\
Pterodactyl Defense: Sicilian, Unpin|e4 c5 Nf3 g6 d4 Bg7 Nc3 Qa5 Bd2\n\
Sicilian Defense: Hyperaccelerated Pterodactyl, Exchange Variation|e4 c5 Nf3 g6 d4 Bg7 dxc5 Qa5+ Nc3 Bxc3+ bxc3 Qxc3+\n\
Sicilian Defense: Wing Gambit, Romanian Defense|e4 c5 b4 cxb4 a3 d5 exd5 Qxd5 Nf3 e5 Bb2 Nc6 c4 Qe6\n\
Sicilian Defense: Alapin Variation, Stoltz Attack, Ivanchuk Line|e4 c5 c3 Nf6 e5 Nd5 Nf3 Nc6 Bc4 Nb6 Bb3 c4 Bc2 Qc7 Qe2 g5\n\
Sicilian Defense: Heidenfeld Variation|e4 c5 c3 Nf6 e5 Nd5 Nf3 Nc6 Na3\n\
Sicilian Defense: Alapin Variation, Smith-Morra Declined|e4 c5 c3 Nf6 e5 Nd5 d4 cxd4\n\
Sicilian Defense: Alapin Variation, Barmen Defense, Milner-Barry Attack|e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 cxd4 cxd4 e5 Nc3 Bb4 Be2\n\
Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line|e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4\n\
Sicilian Defense: Alapin Variation, Barmen Defense, Endgame Variation|e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Nc3 Bxf3 gxf3 Qxd4 Qxd4 Nxd4\n\
Sicilian Defense: Alapin Variation, Barmen Defense|e4 c5 c3 d5 exd5 Qxd5 d4 g6 Nf3\n\
Sicilian Defense: Gloria Variation|e4 c5 c4 d6 Nc3 Nc6 g3 h5\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Chicago Defense|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Bc4 e6 Nf3 d6 O-O a6 Qe2 b5 Bb3 Ra7\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Classical Formation|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 a6 O-O Nf6\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Scheveningen Formation|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Fianchetto Defense|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 g6\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Pin Defense|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Bb4\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Morphy Defense|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Bc5\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Siberian Variation, Siberian Trap|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 Qe2 Nf6 O-O Ng4\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Larsen Defense|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 Qe2 a6 O-O Bd6\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Morphy Defense Deferred|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 a6 O-O b5 Bb3 Bc5\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Fianchetto Defense|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 g6\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Chicago Defense|e4 c5 d4 cxd4 c3 dxc3 Nxc3 d6 Nf3 e6 Bc4 Nf6 O-O a6\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Fianchetto Defense|e4 c5 d4 cxd4 c3 dxc3 Nxc3 d6 Nf3 g6\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Taimanov Formation|e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Bc4 a6 Nf3 Ne7\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Kan Formation|e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Nf3 a6\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Finegold Defense|e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Nf3 d6 Bc4 a6 O-O Be7 Qe2 Nf6\n\
Sicilian Defense: Smith-Morra Gambit Accepted, Fianchetto Defense|e4 c5 d4 cxd4 c3 dxc3 Nxc3 g6\n\
Sicilian Defense: McDonnell Attack|e4 c5 f4 Nc6 Nf3 g6 Bb5 Bg7 Bxc6 bxc6 O-O d6 d3 Nf6\n\
Sicilian Defense: McDonnell Attack|e4 c5 f4 Nc6 Nf3 g6 Bb5 Bg7 c3 Nf6\n\
Caro-Kann Defense: Two Knights Attack, Mindeno Variation, Retreat Line|e4 c6 Nc3 d5 Nf3 Bg4 h3 Bh5\n\
Caro-Kann Defense: Two Knights Attack, Mindeno Variation, Exchange Line|e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3\n\
Caro-Kann Defense: Endgame Variation|e4 c6 Nf3 d5 d3 dxe4 dxe4 Qxd1+ Kxd1\n\
Caro-Kann Defense: Accelerated Panov Attack, Modern Variation|e4 c6 c4 d5 exd5 cxd5 cxd5 Nf6\n\
Caro-Kann Defense: Accelerated Panov Attack, Pseudo-Scandinavian|e4 c6 c4 d5 exd5 cxd5 cxd5 Qxd5\n\
Caro-Kann Defense: Breyer Variation, Stein Attack|e4 c6 d3 d5 Nd2 g6 Ngf3 Bg7 g3 e5 Bg2 Ne7 O-O O-O b4\n\
Caro-Kann Defense: Karpov Variation, Modern Variation, Kasparov Attack|e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Ng3\n\
Caro-Kann Defense: Alekhine Gambit|e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Bd3\n\
Caro-Kann Defense: Forgacs Variation|e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6 Bc4\n\
Caro-Kann Defense: Tartakower Variation, Perlis Line|e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O Qc2 h6\n\
Caro-Kann Defense: Bronstein-Larsen Variation|e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ gxf6\n\
Caro-Kann Defense: Classical Variation, Flohr Variation|e4 c6 d4 d5 Nd2 dxe4 Nxe4 Bf5 Ng3 Bg6 Nh3\n\
Caro-Kann Defense: Classical Variation, Maróczy Attack|e4 c6 d4 d5 Nd2 dxe4 Nxe4 Bf5 Ng3 Bg6 f4\n\
Caro-Kann Defense: Classical Variation, Spassky Variation|e4 c6 d4 d5 Nd2 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5\n\
Caro-Kann Defense: Karpov Variation, Smyslov Variation, Main Line|e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nd7 Bc4 Ngf6 Ng5 e6 Qe2 Nb6 Bb3\n\
Caro-Kann Defense: Karpov Variation, Tiviakov-Fischer Attack|e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nd7 Bc4 Ngf6 Nxf6+ Nxf6\n\
Caro-Kann Defense: Karpov Variation, Modern Variation, Ivanchuk Defense|e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nd7 Ng5 Ndf6\n\
Caro-Kann Defense: Karpov Variation, Modern Main Line|e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nd7 Ng5 Ngf6 Bd3 e6 N1f3 Bd6 Qe2 h6 Ne4 Nxe4 Qxe4\n\
Caro-Kann Defense: Finnish Variation|e4 c6 d4 d5 Nd2 dxe4 Nxe4 h6\n\
Caro-Kann Defense: Advance Variation, Van der Wiel Attack, Dreyev Defense|e4 c6 d4 d5 e5 Bf5 Nc3 Qb6\n\
Caro-Kann Defense: Advance Variation, Van der Wiel Attack|e4 c6 d4 d5 e5 Bf5 Nc3 e6 g4 Bg6 Nge2 c5 h4\n\
Caro-Kann Defense: Advance, Short Variation|e4 c6 d4 d5 e5 Bf5 c3 e6 Be2\n\
Caro-Kann Defense: Exchange Variation, Rubinstein Variation|e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4\n\
Caro-Kann Defense: Exchange Variation|e4 c6 d4 d5 exd5 cxd5 Nf3 Nc6\n\
Caro-Kann Defense: Panov Attack|e4 c6 d4 d5 exd5 cxd5 c4 Nc6 Nc3 Nf6 Nf3 e6 cxd5 exd5 Bb5 Bd6 Bg5 O-O O-O\n\
Caro-Kann Defense: Panov Attack|e4 c6 d4 d5 exd5 cxd5 c4 Nc6 Nc3 Nf6 Nf3 e6 cxd5 exd5 Bb5 Bg4\n\
Caro-Kann Defense: Panov Attack, Modern Defense, Czerniak Line|e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 Nc6 Bg5 Qa5\n\
Caro-Kann Defense: Panov Attack, Modern Defense, Reifir-Spielmann Line|e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 Nc6 Bg5 Qb6\n\
Caro-Kann Defense: Panov-Botvinnik, Herzog Defense|e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 Nc6 Bg5 dxc4 d5 Na5\n\
Caro-Kann Defense: Panov Attack, Modern Defense, Carlsbad Line|e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 Nc6 Bg5 e6\n\
Caro-Kann Defense: Panov Attack, Modern Defense, Mieses Line|e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 Nc6 Nf3 Bg4\n\
Caro-Kann Defense: Panov Attack|e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 Nc6 Nf3 e6 c5\n\
Caro-Kann Defense: Panov Attack, Main Line|e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4\n\
Caro-Kann Defense: Panov Attack, Fianchetto Defense, Fianchetto Gambit|e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 g6 cxd5 Bg7\n\
Caro-Kann Defense: Panov Attack, Gunderam Attack|e4 c6 d4 d5 exd5 cxd5 c4 Nf6 c5\n\
Caro-Kann Defense: Maróczy Variation, Maróczy Gambit|e4 c6 d4 d5 f3 dxe4 fxe4 e5 Nf3 exd4 Bc4\n\
Scandinavian Defense: Portuguese Gambit, Lusophobe Variation|e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2\n\
Scandinavian Defense: Portuguese Gambit, Elbow Variation|e4 d5 exd5 Nf6 d4 Bg4 Bb5+ c6\n\
Scandinavian Defense: Portuguese Gambit, Melbourne Shuffle Variation|e4 d5 exd5 Nf6 d4 Bg4 f3 Bf5 Bb5+ Nbd7 Nc3\n\
Scandinavian Defense: Portuguese Gambit, Jadoul Variation|e4 d5 exd5 Nf6 d4 Bg4 f3 Bf5 Bb5+ Nbd7 c4\n\
Scandinavian Defense: Portuguese Gambit, Banker Variation|e4 d5 exd5 Nf6 d4 Bg4 f3 Bf5 c4\n\
Scandinavian Defense: Richter Variation|e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6\n\
Scandinavian Defense: Grünfeld Variation|e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Ne5 c6 g4\n\
Scandinavian Defense: Schiller-Pytel Variation, Modern Variation|e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Bc4 c6 Nge2 Bf5 Bf4 Qb4\n\
Scandinavian Defense: Bronstein Variation|e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6\n\
Scandinavian Defense: Schiller-Pytel Variation|e4 d5 exd5 Qxd5 Nc3 Qd6 d4 c6\n\
Scandinavian Defense: Valencian Variation, Main Line|e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4\n\
Scandinavian Defense: Valencian Variation, Ilundain Variation|e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 c6\n\
Lion Defense: Anti-Philidor, Lion's Cave, Lion Claw Gambit|e4 d6 d4 Nf6 Nc3 Nbd7 f4 e5 Nf3 exd4 Qxd4 c6 Bc4 d5\n\
Philidor Defense: Lion Variation, Sozin Variation|e4 d6 d4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O Qe2 c6 a4 exd4\n\
Pirc Defense: Chinese Variation|e4 d6 d4 Nf6 Nc3 g6 Be2 Bg7 g4\n\
Pirc Defense: Bayonet Attack|e4 d6 d4 Nf6 Nc3 g6 Be2 Bg7 h4\n\
Pirc Defense: 150 Attack, Sveshnikov-Jansa Attack|e4 d6 d4 Nf6 Nc3 g6 Be3 c6 h3\n\
Pirc Defense: Classical Variation, Quiet System, Parma Defense|e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4\n\
Pirc Defense: Classical Variation, Quiet System, Chigorin Line|e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Nc6\n\
Pirc Defense: Classical Variation, Quiet System, Czech Defense|e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O c6\n\
Pirc Defense: Classical Variation, Schlechter Variation|e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 h3\n\
Pirc Defense: Austrian Attack, Ljubojevic Variation|e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Bc4\n\
Pirc Defense: Austrian Attack, Weiss Variation|e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3\n\
Pirc Defense: Austrian Attack, Kurajica Variation|e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Be3\n\
Pirc Defense: Austrian Attack, Unzicker Attack, Bronstein Variation|e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O e5 Nfd7 h4\n\
Pirc Defense: Austrian Attack, Dragon Formation|e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5\n\
Bishop's Opening: Four Pawns Gambit|e4 e5 Bc4 Bc5 b4 Bxb4 f4 exf4 Nf3 Be7 d4 Bh4+ g3 fxg3 O-O gxh2+ Kh1\n\
Bishop's Opening: Pratt Variation|e4 e5 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 exf6 dxc4 Qh5 O-O\n\
Bishop's Opening: Lewis Countergambit, Walker Variation|e4 e5 Bc4 Bc5 c3 d5 Bxd5 Nf6 d4\n\
King's Gambit Declined: Classical, Svenonius Variation|e4 e5 Bc4 Nc6 Nc3 Nf6 d3 Bc5 f4 d6 Nf3 Bg4 h3 Bxf3 Qxf3 exf4\n\
Bishop's Opening: Urusov Gambit, Panov Variation|e4 e5 Bc4 Nf6 d4 exd4 Nf3 d5 exd5 Bb4+ c3 Qe7+\n\
Bishop's Opening: Lisitsyn Variation|e4 e5 Bc4 c6 d4 d5 exd5 cxd5 Bb5+ Bd7 Bxd7+ Nxd7 dxe5 Nxe5 Ne2\n\
Bishop's Opening: Vienna Hybrid, Hromádka Variation|e4 e5 Nc3 Nc6 Bc4 Nf6 d3 Bb4 Ne2\n\
Vienna Gambit, with Max Lange Defense: Quelle Gambit|e4 e5 Nc3 Nc6 f4 Bc5 fxe5 d6\n\
Vienna Gambit, with Max Lange Defense: Cunningham Defense|e4 e5 Nc3 Nc6 f4 exf4 Nf3 Be7\n\
Vienna Gambit, with Max Lange Defense: Hamppe-Allgaier Gambit, Alapin Variation|e4 e5 Nc3 Nc6 f4 exf4 Nf3 g5 h4 g4 Ng5 d6\n\
Vienna Gambit, with Max Lange Defense: Steinitz Gambit, Fraser-Minckwitz Defense|e4 e5 Nc3 Nc6 f4 exf4 d4 Qh4+ Ke2 b6\n\
Vienna Gambit, with Max Lange Defense: Steinitz Gambit, Zukertort Defense|e4 e5 Nc3 Nc6 f4 exf4 d4 Qh4+ Ke2 d5\n\
Vienna Gambit, with Max Lange Defense: Steinitz Gambit, Paulsen Defense|e4 e5 Nc3 Nc6 f4 exf4 d4 Qh4+ Ke2 d6\n\
Vienna Gambit, with Max Lange Defense: Steinitz Gambit, Sörensen Defense|e4 e5 Nc3 Nc6 f4 exf4 d4 Qh4+ Ke2 g5\n\
Vienna Game: Paulsen Variation, Mariotti Gambit|e4 e5 Nc3 Nc6 g3 Bc5 Bg2 h5 Nf3 h4\n\
Vienna Game: Paulsen Variation|e4 e5 Nc3 Nc6 g3 Nf6 Bg2 Bc5 Nge2 d5\n\
Vienna Game: Stanley Variation, Eifel Gambit|e4 e5 Nc3 Nf6 Bc4 Bc5 Nge2 b5\n\
Vienna Game: Stanley Variation, Alekhine Variation|e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Be7 Nf3 Nc6 Nxe5\n\
Vienna Game: Stanley Variation, Frankenstein-Dracula Variation|e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qe7 Nxc7+ Kd8 Nxa8 b6\n\
King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit, Morphy Defense|e4 e5 Nc3 Nf6 f4 d5 exd5 e4 d3 Bb4 Bd2 e3\n\
Vienna Game: Vienna Gambit, Breyer Variation|e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7\n\
Vienna Game: Vienna Gambit, Kaufmann Variation|e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Bg4 Qe2\n\
Vienna Game: Heyde Variation|e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 f5 d4\n\
Vienna Game: Vienna Gambit, Wurzburger Trap|e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 d3 Qh4+ g3 Nxg3 Nf3 Qh5 Nxd5\n\
Vienna Game: Paulsen Variation, Pollock Gambit|e4 e5 Nc3 Nf6 g3 Bc5 Bg2 Nc6 Nge2 d5 exd5\n\
Vienna Game: Mieses Variation, Erben Gambit|e4 e5 Nc3 Nf6 g3 d5 exd5 c6\n\
Ruy Lopez: Alapin Defense, Alapin Gambit|e4 e5 Nf3 Nc6 Bb5 Bb4 c3 Ba5 Bxc6 dxc6\n\
Ruy Lopez: Classical Defense, Zaitsev Variation|e4 e5 Nf3 Nc6 Bb5 Bc5 O-O Nd4 b4\n\
Ruy Lopez: Classical Variation, Charousek Variation|e4 e5 Nf3 Nc6 Bb5 Bc5 c3 Bb6\n\
Ruy Lopez: Classical Variation, Cordel Gambit|e4 e5 Nf3 Nc6 Bb5 Bc5 c3 f5\n\
Ruy Lopez: Bird Variation, Paulsen Variation|e4 e5 Nf3 Nc6 Bb5 Nd4 Nxd4 exd4 O-O Ne7\n\
Ruy Lopez: Classical Variation, Modern Main Line|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Bc5 c3 O-O d4 Bb6 Bg5\n\
Ruy Lopez: Berlin Defense, Winawer Attack|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 Qe2 Nd6 Bxc6 bxc6 dxe5 Nb7 Nd4\n\
Ruy Lopez: Berlin Defense, Pillsbury Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 Qe2 Nd6 Bxc6 bxc6 dxe5 Nb7 b3\n\
Ruy Lopez: Berlin Defense, Zukertort Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 Qe2 Nd6 Bxc6 bxc6 dxe5 Nb7 c4\n\
Ruy Lopez: Berlin Defense, Cordel Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 Qe2 Nd6 Bxc6 bxc6 dxe5 Nf5\n\
Ruy Lopez: Berlin Defense, Minckwitz Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Be7 dxe5\n\
Ruy Lopez: Open Berlin Defense, Showalter Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4\n\
Ruy Lopez: Berlin Defense, l'Hermet Variation, Westerinen Line|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Ne4\n\
Ruy Lopez: Berlin Defense, Berlin Wall|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Bd7\n\
Ruy Lopez: Open Berlin Defense, l'Hermet Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 dxe5\n\
Ruy Lopez: Berlin Defense, Rosenthal Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 a6\n\
Ruy Lopez: Berlin Defense, Closed Bernstein Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O d6 d4 Bd7 Nc3 Be7 Bg5\n\
Ruy Lopez: Berlin Defense, Closed Showalter Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O d6 d4 Bd7 Nc3 Be7 Bxc6\n\
Ruy Lopez: Berlin Defense, Closed Wolf Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O d6 d4 Bd7 Nc3 exd4\n\
Ruy Lopez: Closed Berlin Defense, Chigorin Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O d6 d4 Nd7\n\
Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Kaufmann Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Be3\n\
Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Anderssen Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 Bxc6+\n\
Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Duras Variation|e4 e5 Nf3 Nc6 Bb5 Nf6 d3 d6 c4\n\
Ruy Lopez: Berlin Defense, Nyholm Attack|e4 e5 Nf3 Nc6 Bb5 Nf6 d4 exd4 O-O\n\
Ruy Lopez: Cozio Defense, Paulsen Variation|e4 e5 Nf3 Nc6 Bb5 Nge7 Nc3 g6\n\
Ruy Lopez: Morphy Defense, Classical Defense Deferred|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Bc5\n\
Ruy Lopez: Morphy Defense, Bayreuth Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 Bxc6\n\
Ruy Lopez: Morphy Defense, Tarrasch Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 Nc3\n\
Ruy Lopez: Morphy Defense, Møller Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Bc5\n\
Ruy Lopez: Closed, Delayed Exchange|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Bxc6\n\
Ruy Lopez: Closed, Morphy Attack|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Nc3\n\
Ruy Lopez: Closed, Worrall Attack, Castling Line|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Qe2 b5 Bb3 O-O\n\
Ruy Lopez: Closed, Worrall Attack, Delayed Castling Line|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Qe2 b5 Bb3 d6\n\
Ruy Lopez: Closed, Trajkovic Counterattack|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 Bb7\n\
Ruy Lopez: Closed, Anti-Marshall|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4\n\
Ruy Lopez: Marshall Attack|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 a4 Bb7\n\
Ruy Lopez: Closed, Pilnik Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O d3 d6 c3\n\
Ruy Lopez: Closed, Lutikov Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O Bc2\n\
Ruy Lopez: Closed, Suetin Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O a3\n\
Ruy Lopez: Closed, Yates Variation, Short Attack|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O d4 Bg4 a4\n\
Ruy Lopez: Closed, Flohr System|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Bb7\n\
Ruy Lopez: Closed, Kholmov Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Be6\n\
Ruy Lopez: Closed, Chigorin Defense|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5\n\
Ruy Lopez: Closed, Breyer Defense, Quiet Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d3\n\
Ruy Lopez: Closed, Breyer Defense, Zaitsev Hybrid|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7\n\
Ruy Lopez: Closed, Karpov Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nd7\n\
Ruy Lopez: Closed, Zaitsev System|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Re8\n\
Ruy Lopez: Closed, Smyslov Defense|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 h6\n\
Ruy Lopez: Closed, Averbakh Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 d6\n\
Ruy Lopez: Closed, Martinez Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 d3\n\
Ruy Lopez: Open, Knorre Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 Nc3\n\
Ruy Lopez: Morphy Defense, Tartakower Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 Qe2\n\
Ruy Lopez: Open, Classical Defense, Main Line|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 Be7 Re1 b5 Bb3 d5 dxe5 Be6 c3\n\
Ruy Lopez: Open, Bernstein Variation, Luther Line|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 Nbd2 Bc5 Qe1\n\
Ruy Lopez: Open, Classical Defense|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 Nbd2 Nc5 c3 Be7\n\
Ruy Lopez: Open, St. Petersburg Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 c3 Bc5 Nbd2\n\
Ruy Lopez: Open, Motzko Attack, Nenarokov Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 c3 Bc5 Qd3 Ne7\n\
Ruy Lopez: Open, Classical Defense|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 c3 Be7\n\
Ruy Lopez: Open, Berlin Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 c3 Nc5\n\
Ruy Lopez: Open, Friess Attack|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Nxe5\n\
Ruy Lopez: Open, Riga Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 exd4\n\
Ruy Lopez: Morphy Defense, Arkhangelsk Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O b5 Bb3 Bb7\n\
Ruy Lopez: Morphy Defense, Neo-Arkhangelsk Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O b5 Bb3 Bc5\n\
Ruy Lopez: Morphy Defense, Wing Attack|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O b5 Bb3 Be7 a4\n\
Ruy Lopez: Rabinovich Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O b5 Bb3 d6 Ng5 d5 exd5 Nd4 Re1 Bc5 Rxe5+ Kf8\n\
Ruy Lopez: Steinitz Defense Deferred, Lipnitsky Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O d6 Bxc6+ bxc6 d4 Bg4\n\
Ruy Lopez: Steinitz Defense Deferred, Boleslavsky Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O d6 Bxc6+ bxc6 d4 Nxe4 Re1 f5 dxe5 d5 Nc3\n\
Ruy Lopez: Closed, Worrall Attack, Castling Line|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 Qe2 Be7 O-O b5 Bb3 O-O c3 d5 d3\n\
Ruy Lopez: Wormald Attack, Grünfeld Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 Qe2 b5 Bb3 Be7 d4 d6 c3 Bg4\n\
Ruy Lopez: Morphy Defense, Jaffe Gambit|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 c3\n\
Ruy Lopez: Morphy Defense, Duras Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d3 d6 c4\n\
Ruy Lopez: Morphy Defense, Mackenzie Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 d4\n\
Ruy Lopez: Morphy Defense, Cozio Defense|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nge7\n\
Ruy Lopez: Morphy Defense, Graz Variation|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 b5 Bb3 Bc5\n\
Ruy Lopez: Noah's Ark Trap|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 b5 Bb3 d6 d4 Nxd4 Nxd4 exd4 Qxd4 c5\n\
Ruy Lopez: Morphy Defense, Modern Steinitz Defense|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 Bxc6+ bxc6 d4 f6\n\
Ruy Lopez: Morphy Defense, Modern Steinitz Defense|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 Nc3\n\
Ruy Lopez: Morphy Defense, Modern Steinitz Defense|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 Bd7 d4 Nge7\n\
Ruy Lopez: Morphy Defense, Modern Steinitz Defense|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 f5 exf5 Bxf5 O-O\n\
Ruy Lopez: Morphy Defense, Modern Steinitz Defense|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c4\n\
Ruy Lopez: Morphy Defense, Fianchetto Defense Deferred|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 g6\n\
Ruy Lopez: Exchange Variation, Lutikov Variation|e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 bxc6\n\
Ruy Lopez: Exchange Variation, Romanovsky Variation|e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nc3 f6 d3\n\
Ruy Lopez: Exchange Variation, King's Bishop Variation|e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bd6\n\
Ruy Lopez: Exchange Variation, Alapin Gambit|e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 h3 h5\n\
Ruy Lopez: Exchange Variation, Bronstein Variation|e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Qd6\n\
Ruy Lopez: Exchange Variation, Gligoric Variation|e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6\n\
Ruy Lopez: Exchange Variation, Alekhine Variation|e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 d4 exd4 Qxd4 Qxd4 Nxd4 Bd6\n\
Ruy Lopez: Exchange, Alekhine Variation|e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 d4 exd4 Qxd4 Qxd4 Nxd4 Bd7\n\
Ruy Lopez: Spanish Countergambit, Harding Gambit|e4 e5 Nf3 Nc6 Bb5 d5 Nxe5 Qg5 Nxc6\n\
Ruy Lopez: Spanish Countergambit, Harding Countergambit, Fricke Gambit|e4 e5 Nf3 Nc6 Bb5 d5 Nxe5 Qg5 O-O\n\
Ruy Lopez: Steinitz Defense, Semi-Duras Variation|e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 c4\n\
Ruy Lopez: Steinitz Defense, Center Gambit|e4 e5 Nf3 Nc6 Bb5 d6 d4 exd4 O-O\n\
Ruy Lopez: Schliemann Defense, Tartakower Variation|e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 Nf6\n\
Ruy Lopez: Morphy Defense, Modern Steinitz Defense, Fianchetto Variation|e4 e5 Nf3 Nc6 Bb5 g6 c3 a6 Ba4 d6 d4 Bd7\n\
Ruy Lopez: Fianchetto Defense, Kevitz Gambit|e4 e5 Nf3 Nc6 Bb5 g6 c3 f5\n\
Ruy Lopez: Cozio Defense, Tartakower Gambit|e4 e5 Nf3 Nc6 Bb5 g6 d4 exd4 Nxd4 Bg7 Be3 Nge7 Nc3 O-O Qd2 d5\n\
Italian Game: Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3 Nf6 O-O O-O d3\n\
Italian Game: Classical Variation, Albin Gambit|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 c3\n\
Italian Game: Classical Variation, Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 O-O c3 d5\n\
Italian Game: Classical Variation, Giuoco Pianissimo, with a5|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 a5 c3\n\
Italian Game: Classical Variation, Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 Bb6\n\
Italian Game: Classical Variation, Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 O-O\n\
Italian Game: Classical Variation, Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 a5\n\
Italian Game: Classical Variation, Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 a6 Re1 Ba7\n\
Italian Game: Classical Variation, Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 a6 a4 Ba7\n\
Italian Game: Classical Variation, Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 a6 a4 O-O\n\
Italian Game: Classical Variation, Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 h6 Nbd2\n\
Italian Game: Classical Variation, Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 h6 Re1\n\
Italian Game: Classical Variation, Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 h6 c3\n\
Italian Game: Scotch Gambit, Max Lange Attack Accepted|e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 exd4 e5 d5 exf6 dxc4 Re1+ Be6 fxg7\n\
Italian Game: Evans Gambit Declined, Cordel Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 Bb2\n\
Italian Game: Evans Gambit Declined, Showalter Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 a6 Nc3\n\
Italian Game: Evans Gambit Declined, Vasquez Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 b5 Na5 Nxe5 Qg5 Bxf7+ Ke7 Qh5\n\
Italian Game: Evans Gambit, Richardson Attack|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 O-O Nf6 d4 O-O Nxe5\n\
Italian Game: Evans Gambit, Lasker Defense|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 O-O d6 d4 Bb6\n\
Italian Game: Evans Gambit, Sanders-Alapin Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 O-O d6 d4 Bd7\n\
Italian Game: Evans Gambit, Alapin-Steinitz Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 O-O d6 d4 Bg4\n\
Italian Game: Evans Gambit, Leonhardt Countergambit|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 b5\n\
Italian Game: Evans Gambit, Tartakower Attack|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 d6 Qb3\n\
Italian Game: Evans Gambit, Mieses Defense|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Nge7\n\
Italian Game: Evans Gambit, Dufresne Defense|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3\n\
Italian Game: Evans Gambit, Waller Attack|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d6 Qb3\n\
Italian Game: Evans Gambit, Morphy Attack|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d6 cxd4 Bb6 Nc3\n\
Italian Game: Evans Gambit, Compromised Defense|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O dxc3\n\
Italian Game: Evans Gambit, Fraser Attack|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4 exd4 O-O d6 cxd4 Bb6 Nc3 Bg4 Qa4\n\
Italian Game: Evans Gambit, Göring Attack|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4 exd4 O-O d6 cxd4 Bb6 Nc3 Na5 Bg5\n\
Italian Game: Evans Gambit, Paulsen Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4 exd4 O-O d6 cxd4 Bb6 d5 Na5 Bb2 Ne7\n\
Italian Game: Evans Gambit, Harding Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4 exd4 cxd4 Bb4+ Bd2\n\
Italian Game: Evans Gambit, Stone-Ware Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bd6\n\
Italian Game: Evans Gambit, Anderssen Variation, Cordel Line|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5\n\
Italian Game: Evans Gambit, Mayet Defense|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bf8\n\
Italian Game: Evans Gambit, Hein Countergambit|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 d5\n\
Italian Game: Bird's Attack|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4\n\
Italian Game: Classical Variation, Giuoco Pianissimo, with a6|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6\n\
Italian Game: Classical Variation, with d5|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d5\n\
Italian Game: Classical Variation, Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 Nbd2 O-O O-O\n\
Italian Game: Classical Variation, Giuoco Pianissimo, with a6|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 Nbd2 a6\n\
Italian Game: Classical Variation, Giuoco Pianissimo, Main Line|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7 h3\n\
Italian Game: Classical Variation, Giuoco Pianissimo, with a4 a5|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5\n\
Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 b4\n\
Italian Game: Scotch Gambit, Walbrodt-Baird Gambit|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 O-O\n\
Italian Game: Classical Variation, Greco Gambit, Dubov Italian|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 b4\n\
Italian Game: Giuoco Piano, Cracow Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Kf1\n\
Italian Game: Giuoco Piano, Bernstein Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3 Qb3 d5\n\
Italian Game: Classical Variation, Greco Gambit, Anderssen Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 Bb5 Ne4 cxd4 Bb4+\n\
Italian Game: Classical Variation, Mestel Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Qe7 d4 Bb6 Bg5\n\
Italian Game: Classical Variation, Tarrasch Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Qe7 d4 Bb6 O-O d6 a4 a6 h3 Nf6 Re1\n\
Italian Game: Classical Variation, Eisinger Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Qe7 d4 Bb6 d5 Nb8 d6\n\
Italian Game: Classical Variation, La Bourdonnais Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4 Bb6\n\
Italian Game: Giuoco Pianissimo, Canal Variation|e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3 d6 Bg5\n\
Italian Game: Two Knights Defense|e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Nxe4 d5\n\
Italian Game: Two Knights Defense, Traxler Variation, Trencianske-Teplice Gambit|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 d4\n\
Italian Game: Two Knights Defense, Polerio Defense, Göring Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Qc7\n\
Italian Game: Two Knights Defense, Steinitz Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nh3\n\
Italian Game: Two Knights Defense, Paoli Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Qf3 Qc7 Bd3\n\
Italian Game: Two Knights Defense, Colman Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Qf3 Rb8\n\
Italian Game: Two Knights Defense, Blackburne Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Qf3 cxb5\n\
Italian Game: Two Knights Defense, Maróczy Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 d3 h6 Nf3 e4 Qe2 Nxc4 dxc4 Be7\n\
Italian Game: Two Knights Defense, Kloss Gambit|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nb4\n\
Italian Game: Two Knights Defense, Fritz, Gruber Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 c3 b5 Bf1 Nxd5 Ne4\n\
Italian Game: Giuoco Pianissimo|e4 e5 Nf3 Nc6 Bc4 Nf6 O-O Bc5 Nc3 d6 d3\n\
Italian Game: Giuoco Piano, Holzhausen Attack|e4 e5 Nf3 Nc6 Bc4 Nf6 O-O Bc5 d4 Bxd4 Nxd4 Nxd4 Bg5 d6 f4 Qe7 fxe5 dxe5 Nc3\n\
Italian Game: Giuoco Piano, Rosentreter Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 O-O Bc5 d4 Bxd4 Nxd4 Nxd4 Bg5 h6 Bh4 g5 f4\n\
Italian Game: Giuoco Pianissimo, Normal|e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5\n\
Italian Game: Two Knights Defense, Modern Bishop's Opening|e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7\n\
Italian Game: Two Knights Defense, Modern Bishop's Opening|e4 e5 Nf3 Nc6 Bc4 Nf6 d3 h6 O-O d6\n\
Italian Game: Scotch Invitation Declined|e4 e5 Nf3 Nc6 Bc4 Nf6 d4 d6\n\
Italian Game: Two Knights Defense, Perreux Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 Ng5\n\
Italian Game: Two Knights Defense, Max Lange Attack, Krause Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Bc5 e5 Ng4 c3\n\
Italian Game: Scotch Gambit, Anderssen Attack|e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3\n\
Scotch Game: Scotch Gambit, Kingside Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 Ng4\n\
Italian Game: Two Knights Defense, Keidansky Variation|e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5 d5 Bb5 Ne4 Nxd4 Bc5 Nxc6 Bxf2+ Kf1 Qh4\n\
King's Pawn Game: Tayler Opening, Inverted Hanham|e4 e5 Nf3 Nc6 Be2 Nf6 d3 d5 Nbd2\n\
King's Pawn Game: Tayler Opening, Basman Gambit|e4 e5 Nf3 Nc6 Be2 Nf6 d4 exd4 e5\n\
Three Knights Opening: Schlechter Variation|e4 e5 Nf3 Nc6 Nc3 Bb4 Nd5 Nf6\n\
Four Knights Game: Spanish Variation, Nimzowitsch Variation|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O Bxc6\n\
Four Knights Game: Spanish Variation, Svenonius Variation|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 Bxc3 bxc3 d5\n\
Four Knights Game: Spanish Variation, Janowski Variation|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 Bxc3 bxc3 d6 Re1\n\
Four Knights Game: Spanish Variation, Alatortsev Variation|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 Qe7 Ne2 d5\n\
Four Knights Game: Spanish Variation, Symmetrical Variation|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7 Re1 Nd8 d4 Bg4\n\
Four Knights Game: Spanish Variation, Symmetrical Variation, Blake Variation|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Ne7 Nh4 c6 Bc4 d5 Bb3 Qd6\n\
Four Knights Game: Spanish Variation, Symmetrical Variation|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Ne2\n\
Four Knights Game: Spanish Variation, Bardeleben Variation|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nxe5 d4 Bd6 f4 Nc6 e5 Bb4\n\
Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Gambit|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Ba4 Bc5 Nxe5 O-O\n\
Four Knights Game: Spanish Variation, Rubinstein Variation, Maróczy Variation|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Be2 Nxf3+ Bxf3 Bc5 O-O O-O d3 d6 Na4 Bb6\n\
Four Knights Game: Spanish Variation, Rubinstein Variation Accepted|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4\n\
Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Variation|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxe5 Bc5 O-O O-O\n\
Four Knights Game: Spanish Variation, Spielmann Variation|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Bxc6 dxc6 Nxe5 Nxe4 Nxe4 Qd4 O-O Qxe5 Re1 Be6 d4 Qd5\n\
Four Knights Game: Gunsberg Variation, Provincial Opening|e4 e5 Nf3 Nc6 Nc3 Nf6 a3 d6 h3\n\
Four Knights Game: Scotch Variation, Krause Gambit, Leonhardt Defense|e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5 Qe7\n\
Four Knights Game: Scotch Variation, Belgrade Gambit, Modern Defense|e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nd5 Nxe4 Qe2 f5\n\
Four Knights Game: Scotch Variation Accepted, Main Line|e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O\n\
Four Knights Game: Scotch Variation, Schmid Defense|e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Nxe4\n\
Four Knights Game: Glek System|e4 e5 Nf3 Nc6 Nc3 Nf6 g3 d5 exd5 Nxd5 Bg2 Nxc3 bxc3\n\
Three Knights Opening: Steinitz-Rosenthal Variation|e4 e5 Nf3 Nc6 Nc3 g6 d4 exd4 Nd5\n\
Ponziani Opening: Jaenisch Counterattack|e4 e5 Nf3 Nc6 c3 Nf6 d3 d5 Nbd2\n\
Ponziani Opening: Vukovic Gambit|e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 d5 Bc5\n\
Ponziani Opening: Caro Gambit|e4 e5 Nf3 Nc6 c3 d5 Qa4 Bd7\n\
Ponziani Opening: Leonhardt Variation|e4 e5 Nf3 Nc6 c3 d5 Qa4 Nf6\n\
Ponziani Opening: Steinitz Variation|e4 e5 Nf3 Nc6 c3 d5 Qa4 f6\n\
Ponziani Opening: Ponziani Countergambit, Schmidt Attack|e4 e5 Nf3 Nc6 c3 f5 d4 d6 d5\n\
Scotch Game: Napoleon Gambit|e4 e5 Nf3 Nc6 d4 Nxd4 Nxd4 exd4 Bc4\n\
Scotch Game: Lolli Variation|e4 e5 Nf3 Nc6 d4 Nxd4 Nxd4 exd4 Qxd4\n\
Scotch Game: Hanneken Variation|e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bb4+ c3 dxc3 O-O cxb2 Bxb2 Nf6 Ng5 O-O e5 Nxe5\n\
Scotch Game: Cochrane-Shumov Defense|e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 Ng5 Nh6 Nxf7 Nxf7 Bxf7+ Kxf7 Qh5+ g6 Qxc5 d5\n\
Italian Game: Two Knights Defense, Max Lange Attack, Loman Defense|e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 O-O Nf6 e5 d5 exf6 dxc4 Re1+ Be6 Ng5 g6\n\
Scotch Game: Scotch Gambit, Cochrane-Anderssen Variation|e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 O-O d6 c3 Bg4\n\
Italian Game: Scotch Gambit, de Riviere Defense|e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 O-O Be7\n\
Italian Game: Scotch Gambit, Canal Variation|e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 O-O Nxe4 Re1 d5 Nc3\n\
Italian Game: Scotch Gambit, Janowski Defense|e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 O-O d6\n\
Scotch Game: Scotch Gambit, Advance Variation|e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5\n\
Scotch Game: Malaniuk Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bb4+\n\
Scotch Game: Blumenfeld Attack|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 Nb5\n\
Scotch Game: Paulsen, Gunsberg Defense|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bb5 Nd8\n\
Scotch Game: Meitner Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Nc2\n\
Scotch Game: Classical Variation, Blackburne Attack|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Qd2\n\
Scotch Game: Classical Variation, Millennium Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Qg6\n\
Scotch Game: Romanishin Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb4+\n\
Scotch Game: Classical Variation, Intermezzo Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 Qf6\n\
Scotch Game: Tartakower Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Nd2\n\
Scotch Game: Mieses Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5\n\
Scotch Game: Ghulam-Kassim Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Bd3\n\
Scotch Game: Braune Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Be3\n\
Scotch Game: Rosenthal Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nb5 Bb4+ Bd2 Qxe4+ Be2 Kd8 O-O Bxd2 Nxd2 Qg6\n\
Scotch Game: Horwitz Attack, Blackburne Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nb5 Bb4+ Bd2 Qxe4+ Be2 Kd8 O-O Bxd2 Qxd2\n\
Scotch Game: Fraser Variation|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nf3\n\
Scotch Game: Scotch Gambit, Göring Gambit Declined|e4 e5 Nf3 Nc6 d4 exd4 c3 d5\n\
Scotch Game: Göring Gambit, Bardeleben Variation|e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Bc4 Nf6 Nxc3 Bb4\n\
Scotch Game: Göring Gambit, Main Line|e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4\n\
Bishop's Opening: Boden-Kieseritzky Gambit, Lichtenhein Defense|e4 e5 Nf3 Nf6 Bc4 Nxe4 Nc3 d5\n\
Four Knights Game: Spanish Variation, Gunsberg Counterattack|e4 e5 Nf3 Nf6 Nc3 Nc6 Bb5 Bb4 O-O O-O Nd5 Nxd5 exd5 e4\n\
Four Knights Game: Spanish Variation, Symmetrical Variation, Tarrasch Variation|e4 e5 Nf3 Nf6 Nc3 Nc6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Be6\n\
Four Knights Game: Spanish Variation, Rubinstein Variation|e4 e5 Nf3 Nf6 Nc3 Nc6 Bb5 Nd4 Nxe5 Qe7 f4\n\
Four Knights Game: Spanish Variation, Rubinstein Variation, Henneberger Variation|e4 e5 Nf3 Nf6 Nc3 Nc6 Bb5 Nd4 O-O\n\
Petrov's Defense: Millennium Attack|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Bd3\n\
Petrov's Defense: Nimzowitsch Attack|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3\n\
Petrov's Defense: Cozio Attack|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Qe2\n\
Petrov's Defense: Kaufmann Attack|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 c4\n\
Petrov's Defense: French Attack|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d3\n\
Petrov's Defense: Classical Attack, Closed Variation|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 Nf6\n\
Petrov's Defense: Classical Attack, Marshall Variation, Chinese Gambit|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4 c6 Re1 Bg4\n\
Petrov's Defense: Classical Attack, Berger Variation|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O Nc6 Re1 Bg4 c3 f5 Nbd2\n\
Petrov's Defense: Classical Attack, Maróczy Variation|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O Nc6 Re1 Bg4 c3 f5 c4 Bh4\n\
Petrov's Defense: Classical Attack, Mason Variation|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O O-O\n\
Petrov's Defense: Classical Attack, Krause Variation|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7 Re1 Bg4 c3 f5 c4\n\
Petrov's Defense: Classical Attack, Chigorin Variation, Main Line|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7 c4 Nb4 Be2\n\
Petrov's Defense: Classical Attack, Chigorin Variation, Browne Attack|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7 c4 Nb4 cxd5\n\
Petrov's Defense: Modern Attack, Murey Variation|e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 Nc6\n\
Petrov's Defense: Modern Attack, Trifunovic Variation|e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Bd6 O-O O-O c4 Bxe5\n\
Petrov's Defense: Modern Attack, Tal Gambit|e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4 Bb5\n\
Petrov's Defense: Modern Attack, Bardeleben Variation|e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4 Qe2 Nc5 Nxd4 Nc6\n\
Petrov's Defense: Modern Attack, Center Attack|e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4 Qxd4\n\
Elephant Gambit: Wasp Variation|e4 e5 Nf3 d5 Nxe5 dxe4 Bc4 Qg5\n\
Philidor Defense: Albin-Blackburne Gambit|e4 e5 Nf3 d6 d4 Bg4 dxe5 Nd7\n\
Philidor Defense: Hanham Variation, Sharp Variation|e4 e5 Nf3 d6 d4 Nd7 Bc4 Nb6\n\
Philidor Defense: Hanham Variation, Schlechter Variation|e4 e5 Nf3 d6 d4 Nd7 Bc4 c6 Nc3\n\
Philidor Defense: Hanham, Kmoch Variation|e4 e5 Nf3 d6 d4 Nd7 Bc4 c6 Ng5\n\
Philidor Defense: Hanham Variation, Steiner Variation|e4 e5 Nf3 d6 d4 Nd7 Bc4 c6 O-O Be7 dxe5\n\
Philidor Defense: Hanham Variation, Delmar Variation|e4 e5 Nf3 d6 d4 Nd7 Bc4 c6 c3\n\
Philidor Defense: Lion Variation, Shirov Gambit|e4 e5 Nf3 d6 d4 Nd7 Nc3 Ngf6 g4\n\
Philidor Defense: Lion Variation, Forcing Line|e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 Ng5 O-O Bxf7+ Rxf7 Ne6\n\
Philidor Defense: Lion Variation, Lion's Claw, with Bc4 and h6|e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O h6\n\
Philidor Defense: Lion Variation, Lion's Claw, with Be2 and c6|e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Be2 Be7 O-O c6\n\
Philidor Defense: Nimzowitsch Variation, Sokolsky Variation|e4 e5 Nf3 d6 d4 Nf6 dxe5 Nxe4 Nbd2\n\
Philidor Defense: Nimzowitsch Variation, Rellstab Variation|e4 e5 Nf3 d6 d4 Nf6 dxe5 Nxe4 Qd5\n\
Philidor Defense: Berger Variation|e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O O-O c5 Nf3 Nc6 Bg5 Be6 Re1\n\
Philidor Defense: Larsen Variation|e4 e5 Nf3 d6 d4 exd4 Nxd4 g6\n\
Philidor Defense: Boden Variation|e4 e5 Nf3 d6 d4 exd4 Qxd4 Bd7\n\
Philidor Defense: Lopez Countergambit, Jaenisch Variation|e4 e5 Nf3 d6 d4 f5 Bc4 exd4 Ng5 Nh6 Nxh7\n\
Philidor Defense: Philidor Countergambit, Berger Variation|e4 e5 Nf3 d6 d4 f5 dxe5 fxe4 Ng5 d5 e6 Bc5 Nc3\n\
Latvian Gambit: Behting Variation|e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 Qg5 Nf7 Qxg2 Rf1 d5 Nxh8 Nf6\n\
Latvian Gambit: Mayet Attack, Poisoned Pawn Variation|e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 Qg5 d4 Qxg2\n\
Latvian Gambit Accepted: Foltys Variation|e4 e5 Nf3 f5 Nxe5 Qf6 Nc4 fxe4 d3\n\
Latvian Gambit Accepted: Bronstein Gambit|e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Qh5+ g6 Qe2\n\
King's Pawn Game: Weber Gambit|e4 e5 d3 d5 exd5 c6 dxc6 Nxc6\n\
Center Game: Lanc-Arnold Gambit, Schippler Gambit|e4 e5 d4 exd4 Nf3 Bc5 c3 dxc3 Bc4\n\
Center Game: Charousek Variation|e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Bb4+ c3 Be7\n\
Center Game: l'Hermet Variation|e4 e5 d4 exd4 Qxd4 Nc6 Qe3 f5\n\
Danish Gambit Accepted: Chigorin Defense|e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Qe7\n\
Danish Gambit Accepted: Schlechter Defense|e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d5\n\
King's Gambit Declined: Classical, Hanham Variation|e4 e5 f4 Bc5 Nf3 d6 Nc3 Nd7\n\
King's Gambit Declined: Classical Variation, Euwe Attack|e4 e5 f4 Bc5 Nf3 d6 c3 Bg4 fxe5 dxe5 Qa4+\n\
King's Gambit Declined: Classical, Réti Variation|e4 e5 f4 Bc5 Nf3 d6 c3 f5 fxe5 dxe5 d4 exd4 Bc4\n\
King's Gambit Declined: Falkbeer Countergambit, Rubinstein Variation|e4 e5 f4 d5 exd5 e4 Nc3 Nf6 Qe2\n\
King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit, Keres Variation|e4 e5 f4 d5 exd5 e4 d3 Nf6 Nd2\n\
King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit, Old Line|e4 e5 f4 d5 exd5 e4 d3 Nf6 Qe2\n\
King's Gambit Accepted: Bishop's Gambit, Paulsen Attack|e4 e5 f4 exf4 Bc4 Nf6 Nc3 Bb4 e5\n\
King's Gambit Accepted: Bishop's Gambit, Bogoljubow Defense|e4 e5 f4 exf4 Bc4 Nf6 Nc3 c6\n\
King's Gambit Accepted: Bishop's Gambit, Greco Variation|e4 e5 f4 exf4 Bc4 Qh4+ Kf1 Bc5\n\
King's Gambit Accepted: Bishop's Gambit, Boden Variation|e4 e5 f4 exf4 Bc4 Qh4+ Kf1 Nc6\n\
King's Gambit Accepted: Bishop's Gambit, Classical Defense|e4 e5 f4 exf4 Bc4 Qh4+ Kf1 Ne7 Nc3 g5 d4 Bg7\n\
King's Gambit Accepted: Bishop's Gambit, First Jaenisch Variation|e4 e5 f4 exf4 Bc4 Qh4+ Kf1 Nf6\n\
King's Gambit Accepted: Bishop's Gambit, Bryan Countergambit|e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5\n\
King's Gambit Accepted: Bishop's Gambit, Cozio Variation|e4 e5 f4 exf4 Bc4 Qh4+ Kf1 d6\n\
King's Gambit Accepted: Bishop's Gambit, McDonnell Attack|e4 e5 f4 exf4 Bc4 Qh4+ Kf1 g5 Nc3 Bg7 d4 Ne7 g3\n\
King's Gambit Accepted: Bishop's Gambit, Fraser Variation|e4 e5 f4 exf4 Bc4 Qh4+ Kf1 g5 Nc3 Bg7 g3 fxg3 Qf3\n\
King's Gambit Accepted: Bishop's Gambit, Bledow Countergambit|e4 e5 f4 exf4 Bc4 d5 Bxd5 Nf6\n\
King's Gambit Accepted: Bishop's Gambit, Boren-Svenonius Variation|e4 e5 f4 exf4 Bc4 d5 Bxd5 Qh4+ Kf1 Bd6\n\
King's Gambit Accepted: Bishop's Gambit, Anderssen Variation|e4 e5 f4 exf4 Bc4 d5 Bxd5 c6\n\
King's Gambit Accepted: Lopez-Gianutio Countergambit, Hein Variation|e4 e5 f4 exf4 Bc4 f5 Qe2 Qh4+ Kd1 fxe4 Nc3 Kd8\n\
King's Gambit Accepted: Tartakower Gambit, Weiss Defense|e4 e5 f4 exf4 Be2 f5 exf5 d6\n\
King's Gambit Accepted: Cunningham Defense, McCormick Defense|e4 e5 f4 exf4 Nf3 Be7 Bc4 Nf6\n\
King's Gambit Accepted: Abbazia Defense, Main Line|e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6 bxc6 Bc4 Nd5\n\
King's Gambit Accepted: Greco Gambit|e4 e5 f4 exf4 Nf3 d6 Bc4 h6 d4 g5 h4 Bg7\n\
King's Gambit Accepted: Fischer Defense, Spanish Variation|e4 e5 f4 exf4 Nf3 d6 d4 Nf6 Bd3\n\
King's Gambit Accepted: Salvio Gambit, Anderssen Counterattack|e4 e5 f4 exf4 Nf3 g5 Bc4 g4 Ne5 Qh4+ Kf1 Nh6 d4 d6\n\
King's Gambit Accepted: Silberschmidt Gambit|e4 e5 f4 exf4 Nf3 g5 Bc4 g4 Ne5 Qh4+ Kf1 Nh6 d4 f3\n\
King's Gambit Accepted: Muzio Gambit, Kling and Horwitz Counterattack|e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O Qe7\n\
King's Gambit Accepted: Muzio Gambit, Brentano Defense|e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O d5\n\
King's Gambit Accepted: Muzio Gambit, Holloway Defense|e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O gxf3 Qxf3 Nc6\n\
King's Gambit Accepted: Rosentreter Gambit, Bird Gambit|e4 e5 f4 exf4 Nf3 g5 d4 g4 Ne5 Qh4+ g3\n\
King's Gambit Accepted: Kieseritzky, Polerio Defense|e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Be7\n\
King's Gambit Accepted: Kieseritzky Gambit, Paulsen Defense|e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Bg7\n\
King's Gambit Accepted: Kieseritzky Gambit, Berlin Defense, de Riviere Variation|e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Nxg4 d5\n\
King's Gambit Accepted: Kieseritzky Gambit, Kolisch Defense|e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 d6\n\
King's Gambit Accepted: Allgaier, Schlechter Defense|e4 e5 f4 exf4 Nf3 g5 h4 g4 Ng5 Nf6\n\
King's Gambit Declined: Panteldakis Countergambit, Symmetrical Variation|e4 e5 f4 f5 exf5 exf4 Nf3 d5 d4 Bd6 Bd3\n\
French Defense: McCutcheon Variation, Duras Variation|e4 e6 Nc3 d5 d4 Nf6 Bg5 Bb4 e5 h6 Bd2 Bxc3 bxc3 Ne4 Qg4 Kf8 Bc1\n\
French Defense: Reversed Philidor Formation|e4 e6 d3 d5 Nd2 Nf6 Ngf3 Nc6 Be2\n\
King's Indian Attack: Sicilian Variation|e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O Re1\n\
French Defense: St. George Defense, St. George Gambit|e4 e6 d4 a6 c4 b5 cxb5 axb5\n\
French Defense: Winawer Variation, Fingerslip Variation, Schwarz's Line|e4 e6 d4 d5 Nc3 Bb4 Bd2 Ne7 Nb1\n\
French Defense: Winawer Variation, Fingerslip Variation, Main Line|e4 e6 d4 d5 Nc3 Bb4 Bd2 dxe4 Qg4 Nf6 Qxg7 Rg8 Qh6\n\
French Defense: Winawer Variation, Fingerslip Variation, Kunin Double Gambit|e4 e6 d4 d5 Nc3 Bb4 Bd2 dxe4 Qg4 Qxd4\n\
French Defense: Winawer Variation, Kondratiyev Variation|e4 e6 d4 d5 Nc3 Bb4 Bd3 c5 exd5 Qxd5 Bd2\n\
French Defense: McCutcheon Variation, Wolf Gambit|e4 e6 d4 d5 Nc3 Bb4 Ne2 Nf6 Bg5\n\
French Defense: Winawer Variation, Alekhine Gambit, Alatortsev Variation|e4 e6 d4 d5 Nc3 Bb4 Ne2 dxe4 a3 Be7 Nxe4 Nf6 N2g3 O-O Be2 Nc6\n\
French Defense: Winawer Variation, Alekhine Gambit, Kan Variation|e4 e6 d4 d5 Nc3 Bb4 Ne2 dxe4 a3 Bxc3+ Nxc3 Nc6\n\
French Defense: Winawer Variation, Advance Variation, Smyslov Variation|e4 e6 d4 d5 Nc3 Bb4 e5 Ne7 a3 Bxc3+ bxc3 c5 a4 Qc7\n\
French Defense: Winawer Variation, Bogoljubow Variation, Icelandic Defense|e4 e6 d4 d5 Nc3 Bb4 e5 c5 Bd2 Ne7 f4\n\
French Defense: Winawer Variation, Advance Variation, Moscow Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 Qg4\n\
French Defense: Winawer Variation, Retreat Variation, Armenian Line|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Ba5 b4 cxd4\n\
French Defense: Winawer Variation, Positional Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Nc6 Nf3 Nge7\n\
French Defense: Winawer Variation, Positional Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Nc6 Nf3 Qa5 Bd2 Nge7\n\
French Defense: Winawer Variation, Positional Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Bd3 Nbc6 Nf3\n\
French Defense: Winawer Variation, Advance Variation, with Bd3|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Bd3 Qc7\n\
French Defense: Winawer Variation, Positional Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Nf3 Qc7 h4\n\
French Defense: Winawer Variation, Eingorn Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Kf8\n\
French Defense: Winawer Variation, Warsaw Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 O-O\n\
French Defense: Winawer Variation, Poisoned Pawn Variation Declined|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Bd3\n\
French Defense: Winawer Variation, Poisoned Pawn Variation, Paoli Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4 Kd1\n\
French Defense: Winawer Variation, Poisoned Pawn Variation, Main Line|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4 Ne2\n\
French Defense: Winawer Variation, Poisoned Pawn Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 cxd4 Qxg7 Rg8 Qxh7 Nbc6\n\
French Defense: Winawer Variation, Positional Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 a4 Nbc6 Nf3 Qa5 Bd2 Bd7\n\
French Defense: Winawer Variation, Positional Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 a4 Nbc6 Nf3 Qa5 Bd2 c4\n\
French Defense: Winawer Variation, Positional Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 a4 Nbc6 Nf3 Qa5 Qd2 Bd7\n\
French Defense: Winawer Variation, Advance Variation, with h4|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 h4 Qc7\n\
French Defense: Winawer Variation, Portisch-Hook Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Qa5\n\
French Defense: Winawer Variation, Classical Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Qc7\n\
French Defense: Winawer Variation, Advance Variation|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 cxd4 axb4 dxc3 Nf3\n\
French Defense: Winawer Variation, Exchange Variation, Canal Attack|e4 e6 d4 d5 Nc3 Bb4 exd5 exd5 Bd3 Ne7 Qh5\n\
French Defense: McCutcheon Variation, Dr. Olland Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Bb4 e5 h6 Bc1\n\
French Defense: McCutcheon Variation, Lasker Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Bb4 e5 h6 Bd2 Bxc3 bxc3 Ne4 Qg4 g6\n\
French Defense: McCutcheon Variation, Tartakower Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Bb4 e5 h6 Bd2 Nfd7\n\
French Defense: McCutcheon Variation, Janowski Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Bb4 e5 h6 Be3\n\
French Defense: McCutcheon Variation, Bernstein Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Bb4 e5 h6 Bh4\n\
French Defense: McCutcheon Variation, Grigoriev Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Bb4 e5 h6 exf6 hxg5 fxg7 Rg8 h4 gxh4 Qg4\n\
French Defense: McCutcheon Variation, Bogoljubow Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Bb4 exd5 Qxd5 Bxf6 gxf6 Qd2 Qa5\n\
French Defense: Classical Variation, Richter Attack|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 Bxf6 Bxf6 e5 Be7 Qg4\n\
French Defense: Classical Variation, Tartakower Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Ne4\n\
French Defense: Classical Variation, Tarrasch Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 Bd3\n\
French Defense: Classical Variation, Alapin Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 Nb5\n\
French Defense: Classical Variation, Rubinstein Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 Qd2\n\
French Defense: Classical Variation, Pollock Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 Qg4\n\
French Defense: Classical Variation, Stahlberg Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O Nf3 c5 Qd2 Nc6 O-O-O c4\n\
French Defense: Alekhine-Chatard Attack, Albin-Chatard Gambit|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 h4 Bxg5 hxg5 Qxg5\n\
French Defense: Alekhine-Chatard Attack, Spielmann Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 h4 O-O\n\
French Defense: Alekhine-Chatard Attack, Maróczy Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 h4 a6\n\
French Defense: Alekhine-Chatard Attack, Breyer Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 h4 c5\n\
French Defense: Alekhine-Chatard Attack, Teichmann Variation|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 h4 f6\n\
French Defense: Classical Variation, Burn Variation, Main Line|e4 e6 d4 d5 Nc3 Nf6 Bg5 dxe4 Nxe4 Be7 Bxf6 Bxf6 Nf3 O-O\n\
French Defense: Classical Variation, Burn Variation, Morozevich Line|e4 e6 d4 d5 Nc3 Nf6 Bg5 dxe4 Nxe4 Be7 Bxf6 gxf6\n\
French Defense: Classical Variation, Shirov-Anand Variation|e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 Nce2\n\
French Defense: Steinitz Variation, Gledhill Attack|e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 Qg4\n\
French Defense: Steinitz Variation, Boleslavsky Variation|e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3\n\
French Defense: Steinitz Variation, Bradford Attack Variation|e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 dxc5 Bxc5 Qg4\n\
French Defense: Steinitz Variation, Brodsky-Jones Variation|e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 dxc5 Nc6 a3 Bxc5 Qg4 O-O Nf3 f6\n\
French Defense: Exchange Variation, Svenonius Variation|e4 e6 d4 d5 Nc3 Nf6 exd5 exd5 Bg5\n\
French Defense: Classical Variation|e4 e6 d4 d5 Nc3 a6 Nf3 Nf6 e5 Nfd7 Bg5\n\
French Defense: Steinitz Variation|e4 e6 d4 d5 Nc3 a6 Nf3 Nf6 e5 Nfd7 Ne2\n\
French Defense: Steinitz Variation|e4 e6 d4 d5 Nc3 a6 Nf3 Nf6 e5 Nfd7 a3\n\
French Defense: Rubinstein Variation, Fort Knox Variation|e4 e6 d4 d5 Nc3 dxe4 Nxe4 Bd7 Nf3 Bc6\n\
French Defense: Rubinstein Variation, Capablanca Line|e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Ne5\n\
French Defense: Rubinstein Variation, Maric Variation|e4 e6 d4 d5 Nc3 dxe4 Nxe4 Qd5\n\
French Defense: Tarrasch Variation, Guimard Defense, Main Line|e4 e6 d4 d5 Nd2 Nc6 Ngf3 Nf6\n\
French Defense: Tarrasch Variation, Pawn Center Variation|e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 f4\n\
French Defense: Tarrasch Variation, Chistyakov Defense, Modern Line|e4 e6 d4 d5 Nd2 c5 exd5 Qxd5 Ngf3 cxd4 Bc4 Qd6 O-O Nf6 Nb3 Nc6 Nbxd4 Nxd4 Nxd4 a6\n\
French Defense: Tarrasch Variation, Eliskases Variation|e4 e6 d4 d5 Nd2 c5 exd5 Qxd5 Ngf3 cxd4 Bc4 Qd8\n\
French Defense: Tarrasch Variation, Open System, Main Line|e4 e6 d4 d5 Nd2 c5 exd5 exd5 Ngf3 Nc6 Bb5 Bd6 dxc5 Bxc5 O-O Ne7 c3\n\
French Defense: Tarrasch Variation, Open System, Advance Line|e4 e6 d4 d5 Nd2 c5 exd5 exd5 Ngf3 c4\n\
French Defense: Rubinstein Variation, Kasparov Attack|e4 e6 d4 d5 Nd2 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6 c3\n\
French Defense: Hoffmann Gambit|e4 e6 d4 d5 Qe2 e5 f4 exf4\n\
French Defense: Advance Variation, Ruisdonk Gambit|e4 e6 d4 d5 e5 c5 Nf3 cxd4 Bd3\n\
French Defense: Advance Variation, Nimzowitsch Gambit|e4 e6 d4 d5 e5 c5 Qg4 cxd4 Nf3\n\
French Defense: Advance Variation, Kupreichik Variation|e4 e6 d4 d5 e5 c5 c3 Nc6 Be3\n\
French Defense: Advance Variation, Euwe Variation|e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7\n\
French Defense: Advance Variation, Milner-Barry Gambit, Hector Variation|e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 O-O Bd7 Re1\n\
French Defense: Advance Variation, Lputian Variation|e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6\n\
French Defense: Advance Variation, Wade Variation|e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Bd7\n\
French Defense: Exchange Variation, Bogoljubow Variation|e4 e6 d4 d5 exd5 exd5 Nc3 Nf6 Bg5 Nc6\n\
Pterodactyl Defense: Austrian, Grand Prix Pterodactyl|e4 g6 Nc3 Bg7 f4 c5 Nf3 Qa5\n\
Pterodactyl Defense: Western, Siroccopteryx|e4 g6 Nf3 Bg7 d4 c5 Bc4 cxd4 Nxd4 Qa5+\n\
Pterodactyl Defense: Sicilian, Quetzalcoatlus|e4 g6 d4 Bg7 Nc3 c5 Nf3 Qa5 Be2 d6\n\
Pterodactyl Defense: Eastern, Pteranodon|e4 g6 d4 Bg7 Nc3 c5 dxc5 Bxc3+ bxc3 Qa5\n\
Modern Defense: Anti-Modern|e4 g6 d4 Bg7 Nc3 c6 Bc4 d6 Qe2\n\
Modern Defense: Two Knights Variation, Suttles Variation|e4 g6 d4 Bg7 Nc3 c6 Nf3 d6\n\
Modern Defense: Gurgenidze Defense|e4 g6 d4 Bg7 Nc3 c6 f4 d5 e5 h5\n\
Modern Defense: Two Knights Variation, Suttles Variation, Tal Gambit|e4 g6 d4 Bg7 Nc3 d6 Nf3 c6 Bg5 Qb6 Qd2 Qxb2\n\
Pterodactyl Defense: Western, Anhanguera|e4 g6 d4 Bg7 Nf3 c5 Be3 Qa5+\n\
Pterodactyl Defense: Central, Anhanguera|e4 g6 d4 Bg7 c4 c5 Nc3 d6 Be3 Qa5\n\
Modern Defense: Semi-Averbakh Variation, Pterodactyl Variation Declined|e4 g6 d4 Bg7 c4 c5 Nf3 d6 Be2 Qa5+\n\
Modern Defense: Dunworthy Variation|e4 g6 d4 Bg7 c4 d5 exd5 c6 dxc6 Bxd4\n\
Pterodactyl Defense: Austrian, Austriadactylus Western|e4 g6 d4 Bg7 f4 c5 Nf3 Qa5+\n\
Pterodactyl Defense: Austrian, Pteranodon|e4 g6 d4 Bg7 f4 c5 c3 Qa5\n\
Pterodactyl Defense: Fianchetto, King Pterodactyl|e4 g6 d4 Bg7 g3 c5 Nf3 Qa5+\n\
Pterodactyl Defense: Fianchetto, Rhamphorhynchus|e4 g6 d4 Bg7 g3 c5 dxc5 Qa5+\n\
Bird Opening: Thomas Gambit|f4 d5 b3 Nf6 Bb2 d4 Nf3 c5 e3\n\
Bird Opening: From's Gambit, Lipke Variation|f4 e5 fxe5 d6 exd6 Bxd6 Nf3 Nh6 d4\n\
Bird Opening: From's Gambit, Lasker Variation|f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5".split("\n").map(l=>l.split("|"));
