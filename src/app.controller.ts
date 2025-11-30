import { Controller, Get, Post, Req, Res, HttpStatus, Body } from '@nestjs/common';
import { Request, Response } from 'express';
import { AppService } from './app.service';

@Controller()
export class AppController {
  getHello(): any {
    throw new Error('Method not implemented.');
  }
  constructor(private readonly appService: AppService) {}

  @Get('/health')
  async healthCheck(@Res() res: Response) {
    const health = await this.appService.healthCheck();
    const statusCode =
      health.status === 'healthy'
        ? HttpStatus.OK
        : HttpStatus.SERVICE_UNAVAILABLE;
    res.status(statusCode).json(health);
  }

  @Get('/grpc/add')
  async addNotifications(@Req() req: Request, @Res() res: Response) {
    res.status(200).send(await this.appService.addNotification());
  }

  @Post('/notifications')
  async createNotification(@Body() body: any, @Res() res: Response) {
    try {
      // Validate required fields
      if (!body.resourceUid || !body.title || !body.cta) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Missing required fields: resourceUid, title, and cta are required',
          },
        });
      }

      const result = await this.appService.createNotificationFromBody({
        resourceUid: body.resourceUid,
        title: body.title,
        message: body.message,
        scope: body.scope ?? 0, // Default to ORGANIZATION
        vendor: body.vendor ?? 0, // Default to DE
        product: body.product ?? 0, // Default to CONTENTSTACK
        category: body.category ?? 1, // Default to INFO
        cta: body.cta,
        template: body.template,
        templateVariables: body.templateVariables,
      });

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      // Map gRPC error codes to HTTP status codes
      let httpStatus = 500;
      let errorMessage = error.message;
      
      if (error.code === 14) {
        // UNAVAILABLE - Service not available or connection reset
        httpStatus = 503;
        errorMessage = 'Service unavailable: The notification service closed the connection. This may indicate the service is not properly implementing the CreateNotification method or there is a proto definition mismatch.';
      } else if (error.code === 1) {
        // CANCELLED
        httpStatus = 500;
        errorMessage = 'Call cancelled: The server cancelled the request. Check server logs for details.';
      } else if (error.code === 13) {
        // INTERNAL - Protocol error
        httpStatus = 500;
        errorMessage = 'Protocol error: There was an issue with the request format or serialization. This may indicate a proto definition mismatch or invalid data in the request.';
      }

      res.status(httpStatus).json({
        success: false,
        error: {
          code: error.code,
          message: errorMessage,
          details: error.details,
          troubleshooting: {
            checkServerLogs: 'Check the notification service logs for errors',
            verifyProtoMatch: 'Ensure the proto definitions match between client and server',
            verifyMethodImplementation: 'Verify the server implements CreateNotification correctly',
            testConnection: 'Use /health endpoint to verify service connectivity',
          },
        },
      });
    }
  }
}
