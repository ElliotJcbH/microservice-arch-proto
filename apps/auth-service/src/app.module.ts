import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SessionModule } from './sessions/session.module';
import { SessionService } from './sessions/session.service';
import { SessionController } from './sessions/session.controller';
import { PasswordModule } from './password/password.module';

@Module({
    imports: [SessionModule, PasswordModule],
    controllers: [AppController, SessionController],
    providers: [AppService, SessionService],
})
export class AppModule {}
