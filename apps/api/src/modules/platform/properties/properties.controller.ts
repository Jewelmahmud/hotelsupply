import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import type { z } from 'zod';
import { Ctx, type RequestContext } from '../../../infrastructure/http/request-context';
import { ZodPipe } from '../../../infrastructure/http/zod-pipe';
import { type PropertyInput, propertyInputSchema, PropertiesService, updatePropertySchema } from './properties.service';

/** Permission checks are per property, so they live in the service rather than @Requires. */
@Controller('properties')
export class PropertiesController {
  constructor(private readonly properties: PropertiesService) {}

  @Get()
  list(@Ctx() ctx: RequestContext) {
    return this.properties.list(ctx);
  }

  @Get(':id')
  get(@Ctx() ctx: RequestContext, @Param('id', ParseUUIDPipe) id: string) {
    return this.properties.get(ctx, id);
  }

  @Post()
  create(@Ctx() ctx: RequestContext, @Body(new ZodPipe(propertyInputSchema)) body: PropertyInput) {
    return this.properties.create(ctx, body);
  }

  @Patch(':id')
  update(
    @Ctx() ctx: RequestContext,
    @Param('id', ParseUUIDPipe) id: string,
    @Body(new ZodPipe(updatePropertySchema)) body: z.infer<typeof updatePropertySchema>,
  ) {
    return this.properties.update(ctx, id, body);
  }
}
