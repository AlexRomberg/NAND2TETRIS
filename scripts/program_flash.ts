const args = Deno.args;
if (args.length !== 1) {
    console.error("Usage: program_flash.ts <data_file>");
    Deno.exit(1);
}

const CHIP_COUNT = 64;
const CHIP_SIZE = 256;
const ROMPath = "NAND2TETRIS/Chips/ROM32K.json";
const fileContent = await Deno.readFile(args[0]);
const chipData = JSON.parse(await Deno.readTextFile(ROMPath));

function getROMChip(id: number) {
    const chipLabel = `${id}`;
    return chipData.SubChips.find((chip: any) => chip.Label === chipLabel);
}

function writeAddress(address: number, value: number) {
    const chipIndex = Math.floor(address / CHIP_SIZE);
    const chip = getROMChip(chipIndex);
    if (!chip) {
        console.error(`Chip with ID ${chipIndex} not found`);
        return;
    }
    const cellAddress = address % CHIP_SIZE;
    chip.InternalData[cellAddress] = value;
}

for (let addr = 0; addr < 256 * CHIP_COUNT; addr++) {
    const instruction = ((fileContent[addr * 2] || 0) << 8) | (fileContent[addr * 2 + 1] || 0);
    writeAddress(addr, instruction);
}

await Deno.writeTextFile(ROMPath, JSON.stringify(chipData, null, 2));
