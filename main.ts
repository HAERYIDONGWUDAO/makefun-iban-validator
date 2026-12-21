// Fastest Bulk IBAN Checksum Validator in Node (make.fun)
// Reads /input/<id>.in (or $MAKEFUN_INPUT_DIR) and writes /output/<id>.out
// (or $MAKEFUN_OUTPUT_DIR). With an argv file, or no input directory,
// reads stdin and writes stdout, so the brief's sample check also works.
//
// Per line: strip spaces, uppercase. Answer '<CC> VALID' / '<CC> INVALID',
// or 'XX INVALID' when the first two non-space characters are not both
// ASCII letters. Valid iff length 15..34, /^[A-Z]{2}\d{2}[A-Z0-9]+$/,
// and the rearranged number (first 4 chars moved to the end, A-Z -> 10-35)
// is 1 mod 97. One answer per input line, empty lines included.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

function solve(buf) {
  const out = [];
  let count = 0;
  let c0 = -1, c1 = -1;
  let f0 = 0, f1 = 0, f2 = 0, f3 = 0;
  let ok = true;
  let mod = 0;

  const emit = () => {
    if (c0 < 65 || c0 > 90 || c1 < 65 || c1 > 90) {
      out.push('XX INVALID\n');
    } else {
      const cc = String.fromCharCode(c0, c1);
      let valid = false;
      if (ok && count >= 15 && count <= 34 &&
          f2 >= 48 && f2 <= 57 && f3 >= 48 && f3 <= 57) {
        let m = (mod * 100 + (f0 - 55)) % 97;
        m = (m * 100 + (f1 - 55)) % 97;
        m = (m * 10 + (f2 - 48)) % 97;
        m = (m * 10 + (f3 - 48)) % 97;
        valid = m === 1;
      }
      out.push(cc + (valid ? ' VALID\n' : ' INVALID\n'));
    }
    count = 0; c0 = -1; c1 = -1; ok = true; mod = 0;
  };

  for (let i = 0; i < buf.length; i++) {
    let b = buf[i];
    if (b === 10) { emit(); continue; }
    if (b === 32) continue;
    if (b >= 97 && b <= 122) b -= 32;
    if (count === 0) { c0 = b; f0 = b; }
    else if (count === 1) { c1 = b; f1 = b; }
    else if (count === 2) { f2 = b; }
    else if (count === 3) { f3 = b; }
    else if (b >= 48 && b <= 57) {
      mod = (mod * 10 + (b - 48)) % 97;
    } else if (b >= 65 && b <= 90) {
      mod = (mod * 100 + (b - 55)) % 97;
    } else {
      ok = false;
    }
    count++;
  }
  if (buf.length > 0 && buf[buf.length - 1] !== 10) emit();
  return out.join('');
}

const argvIn = process.argv[2];
if (argvIn) {
  const result = solve(readFileSync(argvIn));
  if (process.argv[3]) writeFileSync(process.argv[3], result);
  else process.stdout.write(result);
} else {
  const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  let files = [];
  if (existsSync(inDir)) {
    files = readdirSync(inDir).filter((name) => name.endsWith('.in')).sort();
  }
  if (files.length > 0) {
    mkdirSync(outDir, { recursive: true });
    for (const name of files) {
      const result = solve(readFileSync(join(inDir, name)));
      writeFileSync(join(outDir, name.slice(0, -3) + '.out'), result);
    }
  } else {
    process.stdout.write(solve(readFileSync(0)));
  }
}
