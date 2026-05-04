
```javascript
#!/usr/bin/env node

const readline = require("readline");

// Cipher functions
function caesarEncrypt(text, shift) {
  return text
    .split("")
    .map((char) => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const isUpperCase = code >= 65 && code <= 90;
        const base = isUpperCase ? 65 : 97;
        const charIndex = code - base;
        const newIndex = (charIndex + shift) % 26;
        return String.fromCharCode(base + newIndex);
      }
      return char;
    })
    .join("");
}

function caesarDecrypt(text, shift) {
  return caesarEncrypt(text, (26 - (shift % 26)) % 26);
}

function bruteForceDecrypt(text) {
  const results = [];
  for (let shift = 0; shift < 26; shift++) {
    results.push({
      shift,
      text: caesarDecrypt(text, shift),
    });
  }
  return results;
}

// Interactive mode
async function interactiveMode() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const question = (prompt) =>
    new Promise((resolve) => {
      rl.question(prompt, resolve);
    });

  console.log("\n=== Cifrado César - Encriptador/Desencriptador ===\n");

  try {
    while (true) {
      console.log("\nOpciones:");
      console.log("1. Encriptar texto");
      console.log("2. Desencriptar con shift conocido");
      console.log("3. Fuerza bruta (probar todos los shifts)");
      console.log("4. Salir");

      const choice = await question("\nSelecciona una opción (1-4): ");

      if (choice === "4") {
        console.log("\n¡Hasta luego!");
        rl.close();
        break;
      }

      if (choice === "1") {
        const text = await question("Ingresa el texto a encriptar: ");
        const shiftStr = await question("Ingresa el shift (0-25): ");
        const shift = parseInt(shiftStr);

        if (isNaN(shift) || shift < 0 || shift > 25) {
          console.log("Error: El shift debe ser un número entre 0 y 25");
          continue;
        }

        const encrypted = caesarEncrypt(text, shift);
        console.log(`\nTexto encriptado: ${encrypted}`);
      } else if (choice === "2") {
        const text = await question("Ingresa el texto a desencriptar: ");
        const shiftStr = await question("Ingresa el shift usado (0-25): ");
        const shift = parseInt(shiftStr);

        if (isNaN(shift) || shift < 0 || shift > 25) {
          console.log("Error: El shift debe ser un número entre 0 y 25");
          continue;
        }

        const decrypted = caesarDecrypt(text, shift);
        console.log(`\nTexto desencriptado: ${decrypted}`);
      } else if (choice === "3") {
        const text = await question(
          "Ingresa el texto encriptado para probar: "
        );
        const results = bruteForceDecrypt(text);

        console.log("\n=== Resultados de Fuerza Bruta ===\n");
        results.forEach((result) => {
          console.log(`Shift ${result.shift.toString().padEnd(2)}: ${result.text}`);
        });
      } else {
        console.log("Opción no válida. Por favor, selecciona 1, 2, 3 o 4.");
      }
    }
  } catch (error) {
    rl.close();
    throw error;
  }
}

// Demo mode for non-interactive execution
function demoMode() {
  console.log("=== Demostración del Cifrado César ===\n");

  const testTexts = [
    "Hola Mundo",
    "JavaScript es increíble",
    "Cifrado César clásico",
  ];
  const shifts = [3, 5, 13];

  testTexts.forEach((text, index) => {
    const shift = shifts[index];
    console.log(`\n--- Ejemplo ${index + 1} ---`);
    console.log(`Texto original: "${text}"`);
    console.log(`Shift: ${shift}`);

    const encrypted = caesarEncrypt(text, shift);
    console.log(`Encriptado: "${encrypted}"`);

    const decrypted = caesarDecrypt(encrypted, shift);
    console.log(`Desencriptado: "${decrypted}"`);
  });

  console.log("\n--- Ejemplo de Fuerza Bruta ---");
  const bruteText = "Khoor Zruog";
  console.log(`\nText encriptado a descifrar: "${bruteText}"`);
  console.log("Probando todos los shifts:\n");

  const bruteResults = bruteForceDecrypt(bruteText);
  bruteResults.forEach((result) => {
    console.log(`Shift ${result.shift.toString().padEnd(2)}: ${result.text}`);
  });

  console.log("\n(Shift 3 produce el texto original 'Hola Mundo')");
}

// Determine if running interactively
const isInteractive = process.stdin.isTTY && process.stdout.isTTY;

if (isInteractive && process.argv.length === 2) {
  // Run interactive mode if no arguments provided and terminal is interactive
  interactiveMode().catch(console.error);
} else {
  //