// package: api.notification
// file: notifications.proto

/* tslint:disable */
/* eslint-disable */

import * as jspb from "google-protobuf";
import * as google_rpc_error_details_pb from "./google/rpc/error_details_pb";
import * as google_rpc_status_pb from "./google/rpc/status_pb";
import * as google_rpc_code_pb from "./google/rpc/code_pb";

export class Notification extends jspb.Message { 
    getResourceUid(): string;
    setResourceUid(value: string): Notification;
    getTitle(): string;
    setTitle(value: string): Notification;

    hasMessage(): boolean;
    clearMessage(): void;
    getMessage(): string | undefined;
    setMessage(value: string): Notification;
    getScope(): Scope;
    setScope(value: Scope): Notification;
    getVendor(): Vendor;
    setVendor(value: Vendor): Notification;
    getProduct(): Product;
    setProduct(value: Product): Notification;
    getCategory(): Category;
    setCategory(value: Category): Notification;
    getCta(): string;
    setCta(value: string): Notification;

    hasTemplate(): boolean;
    clearTemplate(): void;
    getTemplate(): Template | undefined;
    setTemplate(value: Template): Notification;

    hasTemplateVariables(): boolean;
    clearTemplateVariables(): void;
    getTemplateVariables(): TemplateVariables | undefined;
    setTemplateVariables(value?: TemplateVariables): Notification;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Notification.AsObject;
    static toObject(includeInstance: boolean, msg: Notification): Notification.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Notification, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Notification;
    static deserializeBinaryFromReader(message: Notification, reader: jspb.BinaryReader): Notification;
}

export namespace Notification {
    export type AsObject = {
        resourceUid: string,
        title: string,
        message?: string,
        scope: Scope,
        vendor: Vendor,
        product: Product,
        category: Category,
        cta: string,
        template?: Template,
        templateVariables?: TemplateVariables.AsObject,
    }
}

export class TemplateVariables extends jspb.Message { 

    hasApirequest(): boolean;
    clearApirequest(): void;
    getApirequest(): string | undefined;
    setApirequest(value: string): TemplateVariables;

    hasBandwidth(): boolean;
    clearBandwidth(): void;
    getBandwidth(): string | undefined;
    setBandwidth(value: string): TemplateVariables;

    hasTotalentrycount(): boolean;
    clearTotalentrycount(): void;
    getTotalentrycount(): string | undefined;
    setTotalentrycount(value: string): TemplateVariables;

    hasLargeststack(): boolean;
    clearLargeststack(): void;
    getLargeststack(): string | undefined;
    setLargeststack(value: string): TemplateVariables;

    hasLargeststackentrycount(): boolean;
    clearLargeststackentrycount(): void;
    getLargeststackentrycount(): string | undefined;
    setLargeststackentrycount(value: string): TemplateVariables;

    hasUsername(): boolean;
    clearUsername(): void;
    getUsername(): string | undefined;
    setUsername(value: string): TemplateVariables;

    hasAppname(): boolean;
    clearAppname(): void;
    getAppname(): string | undefined;
    setAppname(value: string): TemplateVariables;

    hasStackname(): boolean;
    clearStackname(): void;
    getStackname(): string | undefined;
    setStackname(value: string): TemplateVariables;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TemplateVariables.AsObject;
    static toObject(includeInstance: boolean, msg: TemplateVariables): TemplateVariables.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TemplateVariables, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TemplateVariables;
    static deserializeBinaryFromReader(message: TemplateVariables, reader: jspb.BinaryReader): TemplateVariables;
}

export namespace TemplateVariables {
    export type AsObject = {
        apirequest?: string,
        bandwidth?: string,
        totalentrycount?: string,
        largeststack?: string,
        largeststackentrycount?: string,
        username?: string,
        appname?: string,
        stackname?: string,
    }
}

export class NotificationRequest extends jspb.Message { 

    hasNotification(): boolean;
    clearNotification(): void;
    getNotification(): Notification | undefined;
    setNotification(value?: Notification): NotificationRequest;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): NotificationRequest.AsObject;
    static toObject(includeInstance: boolean, msg: NotificationRequest): NotificationRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: NotificationRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): NotificationRequest;
    static deserializeBinaryFromReader(message: NotificationRequest, reader: jspb.BinaryReader): NotificationRequest;
}

export namespace NotificationRequest {
    export type AsObject = {
        notification?: Notification.AsObject,
    }
}

export class NotificationResponse extends jspb.Message { 

    hasStatus(): boolean;
    clearStatus(): void;
    getStatus(): google_rpc_status_pb.Status | undefined;
    setStatus(value?: google_rpc_status_pb.Status): NotificationResponse;

    hasError(): boolean;
    clearError(): void;
    getError(): google_rpc_error_details_pb.BadRequest | undefined;
    setError(value?: google_rpc_error_details_pb.BadRequest): NotificationResponse;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): NotificationResponse.AsObject;
    static toObject(includeInstance: boolean, msg: NotificationResponse): NotificationResponse.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: NotificationResponse, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): NotificationResponse;
    static deserializeBinaryFromReader(message: NotificationResponse, reader: jspb.BinaryReader): NotificationResponse;
}

export namespace NotificationResponse {
    export type AsObject = {
        status?: google_rpc_status_pb.Status.AsObject,
        error?: google_rpc_error_details_pb.BadRequest.AsObject,
    }
}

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
