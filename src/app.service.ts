import { Injectable } from '@nestjs/common';
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import { promisify } from 'util';
import { join } from 'path';

// Load proto definition
// Use process.cwd() to get the project root, then navigate to src/proto
// This works in both development and production (compiled) environments
const PROTO_PATH = join(process.cwd(), 'src/proto/notifications.proto');
console.log('📄 Loading proto from:', PROTO_PATH);

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true, // Keep field names as snake_case (resource_uid stays resource_uid)
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
  includeDirs: [join(process.cwd(), 'src/proto')],
});

const protoDescriptor = grpc.loadPackageDefinition(packageDefinition) as any;

// Debug: Log available services
console.log('📦 Proto loaded. Available top-level keys:', Object.keys(protoDescriptor));
if (protoDescriptor.api) {
  console.log('📦 Available in api:', Object.keys(protoDescriptor.api));
  if (protoDescriptor.api.notification) {
    console.log('📦 Available in api.notification:', Object.keys(protoDescriptor.api.notification));
  }
}

if (!protoDescriptor.api?.notification?.NotificationService) {
  console.error('❌ Proto loading error: NotificationService not found');
  console.error('Available namespaces:', Object.keys(protoDescriptor));
  if (protoDescriptor.api) {
    console.error('Available services in api:', Object.keys(protoDescriptor.api));
  }
  throw new Error('NotificationService not found in loaded proto');
}

const NotificationService = protoDescriptor.api.notification.NotificationService as any;

// Debug: Verify service is loaded
if (!NotificationService) {
  throw new Error('Failed to load NotificationService from proto file');
}

console.log('✅ NotificationService loaded successfully');

@Injectable()
export class AppService {
  private static notificationsService: any; // Using any because proto-loader creates dynamic types
  private static grpcMetadata: grpc.Metadata;

  private static serviceUrl: string;

  constructor() {
    AppService.serviceUrl =
      process.env.NOTIFICATION_SERVICE_URL || '0.0.0.0:5003';
    AppService.notificationsService = new NotificationService(
      AppService.serviceUrl,
      grpc.credentials.createInsecure(),
    );
    AppService.grpcMetadata = new grpc.Metadata();
    AppService.grpcMetadata.add('vendor', 'de');
    AppService.grpcMetadata.add('vendor_secret', 'de_secret');
    AppService.grpcMetadata.add('requestId', '123-456-789');
  }

  async healthCheck(): Promise<{
    status: string;
    service: string;
    connected: boolean;
    message: string;
    timestamp: string;
    serviceUrl: string;
    methodAvailable?: boolean;
    error?: string;
  }> {
    const serviceUrl = AppService.serviceUrl || 'localhost:5001';
    const timestamp = new Date().toISOString();

    if (!AppService.notificationsService) {
      return {
        status: 'unhealthy',
        service: 'notification-service',
        connected: false,
        message: 'gRPC client not initialized',
        timestamp,
        serviceUrl,
        error: 'Service client not initialized',
      };
    }

    try {
      // Test connection
      const deadline = new Date();
      deadline.setSeconds(deadline.getSeconds() + 3);
      const waitForReady = promisify(
        AppService.notificationsService.waitForReady,
      ).bind(AppService.notificationsService);

      await waitForReady(deadline);

      // Optionally test if the method is available by checking if it exists
      const methodAvailable =
        typeof AppService.notificationsService.createNotification ===
        'function';

      return {
        status: 'healthy',
        service: 'notification-service',
        connected: true,
        message: 'Successfully connected to notification service',
        timestamp,
        serviceUrl,
        methodAvailable,
      };
    } catch (error: any) {
      return {
        status: 'unhealthy',
        service: 'notification-service',
        connected: false,
        message: 'Failed to connect to notification service',
        timestamp,
        serviceUrl,
        error: error.message || 'Connection timeout or service unavailable',
      };
    }
  }

  async createNotificationFromBody(data: {
    resourceUid: string;
    title: string;
    message?: string;
    scope: number;
    vendor: number;
    product: number;
    category: number;
    cta: string;
    template?: number;
    templateVariables?: {
      apirequest?: string;
      bandwidth?: string;
      totalEntryCount?: string;
      largestStack?: string;
      largestStackEntryCount?: string;
      userName?: string;
      appName?: string;
      stackName?: string;
    };
  }): Promise<any> {
    const deadline = new Date();
    deadline.setSeconds(deadline.getSeconds() + 5);
    const waitTeamsServiceForReady = promisify(
      AppService.notificationsService.waitForReady,
    ).bind(AppService.notificationsService);

    await waitTeamsServiceForReady(deadline)
      .then((res) => {
        console.log('Connected');
      })
      .catch((err: Error) => {
        console.error(err);
        throw new Error(`Couldn't connect to notification service at ${AppService.serviceUrl}`);
      });

    // Build notification object using snake_case field names (matching proto definition)
    const notification: any = {
      resource_uid: data.resourceUid,
      title: data.title,
      scope: data.scope,
      vendor: data.vendor,
      product: data.product,
      category: data.category,
      cta: data.cta,
    };

    // Add optional fields only if they are provided
    if (data.message) {
      notification.message = data.message;
    }

    if (data.template !== undefined) {
      notification.template = data.template;
    }

    // Build templateVariables object if provided
    if (data.templateVariables) {
      const templateVars: any = {};
      let hasAnyField = false;

      // Only set template variables if they have non-empty values
      // Use snake_case field names to match proto definition
      if (data.templateVariables.apirequest && 
          data.templateVariables.apirequest.trim() !== '') {
        templateVars.apirequest = data.templateVariables.apirequest.trim();
        hasAnyField = true;
      }
      if (data.templateVariables.bandwidth && 
          data.templateVariables.bandwidth.trim() !== '') {
        templateVars.bandwidth = data.templateVariables.bandwidth.trim();
        hasAnyField = true;
      }
      if (data.templateVariables.totalEntryCount && 
          data.templateVariables.totalEntryCount.trim() !== '') {
        templateVars.totalEntryCount = data.templateVariables.totalEntryCount.trim();
        hasAnyField = true;
      }
      if (data.templateVariables.largestStack && 
          data.templateVariables.largestStack.trim() !== '') {
        templateVars.largestStack = data.templateVariables.largestStack.trim();
        hasAnyField = true;
      }
      if (data.templateVariables.largestStackEntryCount && 
          data.templateVariables.largestStackEntryCount.trim() !== '') {
        templateVars.largestStackEntryCount = data.templateVariables.largestStackEntryCount.trim();
        hasAnyField = true;
      }
      if (data.templateVariables.userName && 
          data.templateVariables.userName.trim() !== '') {
        templateVars.userName = data.templateVariables.userName.trim();
        hasAnyField = true;
      }
      if (data.templateVariables.appName && 
          data.templateVariables.appName.trim() !== '') {
        templateVars.appName = data.templateVariables.appName.trim();
        hasAnyField = true;
      }
      if (data.templateVariables.stackName && 
          data.templateVariables.stackName.trim() !== '') {
        templateVars.stackName = data.templateVariables.stackName.trim();
        hasAnyField = true;
      }

      if (hasAnyField) {
        notification.template_variables = templateVars;
        console.log('✅ TemplateVariables set with fields:', Object.keys(templateVars));
      } else {
        console.log('⚠️  TemplateVariables provided but all fields were empty, skipping');
      }
    }

    // Build the request object
    const request = {
      notification: notification,
    };

    console.log('📤 Sending notification request:', {
      resource_uid: notification.resource_uid,
      title: notification.title,
      message: notification.message?.substring(0, 50) + '...',
      scope: notification.scope,
      vendor: notification.vendor,
      product: notification.product,
      category: notification.category,
      cta: notification.cta,
      template: notification.template,
      hasTemplateVariables: !!notification.template_variables,
    });
    console.log('📋 Full request object:', JSON.stringify(request, null, 2));

    const metadata = new grpc.Metadata();
    metadata.merge(AppService.grpcMetadata);

    console.log('🔑 Metadata:', {
      vendor: metadata.get('vendor'),
      vendor_secret: metadata.get('vendor_secret') ? '***' : 'missing',
      requestId: metadata.get('requestId'),
    });

    // Set a deadline for the call (30 seconds from now)
    const callDeadline = new Date(Date.now() + 30000);

    return new Promise((resolve, reject) => {
      // Add call options with deadline
      const callOptions: grpc.CallOptions = {
        deadline: callDeadline,
      };
      
      const call = AppService.notificationsService.createNotification(
        request,
        metadata,
        callOptions,
        (err: grpc.ServiceError, response: any) => {
          if (err) {
            console.error('❌ gRPC Error:', {
              code: err.code,
              message: err.message,
              details: err.details,
            });
            
            // Provide more helpful error messages
            if (err.code === grpc.status.CANCELLED) {
              const friendlyError = new Error(
                `Call cancelled: ${err.details || 'The server closed the connection. This may indicate the service method is not implemented or the request format is invalid.'}`,
              );
              (friendlyError as any).code = err.code;
              (friendlyError as any).details = err.details;
              return reject(friendlyError);
            }
            
            if (err.code === grpc.status.INTERNAL && err.details?.includes('Protocol error')) {
              const friendlyError = new Error(
                `Protocol error: ${err.details}. This usually indicates a serialization issue or proto definition mismatch. Check that the request format matches the server's expectations.`,
              );
              (friendlyError as any).code = err.code;
              (friendlyError as any).details = err.details;
              return reject(friendlyError);
            }
            
            return reject(err);
          }
          console.log('✅ Notification created successfully');
          console.log('📥 Response:', JSON.stringify(response, null, 2));
          return resolve(response.status || response);
        },
      );

      // Add event listeners for debugging
      call.on('status', (status: grpc.StatusObject) => {
        console.log('📊 Call status event:', {
          code: status.code,
          details: status.details,
          metadata: status.metadata ? status.metadata.getMap() : null,
        });
        if (status.code !== grpc.status.OK) {
          console.error('⚠️  Call status error:', {
            code: status.code,
            details: status.details,
            metadata: status.metadata ? status.metadata.getMap() : null,
          });
        }
      });

      call.on('error', (error: grpc.ServiceError) => {
        console.error('🔴 Call error event:', {
          message: error.message,
          code: error.code,
          details: error.details,
        });
      });
      
      call.on('metadata', (metadata: grpc.Metadata) => {
        console.log('📨 Received metadata:', metadata.getMap());
      });
    });
  }

  async addNotification(): Promise<any> {
    // Use the same implementation as createNotificationFromBody
    return this.createNotificationFromBody({
      resourceUid: 'blt29e5403a6ea88ea2',
      title: 'Usage Exceeded',
      message: "<p>Bandwidth usage has exceeded the allocated limit of <b>100TB/month</b>.See<a href='https://app.contentstack.com/'>here</a><script></p>",
      scope: 0,
      vendor: 0,
      product: 0,
      category: 1,
      cta: 'https://app.contentstack.com/',
    });
  }
}