


/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Payload, PayloadRequest, File } from 'payload';
import { mediaSeedConfig } from './config';
import fs from 'fs';
import path from 'path';

async function fetchFileFromLocal(filePath: string, customName?: string): Promise<File | null> {
  try {
    const absPath = path.resolve(process.cwd(), filePath);
    if (!fs.existsSync(absPath)) {
      console.warn(`File not found: ${absPath}`);
      return null;
    }
    const data = fs.readFileSync(absPath);
    const filename = customName || path.basename(absPath);
    const extension = path.extname(absPath).slice(1).toLowerCase();
    const mimetype = `image/${extension.replace('jpg', 'jpeg')}`;

    console.log(`— Read local file: ${filename} (${data.length} bytes, ${mimetype})`);

    return {
      name: filename,
      data,
      mimetype,
      size: data.length,
    };
  } catch (error) {
    console.error(`Error fetching local file ${filePath}:`, error);
    return null;
  }
}

async function fetchFileByURL(url: string): Promise<File | null> {
  try {
    const res = await fetch(url, {
      credentials: 'include',
      method: 'GET',
    });

    if (!res.ok) {
      console.warn(`Failed to fetch file from ${url}, status: ${res.status}`);
      return null;
    }

    const arrayBuffer = await res.arrayBuffer();
    const data = Buffer.from(arrayBuffer);
    const filename = url.split('/').pop() || `file-${Date.now()}`;
    const extension = filename.split('.').pop()?.toLowerCase() || 'webp';
    const mimetype = `image/${extension.replace('jpg', 'jpeg')}`;

    console.log(`— Fetched remote file: ${filename} (${data.length} bytes, ${mimetype})`);

    return {
      name: filename,
      data,
      mimetype,
      size: data.length,
    };
  } catch (error) {
    console.error(`Error fetching remote file ${url}:`, error);
    return null;
  }
}

function formatAltText(filename: string): string {
  const nameWithoutExtension = path.parse(filename).name;
  return nameWithoutExtension
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function isRetryableError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  const code = typeof error === 'object' && error !== null && 'code' in error ? String((error as { code?: string }).code) : '';
  const haystack = `${message} ${code}`.toLowerCase();

  return [
    'ehostunreach',
    'econnreset',
    'econnrefused',
    'etimedout',
    'enotfound',
    'socket hang up',
    'temporarily unavailable',
    'connection terminated unexpectedly',
    'timeout',
  ].some(token => haystack.includes(token));
}

export async function createMediaWithRetry({
  payload,
  req,
  data,
  file,
  logger,
  maxAttempts = 4,
  baseDelayMs = 1000,
}: {
  payload: Payload;
  req: PayloadRequest;
  data: Record<string, any>;
  file: File;
  logger?: { warn?: (message: string) => void; error?: (message: string) => void };
  maxAttempts?: number;
  baseDelayMs?: number;
}): Promise<any> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await payload.create({
        collection: 'media',
        data,
        file,
        req,
      } as any);
    } catch (error) {
      lastError = error;
      const message = error instanceof Error ? error.message : String(error);
      const retryable = isRetryableError(error);

      if (!retryable || attempt === maxAttempts) {
        throw error;
      }

      const delayMs = baseDelayMs * attempt;
      logger?.warn?.(`Transient media create failure (attempt ${attempt}/${maxAttempts}): ${message}. Retrying in ${delayMs}ms...`);
      await delay(delayMs);
    }
  }

  throw lastError;
}

export async function fetchImagesFromDirectory(dirPath: string): Promise<File[]> {
  const absDirPath = path.resolve(process.cwd(), dirPath);
  if (!fs.existsSync(absDirPath)) {
    console.warn(`Directory not found: ${absDirPath}`);
    return [];
  }

  const files = fs.readdirSync(absDirPath);
  const imageFiles = files.filter(file => /\.(webp|jpg|jpeg|png)$/i.test(file));
  console.log(`— Found ${imageFiles.length} images in ${dirPath}`);

  const imageBuffers: File[] = [];
  for (const file of imageFiles) {
    const buffer = await fetchFileFromLocal(path.join(dirPath, file));
    if (buffer) {
      imageBuffers.push(buffer);
    }
  }

  return imageBuffers;
}

export const seedMedia = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}) => {
  payload.logger.info(`— Seeding media...`);

  const results: Record<string, any> = {};
  const mediaMap: Record<string, any> = {};

  const addDocToMap = (doc: any) => {
    if (doc.filename) {
      mediaMap[doc.filename] = doc.id;
      payload.logger.info(`  - Mapped: ${doc.filename} -> ${doc.id}`);
    }
  };

  // Seed configured media
  for (const config of mediaSeedConfig) {
    let fileBuffer: File | null = null;
    if (config.filePath) {
      fileBuffer = await fetchFileFromLocal(config.filePath, config.customName);
    } else if (config.url) {
      fileBuffer = await fetchFileByURL(config.url);
    }

    if (fileBuffer) {
      try {
        payload.logger.info(`— Creating media document for ${config.key} (${fileBuffer.name})...`);
        const doc = await createMediaWithRetry({
          payload,
          req,
          data: config.data as Record<string, any>,
          file: fileBuffer,
          logger: payload.logger,
        });
        results[`${config.key}Doc`] = doc;
        addDocToMap(doc);
        payload.logger.info(`  ✔ Successfully created media for ${config.key}`);
      } catch (error) {
        payload.logger.error(`Failed to create media for ${config.key}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }

  // SEED BULK DIRECTORIES
  const directoryConfigs = [
    { path: 'public/images/about' },
    { path: 'public/images/site' },
    { path: 'public/images/gallery' },
    { path: 'public/images/slides' },
    { path: 'public/images/bikes-provided' },
    { path: 'public/images/team' },
    { path: 'public/images/hotels' },
    { path: 'public/images/destinations' },

    { path: 'public/images/highlights/acclimatization' },
    { path: 'public/images/highlights/ajmer-ghats' },
    { path: 'public/images/highlights/alchi-monastery' },
    { path: 'public/images/highlights/amber-fort' },
    { path: 'public/images/highlights/annapurna-circuit' },
    { path: 'public/images/highlights/annapurna-dhaulagiri-views' },
    { path: 'public/images/highlights/annapurna-range-views' },
    { path: 'public/images/highlights/aravalli-range' },
    { path: 'public/images/highlights/aryan-valley' },
    { path: 'public/images/highlights/atal-tunnel' },
    { path: 'public/images/highlights/balti-culture' },
    { path: 'public/images/highlights/baralachala-pass' },
    { path: 'public/images/highlights/beni-river-confluence' },
    { path: 'public/images/highlights/besisahar-valley' },
    { path: 'public/images/highlights/bike-handover' },
    { path: 'public/images/highlights/blue-city-panoramas' },
    { path: 'public/images/highlights/bumthang-cultural-valley' },
    { path: 'public/images/highlights/burning-lake' },
    { path: 'public/images/highlights/chame-village' },
    { path: 'public/images/highlights/chamje-gorge' },
    { path: 'public/images/highlights/changla-pass' },
    { path: 'public/images/highlights/changthang-plateau' },
    { path: 'public/images/highlights/chele-la-pass' },
    { path: 'public/images/highlights/chitwan-national-park' },
    { path: 'public/images/highlights/chomolhari' },
    { path: 'public/images/highlights/chomolhari-views' },
    { path: 'public/images/highlights/city-palace' },
    { path: 'public/images/highlights/dal-lake' },
    { path: 'public/images/highlights/delhi-sightseeing' },
    { path: 'public/images/highlights/diskit-monastery' },
    { path: 'public/images/highlights/dochula-pass' },
    { path: 'public/images/highlights/drang-drung-glacier' },
    { path: 'public/images/highlights/drass' },
    { path: 'public/images/highlights/drukgyel-dzong-ruins' },
    { path: 'public/images/highlights/farewell-dinner' },
    { path: 'public/images/highlights/fatehpur-sikri' },
    { path: 'public/images/highlights/fotula-pass' },
    { path: 'public/images/highlights/gangtey-monastery' },
    { path: 'public/images/highlights/gata-loops' },
    { path: 'public/images/highlights/golden-city' },
    { path: 'public/images/highlights/gonbo-rangjon' },
    { path: 'public/images/highlights/hadimba-temple' },
    { path: 'public/images/highlights/hall-of-fame' },
    { path: 'public/images/highlights/hanle-observatory' },
    { path: 'public/images/highlights/havelis' },
    { path: 'public/images/highlights/hawa-mahal' },
    { path: 'public/images/highlights/hemis-monastery' },
    { path: 'public/images/highlights/hunder-sand-dunes' },
    { path: 'public/images/highlights/indo-pak-border-thang' },
    { path: 'public/images/highlights/indus-valley' },
    { path: 'public/images/highlights/jakar-dzong' },
    { path: 'public/images/highlights/jambay-lhakhang' },
    { path: 'public/images/highlights/jantar-mantar' },
    { path: 'public/images/highlights/jispa' },
    { path: 'public/images/highlights/junagarh-fort' },
    { path: 'public/images/highlights/kali-gandaki-gorge' },
    { path: 'public/images/highlights/kalopani-village' },
    { path: 'public/images/highlights/kargil-war-memorial' },
    { path: 'public/images/highlights/karni-mata-temple' },
    { path: 'public/images/highlights/karsha-monastery' },
    { path: 'public/images/highlights/keylong' },
    { path: 'public/images/highlights/khardongla-pass' },
    { path: 'public/images/highlights/kulekhani-reservoir' },
    { path: 'public/images/highlights/kumbhalgarh-fort' },
    { path: 'public/images/highlights/kumbhalgarh-wildlife-sanctuary' },
    { path: 'public/images/highlights/kyichu-lhakhang' },
    { path: 'public/images/highlights/lake-pichola' },
    { path: 'public/images/highlights/lamayuru-monastery' },
    { path: 'public/images/highlights/lawala-pass' },
    { path: 'public/images/highlights/leh-market' },
    { path: 'public/images/highlights/leh-palace' },
    { path: 'public/images/highlights/magnetic-hill' },
    { path: 'public/images/highlights/mall-road' },
    { path: 'public/images/highlights/mandawa-town-walk' },
    { path: 'public/images/highlights/mehrangarh-fort' },
    { path: 'public/images/highlights/memorial-chortens' },
    { path: 'public/images/highlights/motithang-takin-preserve' },
    { path: 'public/images/highlights/mughal-gardens' },
    { path: 'public/images/highlights/muktinath-temple' },
    { path: 'public/images/highlights/mustang-valley' },
    { path: 'public/images/highlights/namkila-pass' },
    { path: 'public/images/highlights/national-museum-of-bhutan' },
    { path: 'public/images/highlights/nerak' },
    { path: 'public/images/highlights/nomadic-village-korzok' },
    { path: 'public/images/highlights/nuwakot-fort' },
    { path: 'public/images/highlights/offroading' },
    { path: 'public/images/highlights/padum' },
    { path: 'public/images/highlights/pangong-lake' },
    { path: 'public/images/highlights/paro-international-airport' },
    { path: 'public/images/highlights/pathar-sahib' },
    { path: 'public/images/highlights/pelela-pass' },
    { path: 'public/images/highlights/pensila-pass' },
    { path: 'public/images/highlights/phobjikha-valley' },
    { path: 'public/images/highlights/phuktal-monastery' },
    { path: 'public/images/highlights/pink-city' },
    { path: 'public/images/highlights/puga-valley' },
    { path: 'public/images/highlights/punakha-dzong' },
    { path: 'public/images/highlights/punakha-valley' },
    { path: 'public/images/highlights/pushkar-lake' },
    { path: 'public/images/highlights/rancho-school' },
    { path: 'public/images/highlights/remote-village-hanle' },
    { path: 'public/images/highlights/royal-heritage-museum' },
    { path: 'public/images/highlights/sajjangarh-monsoon-palace' },
    { path: 'public/images/highlights/sangam' },
    { path: 'public/images/highlights/shanti-stupa' },
    { path: 'public/images/highlights/shey-palace' },
    { path: 'public/images/highlights/shinkula-pass' },
    { path: 'public/images/highlights/shyok-river' },
    { path: 'public/images/highlights/sonmarg' },
    { path: 'public/images/highlights/stongdey-monastery' },
    { path: 'public/images/highlights/suru-valley' },
    { path: 'public/images/highlights/taglangla-pass' },
    { path: 'public/images/highlights/taj-mahal' },
    { path: 'public/images/highlights/tang-valley' },
    { path: 'public/images/highlights/temisgham-village' },
    { path: 'public/images/highlights/thamel-market' },
    { path: 'public/images/highlights/thar-desert' },
    { path: 'public/images/highlights/thiksey-monastery' },
    { path: 'public/images/highlights/thimphu-sightseeing' },
    { path: 'public/images/highlights/tiger-nest-monastery' },
    { path: 'public/images/highlights/trishuli' },
    { path: 'public/images/highlights/trongsa' },
    { path: 'public/images/highlights/tsokar-lake' },
    { path: 'public/images/highlights/tsomoriri-lake' },
    { path: 'public/images/highlights/turtuk-village' },
    { path: 'public/images/highlights/umlingla-pass' },
    { path: 'public/images/highlights/ura-village' },
    { path: 'public/images/highlights/yotong-la-pass' },
    { path: 'public/images/highlights/yotongla-pelela-passes' },
    { path: 'public/images/highlights/zangla' },
    { path: 'public/images/highlights/zanskar-river' },
    { path: 'public/images/highlights/zojila-pass' },

    { path: 'public/images/bike-tours/ladakh/ladakh-adventure' },
    { path: 'public/images/bike-tours/ladakh/ladakh-zanskar-adventure' },
    { path: 'public/images/bike-tours/ladakh/leh-ladakh-adventure' },
    { path: 'public/images/bike-tours/ladakh/manali-ladakh-srinagar' },
    { path: 'public/images/bike-tours/ladakh/srinagar-ladakh-manali' },
    { path: 'public/images/bike-tours/nepal' },
    { path: 'public/images/bike-tours/rajasthan' },
    { path: 'public/images/bike-tours/bhutan' },

    { path: 'public/images/holiday-packages/all-ladakh-tour' },
    { path: 'public/images/holiday-packages/amazing-ladakh-tour' },
    { path: 'public/images/holiday-packages/ladakh-tour-with-hanle' },
    { path: 'public/images/holiday-packages/ladakh-zanskar-valley' },

  ];

  const galleryImageDocsArray: any[] = [];
  const homeSliderImageDocs: any[] = [];

  for (const dirConfig of directoryConfigs) {
    const buffers = await fetchImagesFromDirectory(dirConfig.path);
    payload.logger.info(`— Processing ${buffers.length} images from ${dirConfig.path}`);

    for (const fileBuffer of buffers) {
      try {
        payload.logger.info(`  - Creating media for ${fileBuffer.name}...`);
        const doc = await createMediaWithRetry({
          payload,
          req,
          data: {
            alt: formatAltText(fileBuffer.name),
            creditText: 'Ladakh Moto',
          },
          file: fileBuffer,
          logger: payload.logger,
        });

        addDocToMap(doc);

        if (dirConfig.path === 'public/images/gallery') galleryImageDocsArray.push(doc);
        if (dirConfig.path === 'public/images/slides') homeSliderImageDocs.push(doc);
      } catch (error) {
        payload.logger.error(`Failed to create media for file ${fileBuffer.name} in ${dirConfig.path}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }



  const galleryBlock = {
    blockType: 'gallery' as const,
    images: galleryImageDocsArray.map(image => ({ image: image })),
  };

  const fallbackImageId = results.imageHomeDoc?.id || results.image1Doc?.id;
  const mediaMapProxy = new Proxy(mediaMap, {
    get(target, prop) {
      if (typeof prop === 'string') {
        const val = target[prop];
        if (val === undefined) {
          return fallbackImageId;
        }
        return val;
      }
      return Reflect.get(target, prop);
    }
  });

  return {
    ...results,
    mediaMap: mediaMapProxy,
    galleryImageDocs: galleryBlock,
    image1Doc: results.image1Doc,
    image2Doc: results.image2Doc,
    image3Doc: results.image3Doc,
    imageHomeDoc: results.imageHomeDoc,
    gearsDoc: results.gearsDoc,
  };
}
