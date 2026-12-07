/**
 * Approve tool call request. Responds to a toolApprovalRequested event.
 */
export interface ApproveToolCallRequest {
    /**
     * Conversation ID.
     */
    id?: string;
    /**
     * The tool call awaiting a decision, from the toolApprovalRequested event.
     */
    toolCallId?: string;
}
/**
 * A tool the page defines and executes. The model calls it by name; the page
 *  receives the call as a toolCalled event and reports the result with
 *  SetToolCallContent.
 */
export interface ClientToolDefinition {
    /**
     * The function name the model calls, also the name the page matches
     *  calls on. Letters, digits, "_" and "-", at most 64 characters,
     *  neither starting nor ending with "_".
     */
    name: string;
    /**
     * What the tool does, shown to the model.
     */
    description?: string;
    /**
     * JSON Schema for the tool's arguments. Omitted means the tool takes no
     *  arguments.
     */
    parameters?: Record<string, unknown>;
    /**
     * When true, each call waits for the visitor to approve it before the
     *  page executes it.
     */
    requiresApproval?: boolean;
}
/**
 * The tools a page defines and executes for one conversation, and the
 *  settings that apply to them.
 */
export interface ClientTools {
    /**
     * The tool definitions. Names must be unique within the list.
     */
    definitions: Array<ClientToolDefinition>;
}
/**
 * Continue conversation request.
 */
export interface ContinueConversationRequest {
    /**
     * Conversation ID.
     */
    id?: string;
    /**
     * The visitor's next message.
     */
    message: string;
    /**
     * When false, the conversation must be open and the message is sent
     *  immediately. When true, an open conversation still receives the message
     *  immediately; a conversation whose agent is responding queues it instead,
     *  and the agent picks it up before its next reply. Queued messages can be
     *  listed and removed until then.
     */
    enqueue?: boolean;
}
/**
 * ContinueConversationResponse reports whether the message joined the
 *  conversation immediately or was queued for the agent.
 */
export type ContinueConversationResponse = ContinueConversationResponse_Event | ContinueConversationResponse_QueuedMessage;
/**
 * Create conversation request. The session, tenant, subject, secrets, labels,
 *  and pinned parameters all come from the presenting token's session. The
 *  browser asserts only the opening message and the client tools it executes.
 */
export interface CreateConversationRequest {
    /**
     * The visitor's opening message.
     */
    message: string;
    /**
     * Tools the page defines and executes for this conversation. Only these
     *  are loaded alongside the agent's own tools; a client tool replaces an
     *  agent tool with the same function name. Each call arrives as a
     *  toolCalled event carrying its arguments, and the page reports the
     *  result with SetToolCallContent.
     */
    clientTools?: ClientTools;
}
/**
 * Deny tool call request. Responds to a toolApprovalRequested event.
 */
export interface DenyToolCallRequest {
    /**
     * Conversation ID.
     */
    id?: string;
    /**
     * The tool call awaiting a decision, from the toolApprovalRequested event.
     */
    toolCallId?: string;
}
/**
 * Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.
 */
export interface GoogleProtobufAny {
    /**
     * The type of the serialized message.
     */
    '@type'?: string;
}
/**
 * Represents a dynamically typed value which can be either null, a number, a string, a boolean, a recursive struct value, or a list of values.
 */
export type GoogleProtobufValue = unknown;
/**
 * List conversation events response. Ordered oldest first.
 */
export interface ListConversationEventsResponse {
    items?: Array<WidgetEvent>;
    pagination?: Page;
}
/**
 * List conversations response. Ordered by last activity, newest first.
 */
export interface ListConversationsResponse {
    items?: Array<WidgetConversation>;
    pagination?: Page;
}
/**
 * List elicitations response.
 */
export interface ListElicitationsResponse {
    items: Array<WidgetElicitation>;
    pagination?: Page;
}
/**
 * List queued messages response. Ordered oldest first.
 */
export interface ListQueuedMessagesResponse {
    items: Array<WidgetQueuedMessage>;
    pagination?: Page;
}
/**
 * Page carries pagination data for list responses. A deliberate local
 *  duplicate of the api module's Page — this package imports nothing from
 *  cadenya.api.v1 (see the workspace README).
 */
export interface Page {
    /**
     * Cursor for the next page. Empty when there are no further results.
     */
    nextCursor?: string;
    /**
     * Total number of items matching the request.
     */
    total?: number;
}
/**
 * Remove queued message request.
 */
export interface RemoveQueuedMessageRequest {
    /**
     * Conversation ID.
     */
    id?: string;
    /**
     * The queued message to remove.
     */
    queuedMessageId?: string;
}
/**
 * RenewWidgetSessionRequest has no session ID or credential in its body.
 *  The verified bearer token identifies the existing session. The server
 *  rechecks current session and authorization policy before issuing a token.
 *  Token validation allows 60 seconds of clock skew: now must be strictly
 *  before exp + 60 seconds. Hard session expiry has no tolerance. A token
 *  beyond this window cannot renew even while the session remains active.
 */
export interface RenewWidgetSessionRequest {
    /**
     * Required workspace containing the authenticated session. Must match the
     *  session resolved from the bearer token; never authorizes access by itself.
     */
    workspaceId?: string;
}
/**
 * The responder's choice.
 */
export type RespondToElicitationRequestAction = 'WIDGET_ELICITATION_ACTION_UNSPECIFIED' | 'WIDGET_ELICITATION_ACTION_ACCEPT' | 'WIDGET_ELICITATION_ACTION_DECLINE' | 'WIDGET_ELICITATION_ACTION_CANCEL';
/**
 * Respond to elicitation request. Responds to a toolElicitationRequested
 *  event.
 */
export interface RespondToElicitationRequest {
    /**
     * Conversation ID.
     */
    id?: string;
    /**
     * The elicitation to respond to, from the toolElicitationRequested event.
     */
    elicitationId?: string;
    /**
     * The responder's choice.
     */
    action: RespondToElicitationRequestAction;
    /**
     * The input to submit. Required when action is
     *  WIDGET_ELICITATION_ACTION_ACCEPT and must match the elicitation's
     *  requested schema. Must be unset for any other action.
     */
    content?: Record<string, unknown>;
}
/**
 * Set tool call content request. Lets the embedding page supply the result
 *  of a bare tool call (one whose tool set has no execution adapter) — the
 *  widget-session flavor of the reverse-harness pattern, where client-side
 *  logic executes the tool and reports the result back. The result then
 *  reaches the conversation as a toolResult event.
 */
export interface SetToolCallContentRequest {
    /**
     * Conversation ID.
     */
    id?: string;
    /**
     * The bare tool call to supply content for.
     */
    toolCallId?: string;
    /**
     * The tool call's result content.
     */
    content: string;
}
export type StatusDetails = WidgetSessionErrorInfo | GoogleProtobufAny;
/**
 * The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).
 */
export interface Status {
    /**
     * The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].
     */
    code?: number;
    /**
     * A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.
     */
    message?: string;
    /**
     * A list of messages that carry the error details.  There is a common set of message types for APIs to use.
     */
    details?: Array<StatusDetails>;
}
/**
 * Submit conversation feedback request — the visitor's rating of a
 *  conversation, mirroring internal objective feedback in slimmed form. Flows
 *  into the same feedback machinery that scores agent variations.
 */
export interface SubmitConversationFeedbackRequest {
    /**
     * Conversation ID.
     */
    id?: string;
    /**
     * A score between -1.0 and 1.0. -1.0 is the worst, 0.0 neutral, 1.0 the
     *  best — a thumbs-down/up UI maps to -1.0/1.0.
     */
    score: number;
    /**
     * Optional comment explaining the feedback.
     */
    comment?: string;
}
/**
 * WidgetAssistantMessageDeltaEvent is a fragment of the assistant's text as
 *  the model generates it, sent only on streams that set includeDeltas. It is
 *  transient: absent from history, never a reconnect checkpoint, and its dlt_
 *  ID is not a Last-Event-ID cursor.
 *
 *  A stream sends a completion's fragments only when it can send all of them:
 *  from the first fragment (offset 0), with none missing. A client that
 *  connects mid-completion sees no fragments for it and renders the durable
 *  assistantMessage when it arrives. Fragments always arrive after the event
 *  whose sequence is afterSequence.
 *
 *  Concatenate fragments that share a completion ID in arrival order, then
 *  replace them with the assistantMessage carrying the same completion ID. A
 *  retried completion gets a new completion ID, so drop fragments whose
 *  completion ID never receives an assistantMessage, such as when the
 *  conversation errors, is cancelled, or the stream reconnects.
 */
export interface WidgetAssistantMessageDeltaEvent {
    /**
     * Identifies the model completion this fragment belongs to.
     */
    completionId: string;
    /**
     * The text generated since the previous fragment for this completion.
     */
    text: string;
    /**
     * Where this fragment starts within the completion's text, in UTF-8
     *  bytes. The first fragment of a completion has offset 0.
     */
    offset: number;
    /**
     * The conversation's latest event sequence when the completion started.
     *  The fragment belongs after that event in the timeline.
     */
    afterSequence: number;
}
/**
 * WidgetAssistantMessageEvent is a message from the agent. When the stream
 *  requested deltas, it replaces the assistantMessageDelta fragments that
 *  share its completion ID.
 */
export interface WidgetAssistantMessageEvent {
    content: string;
    /**
     * Identifies the model completion that produced this message.
     *  assistantMessageDelta fragments for it carry the same value. Empty on
     *  messages recorded before completions were identified.
     */
    completionId?: string;
}
/**
 * WidgetCancelledEvent: the conversation was cancelled. Terminal.
 */
export interface WidgetCancelledEvent {
}
/**
 * WidgetConfig is the widget's presentation configuration, served to the
 *  browser before any session exists. Contains nothing sensitive: the widget
 *  is identified by the hostname, and the edge has already enforced the
 *  origin allowlist by the time this is served.
 */
export interface WidgetConfig {
    /**
     * Display name shown in the widget header.
     */
    displayName: string;
}
export type WidgetConversationState = 'STATE_UNSPECIFIED' | 'STATE_RESPONDING' | 'STATE_OPEN' | 'STATE_CLOSED';
/**
 * WidgetConversation is one conversation between a visitor and a widget's
 *  agent. The presenting session must have a tenant and subject. Sessions for
 *  that same identity share history on the same widget and agent, subject to
 *  the current session's permissions. Other conversation IDs return not found.
 */
export interface WidgetConversation {
    id: string;
    state: WidgetConversationState;
    /**
     * Server-derived display title (e.g. from the opening message).
     */
    title?: string;
    createdAt: string;
    /**
     * When the conversation last saw a message or event.
     */
    lastActiveAt?: string;
}
export type WidgetElicitationState = 'WIDGET_ELICITATION_STATE_UNSPECIFIED' | 'WIDGET_ELICITATION_STATE_CREATED' | 'WIDGET_ELICITATION_STATE_PENDING' | 'WIDGET_ELICITATION_STATE_RESPONDED' | 'WIDGET_ELICITATION_STATE_EXPIRED' | 'WIDGET_ELICITATION_STATE_CANCELLED';
/**
 * WidgetElicitation is one request for input that a tool made while it was
 *  running. The tool waits until every elicitation of its current turn has a
 *  response, then continues with the responses.
 */
export interface WidgetElicitation {
    /**
     * Elicitation ID; pass it to the respond endpoint.
     */
    id: string;
    /**
     * The tool call that is waiting on this elicitation.
     */
    toolCallId: string;
    /**
     * Which round of the tool call this elicitation belongs to, starting at 1.
     *  A tool may ask again after it receives the responses of a round.
     */
    turnSequence: number;
    /**
     * The tool's own identifier for this request within its round. Sort by it
     *  for a stable order when a round has several elicitations.
     */
    requestKey: string;
    /**
     * The prompt to show the responder.
     */
    message: string;
    /**
     * A JSON schema of the input to collect. It has top-level properties only.
     */
    requestedSchema?: Record<string, unknown>;
    state: WidgetElicitationState;
    /**
     * The response, set once the elicitation is responded.
     */
    response?: WidgetElicitationResponse;
    createdAt: string;
    /**
     * When the elicitation expires if it has no response.
     */
    expiresAt?: string;
}
export type WidgetElicitationResponseAction = 'WIDGET_ELICITATION_ACTION_UNSPECIFIED' | 'WIDGET_ELICITATION_ACTION_ACCEPT' | 'WIDGET_ELICITATION_ACTION_DECLINE' | 'WIDGET_ELICITATION_ACTION_CANCEL';
/**
 * WidgetElicitationResponse is what the responder chose and submitted.
 */
export interface WidgetElicitationResponse {
    action: WidgetElicitationResponseAction;
    /**
     * The submitted input. Set only when action is
     *  WIDGET_ELICITATION_ACTION_ACCEPT and the response was made in a widget
     *  session of this conversation. A response made elsewhere, for example by
     *  an operator, reports its action alone.
     */
    content?: Record<string, unknown>;
}
/**
 * WidgetErrorEvent reports a visitor-safe conversation error. The message is
 *  sanitized; internal error detail never reaches the widget.
 */
export interface WidgetErrorEvent {
    message: string;
}
/**
 * WidgetEvent is the visitor-facing event vocabulary. It MIRRORS the internal
 *  conversation event variants — same granularity, same discriminator names —
 *  with slimmed messages holding exactly what a widget UI needs. Internal
 *  events map to these through an explicit, exhaustive server-side projection;
 *  internal-only types (context compaction, memory reads) have no widget
 *  variant and are dropped. Nothing here carries
 *  tool configuration, server identities, operator details, or internal error
 *  strings. Tool arguments cross this boundary only when an enabled tool set
 *  rule, or the tool itself, explicitly opts the tool in.
 */
export type WidgetEvent = WidgetEvent_UserMessage | WidgetEvent_AssistantMessage | WidgetEvent_ToolApprovalRequested | WidgetEvent_ToolApproved | WidgetEvent_ToolDenied | WidgetEvent_ToolCalled | WidgetEvent_ToolResult | WidgetEvent_ToolError | WidgetEvent_Error | WidgetEvent_Cancelled | WidgetEvent_TimedOut | WidgetEvent_Finalized | WidgetEvent_Heartbeat | WidgetEvent_StateChanged | WidgetEvent_AssistantMessageDelta | WidgetEvent_ToolElicitationRequested | WidgetEvent_ToolElicitationResponded | WidgetEvent_ToolTaskStarted | WidgetEvent_ToolTaskFinished | WidgetEvent_SubAgentStarted | WidgetEvent_SubAgentUpdated;
/**
 * WidgetEventOrigin names the sub-agent an event belongs to.
 */
export interface WidgetEventOrigin {
    /**
     * The sub-agent's own conversation. Pass it as the conversation id to act
     *  on the event: approve or deny the tool call, set its content, or answer
     *  the request for input.
     */
    conversationId: string;
    /**
     * The sub-agent's name.
     */
    agentName: string;
    /**
     * The conversation that started the sub-agent: this conversation, or
     *  another sub-agent's.
     */
    parentConversationId: string;
}
/**
 * WidgetFinalizedEvent: the conversation's agent produced its structured
 *  output and the objective reached its terminal state. Only agents with an
 *  output definition finalize — such an agent ends the conversation after one
 *  turn, so a widget bound to one should treat this as the answer, not a
 *  message to keep chatting past.
 */
export interface WidgetFinalizedEvent {
    /**
     * The structured output the agent produced, matching the shape of the
     *  agent's output definition schema.
     */
    output?: Record<string, unknown>;
}
/**
 * WidgetHeartbeatEvent mirrors objective heartbeat liveness. It is live-only,
 *  absent from history, and never a reconnect checkpoint or state transition.
 */
export interface WidgetHeartbeatEvent {
    /**
     * The conversation's latest committed event sequence when the pulse was
     *  emitted.
     */
    lastSequence?: number;
}
export type WidgetObjectiveStateChangedEventFromState = 'WIDGET_OBJECTIVE_STATE_UNSPECIFIED' | 'WIDGET_OBJECTIVE_STATE_PENDING' | 'WIDGET_OBJECTIVE_STATE_RUNNING' | 'WIDGET_OBJECTIVE_STATE_WAITING' | 'WIDGET_OBJECTIVE_STATE_FAILED' | 'WIDGET_OBJECTIVE_STATE_CANCELLED' | 'WIDGET_OBJECTIVE_STATE_FINALIZED' | 'WIDGET_OBJECTIVE_STATE_TIMED_OUT';
export type WidgetObjectiveStateChangedEventToState = 'WIDGET_OBJECTIVE_STATE_UNSPECIFIED' | 'WIDGET_OBJECTIVE_STATE_PENDING' | 'WIDGET_OBJECTIVE_STATE_RUNNING' | 'WIDGET_OBJECTIVE_STATE_WAITING' | 'WIDGET_OBJECTIVE_STATE_FAILED' | 'WIDGET_OBJECTIVE_STATE_CANCELLED' | 'WIDGET_OBJECTIVE_STATE_FINALIZED' | 'WIDGET_OBJECTIVE_STATE_TIMED_OUT';
/**
 * WidgetObjectiveStateChangedEvent mirrors a durable objective transition.
 *  Internal status messages are intentionally omitted. Pending/running maps
 *  to a responding conversation, waiting to open, and terminal states to closed.
 */
export interface WidgetObjectiveStateChangedEvent {
    fromState: WidgetObjectiveStateChangedEventFromState;
    toState: WidgetObjectiveStateChangedEventToState;
}
export type WidgetQueuedMessageState = 'STATE_UNSPECIFIED' | 'STATE_QUEUED' | 'STATE_SENT' | 'STATE_REMOVED' | 'STATE_DISCARDED';
/**
 * WidgetQueuedMessage is a visitor message sent while the agent was
 *  responding. The agent picks queued messages up in order before its next
 *  reply; until then a queued message can be removed and the agent never sees
 *  it. Once sent, it arrives on the event stream as a userMessage event.
 */
export interface WidgetQueuedMessage {
    id: string;
    /**
     * The conversation the message was sent to.
     */
    conversationId: string;
    /**
     * The message text.
     */
    content: string;
    state: WidgetQueuedMessageState;
    createdAt: string;
    /**
     * When the agent picked the message up. Unset until the message is sent.
     */
    sentAt?: string;
    /**
     * The userMessage event the message became once sent.
     */
    eventId?: string;
}
/**
 * WidgetSessionCredentials is the browser-safe projection of creation
 *  credentials. Renewal returns the same fields, including exact token expiry
 *  and immutable session expiry, without importing the management API module.
 *  Responses containing credentials use Cache-Control: no-store.
 */
export interface WidgetSessionCredentials {
    /**
     * Canonical wsess_ identifier. Ordinary renewal cannot change the session.
     */
    sessionId: string;
    /**
     * Authoritative hostname, without a scheme or path. Use HTTPS with this
     *  host; never construct it or accept a host change during renewal.
     */
    host: string;
    /**
     * Short-lived bearer credential for the widget host only.
     */
    token: string;
    /**
     * Exact token expiry, at most 15 minutes after issuance and never later
     *  than session_expires_at. Equals JWT exp without the 60-second validation
     *  tolerance added. Renew proactively before this timestamp.
     */
    tokenExpiresAt: string;
    /**
     * Immutable hard session expiry. Issuance never extends this deadline.
     */
    sessionExpiresAt: string;
}
/**
 * WidgetSubAgentStartedEvent reports that the agent started a sub-agent. It
 *  is sent only when the agent enables sub-agent events, so a client learns
 *  that a sub-agent exists before any of its events arrive. The task the
 *  sub-agent was given is not included.
 */
export interface WidgetSubAgentStartedEvent {
    /**
     * The sub-agent's own conversation: the origin.conversationId of every
     *  event it produces.
     */
    conversationId: string;
    /**
     * The sub-agent's name.
     */
    agentName: string;
}
export type WidgetSubAgentUpdatedEventStatus = 'WIDGET_SUB_AGENT_STATUS_UNSPECIFIED' | 'WIDGET_SUB_AGENT_STATUS_PENDING' | 'WIDGET_SUB_AGENT_STATUS_RUNNING' | 'WIDGET_SUB_AGENT_STATUS_COMPLETED' | 'WIDGET_SUB_AGENT_STATUS_FAILED' | 'WIDGET_SUB_AGENT_STATUS_CANCELLED' | 'WIDGET_SUB_AGENT_STATUS_WAITING' | 'WIDGET_SUB_AGENT_STATUS_TIMED_OUT';
/**
 * WidgetSubAgentUpdatedEvent reports a change in a sub-agent's status. The
 *  sub-agent's own words are not included.
 */
export interface WidgetSubAgentUpdatedEvent {
    /**
     * The sub-agent's own conversation.
     */
    conversationId: string;
    /**
     * The sub-agent's name.
     */
    agentName: string;
    status: WidgetSubAgentUpdatedEventStatus;
}
/**
 * WidgetTimedOutEvent: the conversation timed out after inactivity. Terminal.
 */
export interface WidgetTimedOutEvent {
}
/**
 * WidgetToolApprovalRequestedEvent asks the visitor to approve or deny a
 *  tool call before it runs. The tool reference lets the embedding UI render
 *  a custom approval experience per tool; the visitor responds via the
 *  approve/deny endpoints.
 */
export interface WidgetToolApprovalRequestedEvent {
    /**
     * The tool call awaiting a decision; pass it to the approve/deny endpoint.
     */
    toolCallId: string;
    tool: WidgetToolReference;
}
/**
 * WidgetToolApprovedEvent records that the pending tool call was approved.
 */
export interface WidgetToolApprovedEvent {
    toolCallId: string;
}
/**
 * WidgetToolCalledEvent reports that the agent invoked a tool.
 */
export interface WidgetToolCalledEvent {
    toolCallId: string;
    tool: WidgetToolReference;
    /**
     * The final arguments sent to the tool, after parameter actions were
     *  applied. Present only when an enabled matching tool set rule, or the tool
     *  itself, opts the tool into exposing arguments in widget sessions. Arguments are omitted
     *  by default because they may contain sensitive customer data.
     */
    arguments?: Record<string, unknown>;
}
/**
 * WidgetToolDeniedEvent records that the pending tool call was denied.
 */
export interface WidgetToolDeniedEvent {
    toolCallId: string;
}
/**
 * WidgetToolElicitationRequestedEvent reports that a running tool asked for
 *  input. The visitor answers through the respond endpoint; the tool continues
 *  once every elicitation of the same turn has a response.
 */
export interface WidgetToolElicitationRequestedEvent {
    toolCallId: string;
    /**
     * The request as it stood when it opened: its state is pending. Later
     *  changes arrive as a toolElicitationResponded event, or are read from the
     *  elicitation itself when it expires or is cancelled.
     */
    elicitation: WidgetElicitation;
    tool?: WidgetToolReference;
}
export type WidgetToolElicitationRespondedEventAction = 'WIDGET_ELICITATION_ACTION_UNSPECIFIED' | 'WIDGET_ELICITATION_ACTION_ACCEPT' | 'WIDGET_ELICITATION_ACTION_DECLINE' | 'WIDGET_ELICITATION_ACTION_CANCEL';
/**
 * WidgetToolElicitationRespondedEvent records the response to an elicitation.
 */
export interface WidgetToolElicitationRespondedEvent {
    toolCallId: string;
    elicitationId: string;
    action: WidgetToolElicitationRespondedEventAction;
    /**
     * The submitted input. Set only when action is
     *  WIDGET_ELICITATION_ACTION_ACCEPT and the response was made in a widget
     *  session of this conversation. A response made elsewhere, for example by
     *  an operator, reports its action alone.
     */
    content?: Record<string, unknown>;
}
/**
 * WidgetToolErrorEvent reports that a tool call failed. Internal error
 *  detail never reaches the widget.
 */
export interface WidgetToolErrorEvent {
    toolCallId: string;
    tool: WidgetToolReference;
}
/**
 * WidgetToolReference identifies the tool involved in a tool event — enough
 *  for the embedding UI to label the activity and to register custom
 *  renderers keyed by the tool's id or the customer's own external id.
 *  Deliberately omitted: tool configuration, adapter details, and any server
 *  identity.
 */
export interface WidgetToolReference {
    /**
     * Cadenya's canonical tool id.
     */
    id: string;
    /**
     * The tool's external id in the customer's namespace, when set.
     */
    externalId?: string;
    /**
     * The tool's name as the workspace configured it (e.g. "FetchOrderDetails").
     */
    name: string;
    /**
     * Whether the tool is a client tool the page defined when it created the
     *  conversation. The page matches calls to client tools by name.
     */
    clientTool?: boolean;
}
/**
 * WidgetToolResultEvent reports that a tool call finished. Result content is
 *  omitted by default and included only for tools the workspace has opted in
 *  to sharing content with widget sessions.
 */
export interface WidgetToolResultEvent {
    toolCallId: string;
    tool: WidgetToolReference;
    /**
     * The tool's result, present only for tools opted in to sharing content
     *  with widget sessions (a per-tool setting; default off). Arbitrary JSON
     *  the embedding UI may render — chart data, cards, structured results.
     */
    content?: GoogleProtobufValue;
}
/**
 * How the work ended: completed, failed, cancelled, lost or timed out.
 */
export type WidgetToolTaskFinishedEventState = 'WIDGET_TOOL_TASK_STATE_UNSPECIFIED' | 'WIDGET_TOOL_TASK_STATE_WORKING' | 'WIDGET_TOOL_TASK_STATE_INPUT_REQUIRED' | 'WIDGET_TOOL_TASK_STATE_COMPLETED' | 'WIDGET_TOOL_TASK_STATE_FAILED' | 'WIDGET_TOOL_TASK_STATE_CANCELLED' | 'WIDGET_TOOL_TASK_STATE_LOST' | 'WIDGET_TOOL_TASK_STATE_TIMED_OUT';
/**
 * WidgetToolTaskFinishedEvent reports how a tool's long-running work ended.
 *  Work that completed is followed by the tool's toolResult event; any other
 *  ending is followed by a toolError event.
 */
export interface WidgetToolTaskFinishedEvent {
    toolCallId: string;
    /**
     * How the work ended: completed, failed, cancelled, lost or timed out.
     */
    state: WidgetToolTaskFinishedEventState;
    tool?: WidgetToolReference;
}
/**
 * WidgetToolTaskStartedEvent reports that a tool answered its call by
 *  starting long-running work. The tool call stays open, with no result,
 *  until a toolTaskFinished event for the same tool call arrives; that can
 *  take minutes or days. The tool may ask for input meanwhile, which arrives
 *  as toolElicitationRequested events.
 */
export interface WidgetToolTaskStartedEvent {
    toolCallId: string;
    /**
     * The tool's own description of its progress when the work started. It
     *  may be empty.
     */
    statusMessage?: string;
    tool?: WidgetToolReference;
}
/**
 * WidgetUserMessageEvent is a message from the visitor.
 */
export interface WidgetUserMessageEvent {
    content: string;
}
export interface WidgetEvent_UserMessage {
    type: 'userMessage';
    userMessage: WidgetUserMessageEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_AssistantMessage {
    type: 'assistantMessage';
    assistantMessage: WidgetAssistantMessageEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_ToolApprovalRequested {
    type: 'toolApprovalRequested';
    toolApprovalRequested: WidgetToolApprovalRequestedEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_ToolApproved {
    type: 'toolApproved';
    toolApproved: WidgetToolApprovedEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_ToolDenied {
    type: 'toolDenied';
    toolDenied: WidgetToolDeniedEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_ToolCalled {
    type: 'toolCalled';
    toolCalled: WidgetToolCalledEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_ToolResult {
    type: 'toolResult';
    toolResult: WidgetToolResultEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_ToolError {
    type: 'toolError';
    toolError: WidgetToolErrorEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_Error {
    type: 'error';
    error: WidgetErrorEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_Cancelled {
    type: 'cancelled';
    cancelled: WidgetCancelledEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_TimedOut {
    type: 'timedOut';
    timedOut: WidgetTimedOutEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_Finalized {
    type: 'finalized';
    finalized: WidgetFinalizedEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_Heartbeat {
    type: 'heartbeat';
    heartbeat: WidgetHeartbeatEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_StateChanged {
    type: 'stateChanged';
    stateChanged: WidgetObjectiveStateChangedEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_AssistantMessageDelta {
    type: 'assistantMessageDelta';
    assistantMessageDelta: WidgetAssistantMessageDeltaEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_ToolElicitationRequested {
    type: 'toolElicitationRequested';
    toolElicitationRequested: WidgetToolElicitationRequestedEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_ToolElicitationResponded {
    type: 'toolElicitationResponded';
    toolElicitationResponded: WidgetToolElicitationRespondedEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_ToolTaskStarted {
    type: 'toolTaskStarted';
    toolTaskStarted: WidgetToolTaskStartedEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_ToolTaskFinished {
    type: 'toolTaskFinished';
    toolTaskFinished: WidgetToolTaskFinishedEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_SubAgentStarted {
    type: 'subAgentStarted';
    subAgentStarted: WidgetSubAgentStartedEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface WidgetEvent_SubAgentUpdated {
    type: 'subAgentUpdated';
    subAgentUpdated: WidgetSubAgentUpdatedEvent;
    /**
     * Unique event id (prefixed ULID). Only durable objevt_ IDs are emitted
     *  as SSE `id:` fields and accepted as Last-Event-ID reconnect cursors.
     *  Transient heartbeats (hb_) and text deltas (dlt_) carry their IDs in
     *  this payload only.
     */
    id: string;
    /**
     * The conversation this event belongs to.
     */
    conversationId: string;
    createdAt: string;
    /**
     * The event's commit-ordered position in its conversation, starting at
     *  1. Sequences are gapless, and streams deliver events in sequence
     *  order. Unset on live-only heartbeats and assistant message deltas; a
     *  delta's place is after the event at its afterSequence. Also unset on an
     *  event with an origin: a sub-agent's event has no position in this
     *  conversation's own sequence, and its place is where it arrives.
     */
    sequence?: number;
    /**
     * Set only when the event belongs to a sub-agent of this conversation
     *  rather than to the conversation itself. Sub-agent events appear only
     *  when the conversation's agent enables them.
     */
    origin?: WidgetEventOrigin;
}
export interface ContinueConversationResponse_Event {
    type: 'event';
    /**
     * The userMessage event, when the conversation was open and the message was sent immediately.
     */
    event: WidgetEvent;
}
export interface ContinueConversationResponse_QueuedMessage {
    type: 'queuedMessage';
    /**
     * The queued message, when the agent was responding and the message was queued.
     */
    queuedMessage: WidgetQueuedMessage;
}
/**
 * TOKEN_EXPIRED identifies access-token expiry beyond the 60-second clock-skew tolerance. That token cannot renew; use already-installed newer credentials or require explicit app reauthentication. SESSION_* reasons are terminal. Never infer renewability from HTTP status alone.
 */
export type WidgetSessionErrorReason = 'TOKEN_EXPIRED' | 'SESSION_REVOKED' | 'SESSION_EXPIRED' | 'SESSION_EXHAUSTED';
/**
 * google.rpc.ErrorInfo detail for widget lifecycle failures. Match both domain and reason; ignore unknown reasons rather than renewing automatically.
 */
export interface WidgetSessionErrorInfo {
    '@type': 'type.googleapis.com/google.rpc.ErrorInfo';
    domain: 'api.cadenya.com';
    reason: WidgetSessionErrorReason;
    /**
     * Optional non-sensitive context. Never contains tokens or secrets.
     */
    metadata?: Record<string, string>;
}
export type WidgetConversationServiceListElicitationsState = 'WIDGET_ELICITATION_STATE_UNSPECIFIED' | 'WIDGET_ELICITATION_STATE_CREATED' | 'WIDGET_ELICITATION_STATE_PENDING' | 'WIDGET_ELICITATION_STATE_RESPONDED' | 'WIDGET_ELICITATION_STATE_EXPIRED' | 'WIDGET_ELICITATION_STATE_CANCELLED';
/**
 * The responder's choice.
 */
export type RespondToElicitationRequestAction2 = 'WIDGET_ELICITATION_ACTION_UNSPECIFIED' | 'WIDGET_ELICITATION_ACTION_ACCEPT' | 'WIDGET_ELICITATION_ACTION_DECLINE' | 'WIDGET_ELICITATION_ACTION_CANCEL';
export type WidgetConversationServiceListQueuedMessagesState = 'STATE_UNSPECIFIED' | 'STATE_QUEUED' | 'STATE_SENT' | 'STATE_REMOVED' | 'STATE_DISCARDED';
//# sourceMappingURL=types.d.ts.map