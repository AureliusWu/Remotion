import { createHash } from "node:crypto";
import { closeSync, openSync, readSync } from "node:fs";

// Media files may exceed the maximum size of a single Node.js Buffer.
export function fileSha256(file) {
  const hash = createHash("sha256");
  const buffer = Buffer.allocUnsafe(256 * 1024);
  const fd = openSync(file, "r");
  try {
    let length;
    while ((length = readSync(fd, buffer, 0, buffer.length, null)) > 0) {
      hash.update(buffer.subarray(0, length));
    }
    return hash.digest("hex");
  } finally {
    closeSync(fd);
  }
}
