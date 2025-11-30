# Test POST Requests for Notification Service

Base URL: `http://localhost:3000`

## 1. Basic Notification (Minimal Required Fields)

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "Usage Exceeded",
    "cta": "https://app.contentstack.com/"
  }'
```

## 2. Basic Notification with Message

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "Bandwidth Limit Reached",
    "message": "<p>Your bandwidth usage has exceeded the allocated limit of <b>100TB/month</b>. Please upgrade your plan.</p>",
    "cta": "https://app.contentstack.com/upgrade"
  }'
```

## 3. Alert Notification (Category: ALERT)

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt1234567890",
    "title": "Security Alert",
    "message": "Unusual login activity detected from a new location.",
    "scope": 0,
    "vendor": 0,
    "product": 0,
    "category": 5,
    "cta": "https://app.contentstack.com/security"
  }'
```

## 4. Weekly Data Summary (Template: WEEKLY_DATA_SUMMARY)

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "Weekly Data Summary",
    "message": "Here is your weekly data summary",
    "scope": 0,
    "vendor": 0,
    "product": 0,
    "category": 0,
    "cta": "https://app.contentstack.com/analytics",
    "template": 0,
    "templateVariables": {
      "apirequest": "15000",
      "bandwidth": "50TB"
    }
  }'
```

## 5. Weekly Content Summary (Template: WEEKLY_CONTENT_SUMMARY)

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "Weekly Content Summary",
    "message": "Your weekly content activity summary",
    "scope": 1,
    "vendor": 0,
    "product": 0,
    "category": 0,
    "cta": "https://app.contentstack.com/content",
    "template": 1,
    "templateVariables": {
      "totalEntryCount": "1250",
      "largestStack": "Production Stack",
      "largestStackEntryCount": "850"
    }
  }'
```

## 6. Stack App Request (Template: STACK_APP_REQUEST)

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "New Stack App Request",
    "message": "A new app installation request has been received",
    "scope": 1,
    "vendor": 0,
    "product": 0,
    "category": 3,
    "cta": "https://app.contentstack.com/apps",
    "template": 2,
    "templateVariables": {
      "userName": "John Doe",
      "appName": "Custom Analytics App",
      "stackName": "Production Stack"
    }
  }'
```

## 7. Invite Notification (Category: INVITE)

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "You have been invited",
    "message": "You have been invited to join the Marketing Team workspace.",
    "scope": 0,
    "vendor": 0,
    "product": 0,
    "category": 2,
    "cta": "https://app.contentstack.com/invitations"
  }'
```

## 8. Update Notification (Category: UPDATE)

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "System Update Available",
    "message": "A new version of Contentstack is available. Update now to get the latest features.",
    "scope": 0,
    "vendor": 0,
    "product": 0,
    "category": 4,
    "cta": "https://app.contentstack.com/updates"
  }'
```

## 9. Confirmation Notification (Category: CONFIRMATION)

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "Payment Confirmed",
    "message": "Your payment of $99.00 has been successfully processed.",
    "scope": 0,
    "vendor": 0,
    "product": 0,
    "category": 6,
    "cta": "https://app.contentstack.com/billing"
  }'
```

## 10. User-Scoped Notification (Scope: USER)

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "Your Profile Updated",
    "message": "Your profile information has been successfully updated.",
    "scope": 2,
    "vendor": 0,
    "product": 0,
    "category": 4,
    "cta": "https://app.contentstack.com/profile"
  }'
```

## 11. Marketplace Product Notification

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "New App Available",
    "message": "A new app is now available in the marketplace.",
    "scope": 0,
    "vendor": 0,
    "product": 5,
    "category": 1,
    "cta": "https://app.contentstack.com/marketplace"
  }'
```

## 12. Launch Product Notification

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "Launch Site Published",
    "message": "Your Launch site has been successfully published.",
    "scope": 1,
    "vendor": 0,
    "product": 1,
    "category": 6,
    "cta": "https://app.contentstack.com/launch"
  }'
```

## 13. Mention Notification (Category: MENTION)

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "You were mentioned",
    "message": "John Doe mentioned you in a comment on 'Homepage' entry.",
    "scope": 2,
    "vendor": 0,
    "product": 0,
    "category": 7,
    "cta": "https://app.contentstack.com/entries/homepage"
  }'
```

## 14. Full Featured Notification (All Fields)

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "resourceUid": "blt29e5403a6ea88ea2",
    "title": "Comprehensive Weekly Report",
    "message": "<h2>Weekly Report</h2><p>Here is your comprehensive weekly report with all metrics.</p>",
    "scope": 0,
    "vendor": 0,
    "product": 0,
    "category": 0,
    "cta": "https://app.contentstack.com/reports/weekly",
    "template": 0,
    "templateVariables": {
      "apirequest": "25000",
      "bandwidth": "75TB",
      "totalEntryCount": "5000",
      "largestStack": "Main Production",
      "largestStackEntryCount": "3200",
      "userName": "Admin User",
      "appName": "Analytics Dashboard",
      "stackName": "Production Stack"
    }
  }'
```

## Enum Reference

### Scope
- `0` = ORGANIZATION
- `1` = STACK
- `2` = USER

### Vendor
- `0` = DE
- `1` = CMA
- `2` = MP

### Product
- `0` = CONTENTSTACK
- `1` = LAUNCH
- `2` = AUTOMATION_HUB
- `3` = PERSONALISATION
- `4` = DEVELOPER_HUB
- `5` = MARKETPLACE

### Category
- `0` = INSIGHT
- `1` = INFO
- `2` = INVITE
- `3` = REQUEST
- `4` = UPDATE
- `5` = ALERT
- `6` = CONFIRMATION
- `7` = MENTION

### Template
- `0` = WEEKLY_DATA_SUMMARY
- `1` = WEEKLY_CONTENT_SUMMARY
- `2` = STACK_APP_REQUEST

## Using Postman or HTTP Client

You can also use these JSON payloads in Postman, Insomnia, or any HTTP client:

1. Set method to `POST`
2. Set URL to `http://localhost:3000/notifications`
3. Set header `Content-Type: application/json`
4. Use any of the JSON payloads above in the request body

## Testing with JavaScript/TypeScript

```typescript
const response = await fetch('http://localhost:3000/notifications', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    resourceUid: 'blt29e5403a6ea88ea2',
    title: 'Test Notification',
    message: 'This is a test notification',
    scope: 0,
    vendor: 0,
    product: 0,
    category: 1,
    cta: 'https://app.contentstack.com/',
  }),
});

const data = await response.json();
console.log(data);
```

