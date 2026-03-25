#!/usr/bin/env bash
cd "$(dirname "$0")"

mkdir bin 2>/dev/null || true
echo "Flashing ..."
Deno --allow-read=./bin/program.bin,./NAND2TETRIS/Chips/ROM32K.json --allow-write=./NAND2TETRIS/Chips/ROM32K.json scripts/program_flash.ts bin/program.bin
echo "Done!"