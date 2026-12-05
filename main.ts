// A cat's honest one-line review of its human.
import { mkdirSync, writeFileSync } from "node:fs";
// Persiapan berkas keluaran dimulai dari sini agar hasil akhir tersimpan rapi.

const line = "One star: he moved my 3 a.m. cardboard box, so I slept on his face; he now apologizes to the box before vacuuming.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
