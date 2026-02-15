export async function parseFile(buffer: Buffer, extension: string): Promise<string> {
  const ext = extension.toLowerCase();

  if (ext === '.pdf') {
    const pdfParse = (await import('pdf-parse')).default;
    const result = await pdfParse(buffer);
    return result.text.trim();
  }

  if (ext === '.docx') {
    const mammoth = (await import('mammoth')).default;
    const result = await mammoth.extractRawText({ buffer });
    return result.value.trim();
  }

  throw new Error(`Unsupported file type: ${ext}. Only PDF and DOCX are supported.`);
}
