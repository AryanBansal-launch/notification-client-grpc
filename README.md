# Notification Service

## Description

Notification Service is a microservice with which other services can send notifications to, which will then be displayed on the CS Dashboard.<br/>
This exposes GET, PATCH, DELETE endpoints to user and gRPC Create method to vendor.

## Quick Start - Setting Up a New NestJS Client Application

This guide will help you create a new NestJS application from scratch that can call the Notification Service via gRPC.

### Step 1: Create a New NestJS Application

```bash
# Install NestJS CLI globally (if not already installed)
npm i -g @nestjs/cli

# Create a new NestJS project
nest new my-notification-client

# Navigate to the project
cd my-notification-client
```

### Step 2: Install Required Dependencies

```bash
npm install @nestjs/microservices
```

### Step 3: Set Up Directory Structure

Create the proto directory structure:

```bash
mkdir -p src/proto/google/rpc
```

### Step 4: Copy Proto Files

Copy the following proto files from this repository to your new project:

**From this repo:**
- `src/proto/notifications.proto` → `src/proto/notifications.proto`
- `src/proto/google/rpc/code.proto` → `src/proto/google/rpc/code.proto`
- `src/proto/google/rpc/error_details.proto` → `src/proto/google/rpc/error_details.proto`
- `src/proto/google/rpc/status.proto` → `src/proto/google/rpc/status.proto`

### Step 5: Create Type Definitions

Create `src/notification/notification.types.ts`:

```typescript
export enum Scope {
  ORGANIZATION = 0,
  STACK = 1,
  USER = 2,
}

export enum Vendor {
  DE = 0,
  CMA = 1,
  MP = 2,
}

export enum Product {
  CONTENTSTACK = 0,
  LAUNCH = 1,
  AUTOMATION_HUB = 2,
  PERSONALISATION = 3,
  DEVELOPER_HUB = 4,
  MARKETPLACE = 5,
}

export enum Category {
  INSIGHT = 0,
  INFO = 1,
  INVITE = 2,
  REQUEST = 3,
  UPDATE = 4,
  ALERT = 5,
  CONFIRMATION = 6,
  MENTION = 7,
}

export enum Template {
  WEEKLY_DATA_SUMMARY = 0,
  WEEKLY_CONTENT_SUMMARY = 1,
  STACK_APP_REQUEST = 2,
}

export interface CreateNotificationDto {
  resourceUid: string;
  title: string;
  message?: string;
  scope: Scope;
  vendor: Vendor;
  product: Product;
  category: Category;
  cta: string;
  template?: Template;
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
}
```

### Step 6: Create Notification Client Service

Create `src/notification/notification-client.service.ts`:

```typescript
import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { CreateNotificationDto } from './notification.types';

@Injectable()
export class NotificationClientService implements OnModuleInit {
  private notificationService: any;

  constructor(
    @Inject('NOTIFICATION_SERVICE') private client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.notificationService = this.client.getService('NotificationService');
  }

  async createNotification(data: CreateNotificationDto) {
    const request = {
      notification: {
        resource_uid: data.resourceUid,
        title: data.title,
        message: data.message,
        scope: data.scope,
        vendor: data.vendor,
        product: data.product,
        category: data.category,
        cta: data.cta,
        template: data.template,
        template_variables: data.templateVariables,
      },
    };

    try {
      const response = await this.notificationService
        .CreateNotification(request)
        .toPromise();
      return response;
    } catch (error) {
      // Handle gRPC errors
      if (error.code) {
        console.error('gRPC Error Code:', error.code);
        console.error('gRPC Error Message:', error.message);
      }
      throw error;
    }
  }
}
```

### Step 7: Create Notification Module

Create `src/notification/notification.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { NotificationClientService } from './notification-client.service';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'NOTIFICATION_SERVICE',
        transport: Transport.GRPC,
        options: {
          url: process.env.NOTIFICATION_SERVICE_URL || 'localhost:5001',
          package: 'api.notification',
          protoPath: join(__dirname, '../proto/notifications.proto'),
          loader: {
            includeDirs: [join(__dirname, '../proto')],
          },
        },
      },
    ]),
  ],
  providers: [NotificationClientService],
  exports: [NotificationClientService],
})
export class NotificationModule {}
```

### Step 8: Create Example Controller

Create `src/notification/notification.controller.ts`:

```typescript
import { Controller, Post, Body, Get } from '@nestjs/common';
import { NotificationClientService } from './notification-client.service';
import { CreateNotificationDto, Scope, Vendor, Product, Category } from './notification.types';

@Controller('notifications')
export class NotificationController {
  constructor(
    private readonly notificationClient: NotificationClientService,
  ) {}

  @Post('create')
  async createNotification(@Body() body: CreateNotificationDto) {
    return this.notificationClient.createNotification(body);
  }

  @Get('test')
  async testNotification() {
    // Example: Create a test notification
    return this.notificationClient.createNotification({
      resourceUid: 'user123',
      title: 'Test Notification',
      message: 'This is a test notification from the client',
      scope: Scope.USER,
      vendor: Vendor.DE,
      product: Product.CONTENTSTACK,
      category: Category.INFO,
      cta: 'https://example.com',
    });
  }
}
```

### Step 9: Update App Module

Update `src/app.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NotificationModule } from './notification/notification.module';
import { NotificationController } from './notification/notification.controller';

@Module({
  imports: [NotificationModule],
  controllers: [AppController, NotificationController],
  providers: [AppService],
})
export class AppModule {}
```

### Step 10: Create Environment File (Optional)

Create `.env` file:

```env
NOTIFICATION_SERVICE_URL=localhost:5001
```

### Step 11: Test the Integration

1. **Make sure the Notification Service is running** on `localhost:5001`

2. **Start your client application**:
   ```bash
   npm run start:dev
   ```

3. **Test the endpoint**:
   ```bash
   # Using curl
   curl -X POST http://localhost:3000/notifications/create \
     -H "Content-Type: application/json" \
     -d '{
       "resourceUid": "user123",
       "title": "Test Notification",
       "message": "This is a test",
       "scope": 2,
       "vendor": 0,
       "product": 0,
       "category": 1,
       "cta": "https://example.com"
     }'

   # Or test the test endpoint
   curl http://localhost:3000/notifications/test
   ```

4. **Test the connection** (before making actual requests):
   ```bash
   # Check if the notification service is reachable
   curl http://localhost:3000/notifications/health
   ```
   
   This will return:
   ```json
   {
     "connected": true,
     "message": "Successfully connected to notification service",
     "serviceUrl": "localhost:5001"
   }
   ```
   
   Or if the service is not running:
   ```json
   {
     "connected": false,
     "message": "Failed to connect to notification service",
     "serviceUrl": "localhost:5001",
     "error": "UNAVAILABLE - Cannot connect to gRPC server..."
   }
   ```

### Complete File Structure

Your project should look like this:

```
my-notification-client/
├── src/
│   ├── proto/
│   │   ├── notifications.proto
│   │   └── google/
│   │       └── rpc/
│   │           ├── code.proto
│   │           ├── error_details.proto
│   │           └── status.proto
│   ├── notification/
│   │   ├── notification.module.ts
│   │   ├── notification-client.service.ts
│   │   ├── notification.controller.ts
│   │   └── notification.types.ts
│   ├── app.module.ts
│   ├── app.controller.ts
│   └── main.ts
├── .env
└── package.json
```

## Service Configuration

When running locally, the Notification Service exposes:
- **gRPC Port**: `5001`
- **Host**: `localhost` (or `127.0.0.1`)
- **Service Name**: `NotificationService`
- **Method**: `CreateNotification`
- **Package**: `api.notification`

## Running the Notification Service

### Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set required environment variables** (create a `.env` file):
   ```env
   PORT=3001
   PROTO_URL=proto/notifications.proto
   # ... other required env vars
   ```

3. **Start the service**:
   ```bash
   # Development mode (with watch)
   npm run start:dev

   # Or production mode
   npm run start:prod
   ```

The service will start listening on:
- **HTTP**: `http://localhost:3001` (or your configured PORT)
- **gRPC**: `localhost:5001`

### Docker Setup

```
- Build docker Image
  `docker image build -t notification-service .`
- Run docker Image
  `docker run --name notification-service -p 3000:3000 -p 5001:5001 -v <LOCALPATH OF NOTIFICATION SERVICE REPO>:/usr/src/app -dit notification-service`
- Move into docker Image
  `docker exec -it notification-service /bin/sh`
- Run all commands in docker container
```

## Docker Setup (Client Application)

This client application can be containerized using Docker for easy deployment and consistent environments.

### Prerequisites

- Docker installed on your system
- Docker Compose (optional, but recommended)

### Quick Start with Docker Compose

The easiest way to run the application is using Docker Compose:

```bash
# Build and start the container
docker-compose up --build

# Run in detached mode (background)
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop the container
docker-compose down
```

### Manual Docker Build and Run

**Build the Docker image:**
```bash
docker build -t notification-client-app .
```

**Run the container:**
```bash
docker run -p 3000:3000 \
  -e NOTIFICATION_SERVICE_URL=0.0.0.0:5003 \
  notification-client-app
```

**With custom environment variables:**
```bash
docker run -p 3001:3001 \
  -e PORT=3001 \
  -e NOTIFICATION_SERVICE_URL=host.docker.internal:5003 \
  notification-client-app
```

**Using environment file:**
```bash
docker run -p 3000:3000 --env-file .env notification-client-app
```

### Environment Variables

The following environment variables can be configured:

- `PORT` - HTTP server port (default: `3000`)
- `NOTIFICATION_SERVICE_URL` - gRPC notification service URL (default: `0.0.0.0:5003`)

**Example `.env` file:**
```env
PORT=3000
NOTIFICATION_SERVICE_URL=0.0.0.0:5003
```

### Docker Features

- **Multi-stage build** - Optimized for smaller production images
- **Non-root user** - Runs as non-root user for security
- **Health checks** - Built-in health check endpoint at `/health`
- **Proto files included** - Proto files are included at runtime for dynamic loading

### Accessing the Application

Once the container is running, the application will be available at:
- **HTTP API**: `http://localhost:3000` (or your configured port)
- **Health Check**: `http://localhost:3000/health`

### Docker Networking

If your notification service is running in another Docker container, use Docker networking:

```bash
# Create a network
docker network create notification-network

# Run notification service (example)
docker run --network notification-network --name notification-service ...

# Run client with service name
docker run --network notification-network \
  -p 3000:3000 \
  -e NOTIFICATION_SERVICE_URL=notification-service:5003 \
  notification-client-app
```

Or use Docker Compose with a shared network (see `docker-compose.yml`).

### Troubleshooting Docker

1. **Port already in use**: Change the port mapping or stop the conflicting container
   ```bash
   docker run -p 3001:3000 notification-client-app
   ```

2. **Cannot connect to notification service**: 
   - If service is on host machine: Use `host.docker.internal:5003` (Mac/Windows) or `172.17.0.1:5003` (Linux)
   - If service is in Docker: Use Docker networking and service name

3. **Container exits immediately**: Check logs
   ```bash
   docker logs <container-id>
   ```

4. **Proto files not found**: Ensure proto files are copied in the Dockerfile (they should be automatically included)

## Generating files from .proto

```
COMMAND : npm run protogen
```

## gRPC Host (Kubernetes)

```
notification-service-api-grpc.notification-service-ns.svc.cluster.local
```

## Testing

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Connection Testing

The client includes a connection test feature to verify the gRPC service is reachable before making requests.

### Health Check Endpoint

```bash
# Test connection to notification service
curl http://localhost:3000/notifications/health
```

**Response when connected:**
```json
{
  "connected": true,
  "message": "Successfully connected to notification service",
  "serviceUrl": "localhost:5001"
}
```

**Response when not connected:**
```json
{
  "connected": false,
  "message": "Failed to connect to notification service",
  "serviceUrl": "localhost:5001",
  "error": "UNAVAILABLE - Cannot connect to gRPC server. Please ensure the notification service is running."
}
```

### Programmatic Connection Test

```typescript
// In your service or controller
const status = await notificationClient.testConnection();
if (status.connected) {
  // Service is available, proceed with requests
} else {
  console.error('Service unavailable:', status.error);
}
```

## Troubleshooting

1. **Connection refused**: 
   - Make sure the notification service is running
   - Verify it's listening on port 5001: `lsof -i :5001` (macOS/Linux) or `netstat -ano | findstr :5001` (Windows)
   - Check that the URL in your client configuration matches: `localhost:5001`

2. **Proto file not found**: 
   - Ensure you've copied all proto files including the `google/rpc` directory
   - Verify the `protoPath` in your module configuration points to the correct location
   - Check that `includeDirs` includes the directory containing the `google` folder

3. **Service not found error**: 
   - Verify the service name is exactly `NotificationService` (case-sensitive)
   - Check that the package name is `api.notification` in both proto file and client config

4. **Module initialization error**: 
   - Make sure `@nestjs/microservices` is installed
   - Ensure the client is properly registered in your module's `imports` array
   - Check that `onModuleInit()` is implemented if you're getting the service in that lifecycle hook
