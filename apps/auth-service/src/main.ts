import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
    const app = await NestFactory.createMicroservice<MicroserviceOptions>(
        AppModule,
        {
            transport: Transport.GRPC,
            options: {
                package: 'auth',
                protoPath: join(process.cwd(), '../../libs/proto/auth.proto'),
                url: '0.0.0.0:5001',
            },
        },
    );
    await app.listen();
}
void bootstrap();
