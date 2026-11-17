import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Post, Query } from '@nestjs/common';
import type { z } from 'zod';
import { Ctx, type RequestContext } from '../../infrastructure/http/request-context';
import { ZodPipe } from '../../infrastructure/http/zod-pipe';
import { type CreateUploadInput, createUploadSchema, FilesService, listFilesSchema } from './files.service';

/** Permissions are checked per file/property in the service. */
@Controller('files')
export class FilesController {
  constructor(private readonly files: FilesService) {}

  @Get()
  list(@Ctx() ctx: RequestContext, @Query(new ZodPipe(listFilesSchema)) query: z.infer<typeof listFilesSchema>) {
    return this.files.list(ctx, query.propertyId);
  }

  @Post('uploads')
  createUpload(@Ctx() ctx: RequestContext, @Body(new ZodPipe(createUploadSchema)) body: CreateUploadInput) {
    return this.files.createUpload(ctx, body);
  }

  @Post(':id/complete')
  @HttpCode(200)
  complete(@Ctx() ctx: RequestContext, @Param('id', ParseUUIDPipe) id: string) {
    return this.files.complete(ctx, id);
  }

  @Get(':id/download-url')
  downloadUrl(@Ctx() ctx: RequestContext, @Param('id', ParseUUIDPipe) id: string) {
    return this.files.downloadUrl(ctx, id);
  }
}
