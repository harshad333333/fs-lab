/**
 * ============================================================================
 * PBL Part 2 - Lab Experiment 02: Node.js File Management
 * ============================================================================
 * Question:
 *   "Create a Node.js application that accepts a filename and content from the
 *    user and performs the following operations using the File System module:
 *    - create/write the file
 *    - read its contents
 *    - append additional content
 *    - display the final contents."
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Terminal colors
const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  magenta: '\x1b[35m',
  red: '\x1b[31m',
  dim: '\x1b[2m'
};

function banner() {
  console.log(`\n${colors.bold}${colors.cyan}╔══════════════════════════════════════════════════════════════════╗`);
  console.log(`║     PBL Part 2 - Experiment 2: Node.js File Management CLI       ║`);
  console.log(`╚══════════════════════════════════════════════════════════════════╝${colors.reset}\n`);
}

function prompt(rl, questionText) {
  return new Promise((resolve) => {
    rl.question(`${colors.bold}${colors.yellow}➤ ${questionText}${colors.reset} `, (answer) => {
      resolve(answer.trim());
    });
  });
}

/**
 * Executes the 4 required file operations in sequence:
 * 1. Create/write the file
 * 2. Read its contents
 * 3. Append additional content
 * 4. Display the final contents
 */
async function performFileOperations(filename, initialContent, contentToAppend) {
  const filePath = path.join(__dirname, filename);

  console.log(`\n${colors.bold}${colors.magenta}──────────────────────────────────────────────────────────────────${colors.reset}`);
  console.log(`${colors.bold}Executing File System Operations on: ${colors.cyan}${filename}${colors.reset}`);
  console.log(`${colors.bold}${colors.magenta}──────────────────────────────────────────────────────────────────${colors.reset}\n`);

  try {
    // -------------------------------------------------------------
    // OPERATION 1: Create and write the file
    // -------------------------------------------------------------
    console.log(`${colors.bold}Step 1: Writing initial content to file...${colors.reset}`);
    fs.writeFileSync(filePath, initialContent + '\n', 'utf8');
    console.log(`  ${colors.green}✔ SUCCESS:${colors.reset} File "${filename}" created and written successfully.\n`);

    // -------------------------------------------------------------
    // OPERATION 2: Read initial contents
    // -------------------------------------------------------------
    console.log(`${colors.bold}Step 2: Reading contents after initial write...${colors.reset}`);
    const firstRead = fs.readFileSync(filePath, 'utf8');
    console.log(`  ${colors.cyan}[FILE CONTENT - STEP 2]:${colors.reset}`);
    console.log(`  ${colors.dim}${firstRead.trim()}${colors.reset}\n`);

    // -------------------------------------------------------------
    // OPERATION 3: Append additional content
    // -------------------------------------------------------------
    console.log(`${colors.bold}Step 3: Appending additional content to file...${colors.reset}`);
    fs.appendFileSync(filePath, contentToAppend + '\n', 'utf8');
    console.log(`  ${colors.green}✔ SUCCESS:${colors.reset} Additional content appended successfully.\n`);

    // -------------------------------------------------------------
    // OPERATION 4: Read and display final contents
    // -------------------------------------------------------------
    console.log(`${colors.bold}Step 4: Reading and displaying FINAL contents...${colors.reset}`);
    const finalRead = fs.readFileSync(filePath, 'utf8');
    console.log(`  ${colors.green}=================== [FINAL FILE CONTENTS] ===================${colors.reset}`);
    console.log(finalRead.trim());
    console.log(`  ${colors.green}=============================================================${colors.reset}\n`);

    // Metadata info
    const stats = fs.statSync(filePath);
    console.log(`${colors.yellow}File Metadata:${colors.reset}`);
    console.log(`  • Size in bytes: ${stats.size}`);
    console.log(`  • Location: ${filePath}`);
    console.log(`  • Last Modified: ${stats.mtime.toLocaleString()}\n`);

    console.log(`${colors.bold}${colors.green}✔ All 4 operations executed without error!${colors.reset}\n`);
  } catch (err) {
    console.error(`${colors.red}❌ Error performing file operations:${colors.reset}`, err.message);
  }
}

/**
 * Main application entrypoint
 */
async function main() {
  banner();

  // Check if run in automated / non-interactive demo mode or with CLI args
  const args = process.argv.slice(2);

  if (args.length >= 3) {
    // Arguments provided directly: node file-management.js <filename> <content> <appendContent>
    const [filename, initialContent, contentToAppend] = args;
    await performFileOperations(filename, initialContent, contentToAppend);
    return;
  }

  if (args.includes('--demo') || !process.stdin.isTTY) {
    // Non-interactive automated mode
    console.log(`${colors.dim}Running in automated demo mode with sample student data...${colors.reset}`);
    const demoFile = 'demo_student_record.txt';
    const initialText = 'Student Name: Aarav Sharma | Roll: 2026-CSE-101 | Department: Computer Science';
    const appendText = 'Course: Full Stack Development (PBL Part 2) | Grade: A+ | Status: Verified';
    await performFileOperations(demoFile, initialText, appendText);
    return;
  }

  // Interactive user prompt mode using readline
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  try {
    console.log(`Please enter the required inputs below:\n`);
    let filename = await prompt(rl, 'Enter filename (e.g. my_file.txt):');
    if (!filename) filename = 'user_output.txt';

    let initialContent = await prompt(rl, 'Enter initial file content:');
    if (!initialContent) initialContent = 'Hello World! Initial file content created via Node.js fs module.';

    let appendContent = await prompt(rl, 'Enter additional content to append:');
    if (!appendContent) appendContent = 'Appended Line: Node.js file management completed successfully.';

    rl.close();

    await performFileOperations(filename, initialContent, appendContent);
  } catch (err) {
    rl.close();
    console.error(`${colors.red}Input error:${colors.reset}`, err.message);
  }
}

main();
