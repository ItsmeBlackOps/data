import { parseFile } from '@/lib/parse-resume';
import { MAX_FILE_SIZE_BYTES, ACCEPTED_MIME_TYPES } from '@/lib/constants';
import { extname } from 'path';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return Response.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!ACCEPTED_MIME_TYPES.includes(file.type)) {
      return Response.json(
        { error: 'Unsupported file type. Please upload a PDF or DOCX file.' },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return Response.json(
        { error: 'File too large. Maximum size is 5MB.' },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const extension = extname(file.name) || (file.type === 'application/pdf' ? '.pdf' : '.docx');
    const text = await parseFile(buffer, extension);

    if (!text || text.length < 10) {
      return Response.json(
        { error: 'Could not extract text from file. Please try pasting as plain text.' },
        { status: 422 }
      );
    }

    return Response.json({ text, fileName: file.name });
  } catch (error) {
    console.error('File parsing error:', error);
    return Response.json(
      { error: 'Failed to parse file. Please try pasting as plain text instead.' },
      { status: 500 }
    );
  }
}
