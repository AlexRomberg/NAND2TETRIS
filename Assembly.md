# Assembly
## Arithmetic and logic operations
ADD     R2, R1, R3  // R2 <- R1 + R3
ADD     R2, R1, foo // R2 <- R1 + foo (user label)
AND     R2, R1, R3  // R2 <- R1 & R3

## Storage
LOAD    R1, 67      // R1 <- Memory[67] (Direkte Adressierung)
LOAD*   R2, R1      // R2 <- Memory[R1] (Indirekte Adressierung)
STR     R2, x       // x <- R2          (Indirekte Adressierung)

## Branching
beginWhile:         // Label
JNG     R1, endWhile// Jump wenn R1 < 0
JMP     beginWhile  // Unconditional jump
