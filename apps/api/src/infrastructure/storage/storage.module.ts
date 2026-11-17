import {
  GetObjectCommand,
  HeadObjectCommand,
  NotFound,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Global, Inject, Injectable, Module, type OnApplicationShutdown } from '@nestjs/common';
import { API_CONFIG } from '../../config/config.module';
import type { ApiEnv } from '../../config/env';

export type BucketKind = 'documents' | 'media';

/**
 * Thin wrapper around the S3 API. Cloudflare R2 in staging/production, S3Mock locally.
 * Browsers and apps upload/download directly with short-lived presigned URLs, so file
 * bytes never pass through the API.
 */
@Injectable()
export class StorageService implements OnApplicationShutdown {
  private readonly client: S3Client;
  private readonly buckets: Record<BucketKind, string>;

  constructor(@Inject(API_CONFIG) config: ApiEnv) {
    this.client = new S3Client({
      endpoint: config.S3_ENDPOINT,
      region: config.S3_REGION,
      forcePathStyle: config.S3_FORCE_PATH_STYLE,
      credentials: { accessKeyId: config.S3_ACCESS_KEY_ID, secretAccessKey: config.S3_SECRET_ACCESS_KEY },
    });
    this.buckets = { documents: config.S3_BUCKET_DOCUMENTS, media: config.S3_BUCKET_MEDIA };
  }

  presignUpload(bucket: BucketKind, key: string, contentType: string, expiresIn = 600): Promise<string> {
    return getSignedUrl(
      this.client,
      new PutObjectCommand({ Bucket: this.buckets[bucket], Key: key, ContentType: contentType }),
      { expiresIn },
    );
  }

  presignDownload(bucket: BucketKind, key: string, filename: string, expiresIn = 300): Promise<string> {
    const safe = filename.replace(/["\\\r\n]/g, '_');
    return getSignedUrl(
      this.client,
      new GetObjectCommand({
        Bucket: this.buckets[bucket],
        Key: key,
        ResponseContentDisposition: `attachment; filename="${safe}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
      }),
      { expiresIn },
    );
  }

  /** Size and type of a stored object, or null if it does not exist. */
  async head(bucket: BucketKind, key: string): Promise<{ size: number; contentType?: string } | null> {
    try {
      const res = await this.client.send(new HeadObjectCommand({ Bucket: this.buckets[bucket], Key: key }));
      return { size: res.ContentLength ?? 0, contentType: res.ContentType };
    } catch (error) {
      if (error instanceof NotFound || (error as { name?: string }).name === 'NotFound') return null;
      throw error;
    }
  }

  onApplicationShutdown(): void {
    this.client.destroy();
  }
}

@Global()
@Module({ providers: [StorageService], exports: [StorageService] })
export class StorageModule {}
