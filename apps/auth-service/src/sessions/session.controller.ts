import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { SessionServiceController } from 'src/proto-gen/auth/session';
import type {
    GrantSessionRequest,
    GrantSessionResponse,
    RenewSessionRequest,
    RenewSessionResponse,
    RevokeSessionRequest,
    RevokeSessionResponse,
    VerifySessionRequest,
    VerifySessionResponse,
} from 'src/proto-gen/auth/session';

@Controller('session')
export class SessionController implements SessionServiceController {
    constructor() {}

    @GrpcMethod('SessionService', 'GrantSession')
    async grantSession(
        data: GrantSessionRequest,
    ): Promise<GrantSessionResponse> {
        return {
            session: undefined,
        };
    }

    @GrpcMethod('SessionService', 'RevokeSession')
    async revokeSession(
        data: RevokeSessionRequest,
    ): Promise<RevokeSessionResponse> {
        return {
            revoked: false,
        };
    }

    @GrpcMethod('SessionService', 'VerifySession')
    async verifySession(
        data: VerifySessionRequest,
    ): Promise<VerifySessionResponse> {
        return {
            valid: false,
        };
    }

    @GrpcMethod('SessionService', 'RenewSession')
    async renewSession(
        data: RenewSessionRequest,
    ): Promise<RenewSessionResponse> {
        return {
            session: undefined,
        };
    }
}
