# CadenyaWidgets TypeScript SDK reference

Plain methods return an awaitable APIPromise (with `.withResponse()` and
`.asResponse()` for raw Response access); pagination and streaming methods
return a Promise of a Page or Stream. See README.md for usage patterns.

## config

Get widget config

```ts
client.config.retrieveWidget(options?: RequestOptions): APIPromise<WidgetConfig>
```

## conversations

List conversations

```ts
client.conversations.list(params?: ConversationListParams, options?: RequestOptions): Promise<Page<WidgetConversation>>
```
Start a conversation

```ts
client.conversations.create(params: ConversationCreateParams, options?: RequestOptions): APIPromise<WidgetConversation>
```
Get a conversation

```ts
client.conversations.retrieve(id: string, options?: RequestOptions): APIPromise<WidgetConversation>
```
List a conversation's elicitations

```ts
client.conversations.listElicitations(id: string, params?: ConversationListElicitationsParams, options?: RequestOptions): Promise<Page<WidgetElicitation>>
```
Get an elicitation

```ts
client.conversations.retrieveElicitation(id: string, params: ConversationRetrieveElicitationParams, options?: RequestOptions): APIPromise<WidgetElicitation>
```
Respond to an elicitation

```ts
client.conversations.respondToElicitation(id: string, params: ConversationRespondToElicitationParams, options?: RequestOptions): APIPromise<WidgetElicitation>
```
List conversation events

```ts
client.conversations.listEvents(id: string, params?: ConversationListEventsParams, options?: RequestOptions): Promise<Page<WidgetEvent>>
```
Stream conversation events

```ts
client.conversations.streamEvents(id: string, params?: ConversationStreamEventsParams, options?: RequestOptions): Promise<Stream<WidgetEvent>>
```
Submit conversation feedback

```ts
client.conversations.submitFeedback(id: string, params: ConversationSubmitFeedbackParams, options?: RequestOptions): APIPromise<void>
```
List queued messages

```ts
client.conversations.listQueuedMessages(id: string, params?: ConversationListQueuedMessagesParams, options?: RequestOptions): Promise<Page<WidgetQueuedMessage>>
```
Remove a queued message

```ts
client.conversations.removeQueuedMessage(id: string, params: ConversationRemoveQueuedMessageParams, options?: RequestOptions): APIPromise<WidgetQueuedMessage>
```
Approve a pending tool call

```ts
client.conversations.approveToolCall(id: string, params: ConversationApproveToolCallParams, options?: RequestOptions): APIPromise<void>
```
Deny a pending tool call

```ts
client.conversations.denyToolCall(id: string, params: ConversationDenyToolCallParams, options?: RequestOptions): APIPromise<void>
```
Supply a bare tool call's result

```ts
client.conversations.setToolCallContent(id: string, params: ConversationSetToolCallContentParams, options?: RequestOptions): APIPromise<void>
```
Send the next message

```ts
client.conversations.continue(id: string, params: ConversationContinueParams, options?: RequestOptions): APIPromise<ContinueConversationResponse>
```

## session

Renew a widget session token

```ts
client.session.renewWidget(params: SessionRenewWidgetParams, options?: RequestOptions): APIPromise<WidgetSessionCredentials>
```
