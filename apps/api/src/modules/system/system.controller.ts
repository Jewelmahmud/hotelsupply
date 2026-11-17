import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DEFAULT_LOCALE, UI_LOCALES } from '@hotel-os/shared';
import { Controller, Get } from '@nestjs/common';
import { Public } from '../../infrastructure/http/request-context';

// Same relative path from src/modules/system and dist/modules/system.
const { version } = JSON.parse(
  readFileSync(join(__dirname, '../../../package.json'), 'utf8'),
) as { version: string };

@Public()
@Controller('system')
export class SystemController {
  @Get('info')
  info() {
    return {
      name: 'Hotel OS API',
      version,
      locales: UI_LOCALES,
      defaultLocale: DEFAULT_LOCALE,
    };
  }
}
