export function textToBinary(text: string): string {
  return Array.from(text)
    .map((char) => char.charCodeAt(0).toString(2).padStart(8, '0'))
    .join('');
}

export function binaryToText(binary: string): string {
  const cleanBinary = binary.replace(/\s+/g, '');
  const bytes: string[] = [];
  for (let i = 0; i < cleanBinary.length; i += 8) {
    bytes.push(cleanBinary.slice(i, i + 8));
  }
  return bytes
    .filter((byte) => byte.length === 8)
    .map((byte) => String.fromCharCode(parseInt(byte, 2)))
    .join('');
}

export function xorBinary(binA: string, binB: string): string {
  const length = Math.min(binA.length, binB.length);
  let result = '';
  for (let i = 0; i < length; i++) {
    const bitA = binA[i] === '1' ? 1 : 0;
    const bitB = binB[i] === '1' ? 1 : 0;
    result += (bitA ^ bitB).toString();
  }
  return result;
}

export function binaryToHex(binary: string): string {
  const cleanBinary = binary.replace(/\s+/g, '');
  let hex = '';
  for (let i = 0; i < cleanBinary.length; i += 4) {
    const chunk = cleanBinary.slice(i, i + 4).padEnd(4, '0');
    hex += parseInt(chunk, 2).toString(16).toUpperCase();
  }
  return hex;
}

export function generateRandomKey(length: number): string {
  let key = '';
  for (let i = 0; i < length; i++) {
    key += Math.random() < 0.5 ? '0' : '1';
  }
  return key;
}
