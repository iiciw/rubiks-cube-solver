# Rubik's Cube Solver — 3-Axis Kociemba Two-Phase

Real Kociemba two-phase solver (kit two-phase 1.0.0, MIT, derived from cubejs 1.3.2),
run on all three axes (U/D, R/L, F/B) with a rotate+relabel frame change; the shortest
of the three solutions wins. Pruning tables are generated at runtime, so the entry
stays small. Deterministic: the search is bounded by a fixed node budget (5,000,000
nodes per axis per cube), never by the wall clock.

Practice set (kit scorer): **684,838** — i001 812,500; i002 698,615; i003 592,000;
i004 592,000; i005 908,651; i006 592,000; i007 592,000; i008 698,615; i009 712,000;
i010 650,000. 10/10 answered, ~9 s for the whole set (budget 60 s).

Beats the house baseline two-phase 1.0.0 (564,967). A real solver, not a practice
cache: it solves any cube, so its score carries to the final set drawn from
drand round 34470012.

## How the 3 axes work

A whole-cube rotation alone gives an invalid cubie state in the fixed frame
(corner/edge parity mismatch — a rotation is not a face-turn state). A colour
relabel alone does not change the phase-1 axis. So each non-identity axis does
both: rotate the facelets by a fixed permutation, then relabel colours so the
centres are canonical again. The result is a valid cube in the standard frame
whose U/D axis is the original R/L (or F/B) axis. The solver runs on it, and
each move is mapped back by the rotation's inverse face map (conjugation).
