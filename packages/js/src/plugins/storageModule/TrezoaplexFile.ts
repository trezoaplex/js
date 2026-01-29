import { Buffer } from 'buffer';
import { getContentType, getExtension, randomStr } from '@/utils';
import { InvalidJsonVariableError } from '@/errors';

export type TrezoaplexFile = {
  readonly buffer: Buffer;
  readonly fileName: string;
  readonly displayName: string;
  readonly uniqueName: string;
  readonly contentType: string | null;
  readonly extension: string | null;
  readonly tags: TrezoaplexFileTag[];
};

export type TrezoaplexFileContent = string | Buffer | Uint8Array | ArrayBuffer;

export type TrezoaplexFileTag = { name: string; value: string };

export type TrezoaplexFileOptions = {
  displayName?: string;
  uniqueName?: string;
  contentType?: string;
  extension?: string;
  tags?: { name: string; value: string }[];
};

export const toTrezoaplexFile = (
  content: TrezoaplexFileContent,
  fileName: string,
  options: TrezoaplexFileOptions = {}
): TrezoaplexFile => ({
  buffer: parseTrezoaplexFileContent(content),
  fileName,
  displayName: options.displayName ?? fileName,
  uniqueName: options.uniqueName ?? randomStr(),
  contentType: options.contentType ?? getContentType(fileName),
  extension: options.extension ?? getExtension(fileName),
  tags: options.tags ?? [],
});

export const toTrezoaplexFileFromBrowser = async (
  file: File,
  options: TrezoaplexFileOptions = {}
): Promise<TrezoaplexFile> => {
  const buffer = await file.arrayBuffer();

  return toTrezoaplexFile(buffer, file.name, options);
};

export const toTrezoaplexFileFromJson = <T extends object = object>(
  json: T,
  fileName = 'inline.json',
  options: TrezoaplexFileOptions = {}
): TrezoaplexFile => {
  let jsonString;

  try {
    jsonString = JSON.stringify(json);
  } catch (error) {
    throw new InvalidJsonVariableError(error as Error);
  }

  return toTrezoaplexFile(jsonString, fileName, options);
};

export const parseTrezoaplexFileContent = (
  content: TrezoaplexFileContent
): Buffer => {
  if (content instanceof ArrayBuffer) {
    return Buffer.from(new Uint8Array(content));
  }

  return Buffer.from(content);
};

export const getBytesFromTrezoaplexFiles = (...files: TrezoaplexFile[]): number =>
  files.reduce((acc, file) => acc + file.buffer.byteLength, 0);

export const getBrowserFileFromTrezoaplexFile = (file: TrezoaplexFile): File =>
  new File([file.buffer as BlobPart], file.fileName);

export const isTrezoaplexFile = (
  metaplexFile: any
): metaplexFile is TrezoaplexFile => {
  return (
    metaplexFile != null &&
    typeof metaplexFile === 'object' &&
    'buffer' in metaplexFile &&
    'fileName' in metaplexFile &&
    'displayName' in metaplexFile &&
    'uniqueName' in metaplexFile &&
    'contentType' in metaplexFile &&
    'extension' in metaplexFile &&
    'tags' in metaplexFile
  );
};
