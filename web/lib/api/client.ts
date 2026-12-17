import type { components, paths } from "./schema";

export type ErrorEnvelope = components["schemas"]["ErrorEnvelope"];
export type ErrorCode = ErrorEnvelope["error"]["code"];

/** Success body of `GET /readyz` — the walking skeleton's API + database proof. */
export type Ready = paths["/readyz"]["get"]["responses"][200]["content"]["application/json"];
/** 503 body of `GET /readyz`. This endpoint does not use the error envelope. */
export type NotReady = paths["/readyz"]["get"]["responses"][503]["content"]["application/json"];
/** Success body of `GET /api/v1/tenant` — the tenant this deployment is configured with. */
export type Tenant = components["schemas"]["Tenant"];
export type ApiUser = components["schemas"]["User"];
export type TokenResponse = components["schemas"]["TokenResponse"];
export type Program = components["schemas"]["Program"];
export type ProgramList = components["schemas"]["ProgramList"];
export type Question = components["schemas"]["Question"];
export type QuestionList = components["schemas"]["QuestionList"];
export type QuestionOption = components["schemas"]["QuestionOption"];
export type QuestionImportPreview = components["schemas"]["QuestionImportPreview"];
export type QuestionImportRow = components["schemas"]["QuestionImportRow"];
export type QuestionImportCommit = components["schemas"]["QuestionImportCommit"];
/** The three formats the import template is generated in. */
export type QuestionTemplateFormat = "xlsx" | "csv" | "docx";
export type Product = components["schemas"]["Product"];
export type ProductList = components["schemas"]["ProductList"];
export type PublicProduct = components["schemas"]["PublicProduct"];
export type PublicProductList = components["schemas"]["PublicProductList"];
export type CatalogSummary = components["schemas"]["CatalogSummary"];
export type PublicProgram = components["schemas"]["PublicProgram"];
export type PublicProgramList = components["schemas"]["PublicProgramList"];
export type Wallet = components["schemas"]["Wallet"];
export type WalletEntry = components["schemas"]["WalletEntry"];
export type WalletEntryList = components["schemas"]["WalletEntryList"];
export type WalletStudent = components["schemas"]["WalletStudent"];
export type WalletStudentList = components["schemas"]["WalletStudentList"];
export type AdjustmentResult = components["schemas"]["AdjustmentResult"];
export type Tryout = components["schemas"]["Tryout"];
export type TryoutPrint = components["schemas"]["TryoutPrint"];
export type TryoutSummary = components["schemas"]["TryoutSummary"];
export type TryoutList = components["schemas"]["TryoutList"];
export type TryoutSubtest = components["schemas"]["Subtest"];
export type TryoutAssignment = components["schemas"]["Assignment"];
export type StudentTryout = components["schemas"]["StudentTryout"];
export type TryoutSession = components["schemas"]["TryoutSession"];
export type RuntimeSubtestState = components["schemas"]["RuntimeSubtestState"];
export type RuntimeSubtest = components["schemas"]["RuntimeSubtest"];
export type RuntimeQuestion = components["schemas"]["RuntimeQuestion"];
export type TryoutResult = components["schemas"]["TryoutResult"];
export type TryoutRanking = components["schemas"]["TryoutRanking"];
export type TryoutResultDetail = components["schemas"]["TryoutResultDetail"];
export type TryoutReview = components["schemas"]["TryoutReview"];
export type ReviewQuestion = components["schemas"]["ReviewQuestion"];
export type Leaderboard = components["schemas"]["Leaderboard"];
export type StaffResultStudentRow = components["schemas"]["StaffResultStudentRow"];
export type StaffResultStudentList = components["schemas"]["StaffResultStudentList"];
export type StaffResultStudentDetail = components["schemas"]["StaffResultStudentDetail"];
export type StaffResultAttempt = components["schemas"]["StaffResultAttempt"];
export type AttemptSummary = components["schemas"]["AttemptSummary"];
export type AttemptList = components["schemas"]["AttemptList"];
export type AnswerAck = components["schemas"]["AnswerAck"];
export type AnswerBody = components["schemas"]["AnswerRequest"];
export type Settings = components["schemas"]["Settings"];
export type WebsiteContent = components["schemas"]["WebsiteContent"];
export type WebsiteWorkbench = components["schemas"]["WebsiteWorkbench"];
export type PublishedWebsite = components["schemas"]["PublishedWebsite"];
export type WebsitePublication = components["schemas"]["WebsitePublication"];
export type WebsitePublicationList = components["schemas"]["WebsitePublicationList"];
export type SaveWebsiteBody = components["schemas"]["SaveWebsiteRequest"];
export type PublishWebsiteBody = components["schemas"]["PublishWebsiteRequest"];
export type WebsiteHistoryFilters = { limit?: number; cursor?: string };
export type Violation = components["schemas"]["Violation"];
export type ViolationType = components["schemas"]["ViolationType"];
export type ViolationBody = components["schemas"]["ViolationRequest"];
export type ActiveSession = components["schemas"]["ActiveSession"];
export type ActiveSessionList = components["schemas"]["ActiveSessionList"];
export type ExtensionBody = components["schemas"]["ExtensionRequest"];
export type Extension = components["schemas"]["Extension"];
export type ViolationTimeline = components["schemas"]["ViolationTimeline"];
export type ItemPackage = components["schemas"]["ItemPackage"];
export type ItemPackageType = components["schemas"]["ItemPackageType"];
export type ItemPackageList = components["schemas"]["ItemPackageList"];
export type ItemPackageDetail = components["schemas"]["ItemPackageDetail"];
export type ItemElement = components["schemas"]["ItemElement"];
export type ItemElementCheck = components["schemas"]["ItemElementCheck"];
export type ItemElementPreview = components["schemas"]["ItemElementPreview"];
export type ItemElementCommit = components["schemas"]["ItemElementCommit"];
export type ItemCatalog = components["schemas"]["ItemCatalog"];
export type SampleColumn = components["schemas"]["SampleColumn"];
export type KecermatanTest = components["schemas"]["KecermatanTest"];
export type KecermatanTestSummary = components["schemas"]["KecermatanTestSummary"];
export type KecermatanTestList = components["schemas"]["KecermatanTestList"];
export type KecermatanItemType = components["schemas"]["KecermatanItemType"];
export type KecermatanPreview = components["schemas"]["KecermatanPreview"];
export type KecermatanStudentTest = components["schemas"]["KecermatanStudentTest"];
export type KecermatanStudentTestList = components["schemas"]["KecermatanStudentTestList"];
export type KecermatanOverview = components["schemas"]["KecermatanOverview"];
export type KecermatanAttempt = components["schemas"]["KecermatanAttempt"];
export type KecermatanSession = components["schemas"]["KecermatanSession"];
export type KecermatanProgress = components["schemas"]["KecermatanProgress"];
export type KecermatanKolom = components["schemas"]["KecermatanKolom"];
export type KecermatanReference = components["schemas"]["KecermatanReference"];
export type KecermatanRuntimeElement = components["schemas"]["KecermatanRuntimeElement"];
export type KecermatanResult = components["schemas"]["KecermatanResult"];
export type KecermatanAnswerAck = components["schemas"]["KecermatanAnswerAck"];
export type KecermatanStaffResult = components["schemas"]["KecermatanStaffResult"];
export type KecermatanStaffResultDetail = components["schemas"]["KecermatanStaffResultDetail"];
export type KecermatanStaffStudentRow = components["schemas"]["KecermatanStaffStudentRow"];
export type KecermatanStaffStudentList = components["schemas"]["KecermatanStaffStudentList"];
export type KecermatanStaffStudentDetail = components["schemas"]["KecermatanStaffStudentDetail"];
type KecermatanTestBody = components["schemas"]["KecermatanTestRequest"];
type UpdateKecermatanTestBody = components["schemas"]["UpdateKecermatanTestRequest"];
type KecermatanPreviewBody = components["schemas"]["KecermatanPreviewRequest"];
type CreateItemPackageBody = components["schemas"]["CreateItemPackageRequest"];
type SampleColumnBody = components["schemas"]["SampleColumnRequest"];
/** The parts of an element upload; which of them count depends on the package type. */
export interface ElementUpload {
  symbols?: string;
  file?: File;
  files?: File[];
  ids?: string[];
}
type GraceBody = components["schemas"]["GraceRequest"];
type LoginBody = components["schemas"]["LoginRequest"];
export type RegisterBody = components["schemas"]["RegisterRequest"];
type UpdateProfileBody = components["schemas"]["UpdateProfileRequest"];
type ChangePasswordBody = components["schemas"]["ChangePasswordRequest"];
type CreateProgramBody = components["schemas"]["CreateProgramRequest"];
type UpdateProgramBody = components["schemas"]["UpdateProgramRequest"];
type CreateQuestionBody = components["schemas"]["CreateQuestionRequest"];
type UpdateQuestionBody = components["schemas"]["UpdateQuestionRequest"];
type CreateTryoutBody = components["schemas"]["CreateTryoutRequest"];
type UpdateTryoutBody = components["schemas"]["UpdateTryoutRequest"];
type ProductBody = components["schemas"]["ProductRequest"];

/** Filters of `GET /api/v1/questions`; an absent field is not sent at all. */
export type QuestionFilters = Omit<
  NonNullable<paths["/api/v1/questions"]["get"]["parameters"]["query"]>,
  "limit" | "offset"
> & { limit?: number; offset?: number };

/** Filters of `GET /api/v1/tryouts`; an absent field is not sent at all. */
export type TryoutFilters = Omit<
  NonNullable<paths["/api/v1/tryouts"]["get"]["parameters"]["query"]>,
  "limit" | "offset"
> & { limit?: number; offset?: number };

/** Filters of `GET /api/v1/products`; an absent field is not sent at all. */
export type ProductFilters = Omit<
  NonNullable<paths["/api/v1/products"]["get"]["parameters"]["query"]>,
  "limit" | "offset"
> & { limit?: number; offset?: number };

/** Filters of the public `GET /api/v1/catalog/products`; there is no status filter in public. */
export type CatalogFilters = Omit<
  NonNullable<paths["/api/v1/catalog/products"]["get"]["parameters"]["query"]>,
  "limit" | "offset"
> & { limit?: number; offset?: number };

/** Page of `GET /api/v1/wallet/entries`; the student's own ledger or one student's, by role. */
export type WalletEntryFilters = Omit<
  NonNullable<paths["/api/v1/wallet/entries"]["get"]["parameters"]["query"]>,
  "limit" | "offset"
> & { limit?: number; offset?: number };

/** Filters of `GET /api/v1/students`; an absent field is not sent at all. */
export type WalletStudentFilters = Omit<
  NonNullable<paths["/api/v1/students"]["get"]["parameters"]["query"]>,
  "limit" | "offset"
> & { limit?: number; offset?: number };

type AdjustmentBody = components["schemas"]["AdjustmentRequest"];

export type AdminUser = components["schemas"]["AdminUser"];
export type AdminUserList = components["schemas"]["AdminUserList"];
export type CreateUserBody = components["schemas"]["CreateUserRequest"];
export type UpdateUserBody = components["schemas"]["UpdateUserRequest"];
export type StudentAccess = components["schemas"]["StudentAccess"];
export type StudentAccessList = components["schemas"]["StudentAccessList"];
export type GrantAccessBody = components["schemas"]["GrantAccessRequest"];
export type RevenueRecap = components["schemas"]["RevenueRecap"];

export type AdminUserFilters = Omit<
  NonNullable<paths["/api/v1/admin/users"]["get"]["parameters"]["query"]>,
  "limit" | "offset" | "active"
> & { limit?: number; offset?: number; active?: boolean };

export type RevenueFilters = NonNullable<paths["/api/v1/admin/reports/revenue"]["get"]["parameters"]["query"]>;

export type Order = components["schemas"]["Order"];
export type OrderList = components["schemas"]["OrderList"];
export type Enrollment = components["schemas"]["Enrollment"];
export type EnrollmentList = components["schemas"]["EnrollmentList"];
export type BankTransfer = components["schemas"]["BankTransfer"];
export type PaymentException = components["schemas"]["PaymentException"];
export type CheckoutBody = components["schemas"]["CheckoutRequest"];
export type Topup = components["schemas"]["Topup"];
export type TopupList = components["schemas"]["TopupList"];
export type TopupBody = components["schemas"]["TopupCreateRequest"];
export type Asset = components["schemas"]["Asset"];
export type AssetLink = components["schemas"]["AssetURL"];

export type KecermatanResultFilters = NonNullable<paths["/api/v1/admin/kecermatan-results"]["get"]["parameters"]["query"]>;
type TryoutExportFilters = NonNullable<paths["/api/v1/admin/results/export"]["get"]["parameters"]["query"]>;
type KecermatanExportFilters = NonNullable<paths["/api/v1/admin/kecermatan-results/export"]["get"]["parameters"]["query"]>;

/** Filters of `GET /api/v1/admin/results`; an absent field is not sent at all. */
export type StaffResultFilters = Omit<
  NonNullable<paths["/api/v1/admin/results"]["get"]["parameters"]["query"]>,
  "limit" | "offset"
> & { limit?: number; offset?: number };

/** Page of `GET /api/v1/orders` and the staff list; an absent field is not sent at all. */
export type OrderFilters = Omit<
  NonNullable<paths["/api/v1/admin/orders"]["get"]["parameters"]["query"]>,
  "limit" | "offset"
> & { limit?: number; offset?: number };

/** Page of `GET /api/v1/topups` and the staff list; an absent field is not sent at all. */
export type TopupFilters = Omit<
  NonNullable<paths["/api/v1/admin/topups"]["get"]["parameters"]["query"]>,
  "limit" | "offset"
> & { limit?: number; offset?: number };

// Production sets NEXT_PUBLIC_API_URL to "" (same-origin); unset in dev, call the API on the page's own host.
function baseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL;
  if (configured !== undefined) return configured;
  if (typeof window === "undefined") return "http://localhost:8081";
  return `${window.location.protocol}//${window.location.hostname}:8081`;
}

/** Thrown for any non-2xx response, carrying the server's stable error code. */
export class ApiError extends Error {
  readonly code: ErrorCode;
  readonly status: number;
  readonly fields?: Record<string, string>;
  readonly requestId?: string;

  constructor(status: number, body: ErrorEnvelope["error"]) {
    super(body.message);
    this.name = "ApiError";
    this.status = status;
    this.code = body.code;
    this.fields = body.fields;
    this.requestId = body.request_id;
  }
}

// /readyz answers 503 with its own {status, reason} body, not the error envelope.
export class ServiceUnavailableError extends Error {
  readonly status = 503;
  readonly reason: string;

  constructor(reason: string) {
    super(reason);
    this.name = "ServiceUnavailableError";
    this.reason = reason;
  }
}

async function request<T>(
  path: keyof paths,
  init?: RequestInit,
  mapError?: (status: number, body: unknown) => Error | undefined,
): Promise<T> {
  const res = await fetch(`${baseUrl()}${path}`, {
    ...init,
    credentials: "include",
    headers: { Accept: "application/json", ...init?.headers },
  });

  if (!res.ok) {
    // A non-JSON body here means the failure happened before the API could shape a
    // response (proxy, gateway, network); surface it as internal_error rather than crashing.
    const body: unknown = await res.json().catch(() => null);
    throw (
      mapError?.(res.status, body) ??
      new ApiError(res.status, envelopeError(body) ?? fallbackError(res.status))
    );
  }

  if (res.status === 204 || res.status === 202) return undefined as T;
  return res.json() as Promise<T>;
}

type Json = Record<string, unknown>;

const post = <T>(path: keyof paths, body?: Json, headers?: HeadersInit) =>
  request<T>(path, {
    method: "POST",
    headers: { ...(body ? { "Content-Type": "application/json" } : {}), ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });

// The write verbs below take an already typed body; only the transport is shared.
const mutate = <T>(method: string, path: keyof paths, body?: unknown): Promise<T> =>
  authed<T>(path, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

const programPath = (id: string) => `/api/v1/programs/${id}` as keyof paths;

const questionPath = (id: string) => `/api/v1/questions/${id}` as keyof paths;

const tryoutPath = (id: string) => `/api/v1/tryouts/${id}` as keyof paths;

const productPath = (id: string) => `/api/v1/products/${id}` as keyof paths;

const adminOrderPath = (id: string) => `/api/v1/admin/orders/${id}` as keyof paths;

const orderPath = (id: string) => `/api/v1/orders/${id}` as keyof paths;
const topupPath = (id: string) => `/api/v1/topups/${id}` as keyof paths;
const exceptionPath = (id: string) => `/api/v1/admin/payment-exceptions/${id}` as keyof paths;
const adminTopupPath = (id: string) => `/api/v1/admin/topups/${id}` as keyof paths;

const sessionPath = (id: string) => `/api/v1/my/tryout-sessions/${id}` as keyof paths;

const catalogProductPath = (id: string) => `/api/v1/catalog/products/${id}` as keyof paths;

/** Query string of a list request; empty values are dropped so the server sees no filter. */
function queryOf(filters: Record<string, string | number | boolean | undefined>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const query = params.toString();
  return query === "" ? "" : `?${query}`;
}

/** Multipart upload of a question file; `rows` is the confirmed selection of a commit. */
function uploadForm<T>(path: keyof paths, file: File, rows?: number[]): Promise<T> {
  const body = new FormData();
  body.append("file", file);
  if (rows !== undefined) body.append("rows", JSON.stringify(rows));
  return authed<T>(path, { method: "POST", body });
}

/** Multipart upload of the parts of an element add; preview and commit read the same body. */
function uploadElements<T>(path: keyof paths, input: ElementUpload): Promise<T> {
  const body = new FormData();
  if (input.symbols) body.append("symbols", input.symbols);
  if (input.file) body.append("file", input.file);
  for (const file of input.files ?? []) body.append("files", file);
  for (const id of input.ids ?? []) body.append("ids", id);
  return authed<T>(path, { method: "POST", body });
}

const kecermatanPath = (id: string) => `/api/v1/kecermatan-tests/${id}` as keyof paths;
const kecermatanStudentPath = (studentId: string, testId: string) =>
  `/api/v1/admin/kecermatan-results/students/${studentId}/tests/${testId}` as keyof paths;
const itemPackagePath = (id: string) => `/api/v1/item-packages/${id}` as keyof paths;

/** Multipart upload of one image with its purpose, the way POST /api/v1/assets reads it. */
function uploadAsset(file: File, purpose: "payment_proof" | "question_image"): Promise<Asset> {
  const body = new FormData();
  body.append("purpose", purpose);
  body.append("file", file);
  return authed<Asset>("/api/v1/assets", { method: "POST", body });
}

// The access token lives in memory only; the refresh cookie is HttpOnly and never readable here.
let accessToken: string | null = null;
let sessionLost: (() => void) | null = null;
let refreshing: Promise<TokenResponse> | null = null;

/** Called once when a protected request can no longer be saved by a refresh. */
export function onSessionLost(handler: (() => void) | null) {
  sessionLost = handler;
}

function refresh(): Promise<TokenResponse> {
  refreshing ??= post<TokenResponse>("/api/v1/auth/refresh")
    .then((tokens) => {
      accessToken = tokens.access_token;
      return tokens;
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

function opened(tokens: TokenResponse): TokenResponse {
  accessToken = tokens.access_token;
  return tokens;
}

/** Sends the bearer token; on one 401 it refreshes once and retries once, then gives the session up. */
async function authed<T>(path: keyof paths, init: RequestInit = {}): Promise<T> {
  const send = () =>
    request<T>(path, { ...init, headers: { ...init.headers, Authorization: `Bearer ${accessToken}` } });
  const used = accessToken;
  if (used !== null) {
    try {
      return await send();
    } catch (err) {
      if (!(err instanceof ApiError) || err.status !== 401) throw err;
    }
  }
  try {
    // A concurrent caller may already have rotated the token this request was sent with.
    if (accessToken === used) await refresh();
    return await send();
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      accessToken = null;
      sessionLost?.();
    }
    throw err;
  }
}

/** A file download: the same auth and one-refresh retry as `authed`, but the body is not JSON. */
async function authedBlob(path: keyof paths, onFilename?: (filename: string) => void): Promise<Blob> {
  const send = () =>
    fetch(`${baseUrl()}${path}`, {
      credentials: "include",
      headers: { Accept: "*/*", Authorization: `Bearer ${accessToken}` },
    });
  const used = accessToken;
  if (used !== null) {
    const res = await send();
    if (res.status !== 401) return blobOf(res, onFilename);
  }
  if (accessToken === used) await refresh();
  const res = await send();
  if (res.status === 401) {
    accessToken = null;
    sessionLost?.();
  }
  return blobOf(res, onFilename);
}

async function blobOf(res: Response, onFilename?: (filename: string) => void): Promise<Blob> {
  if (!res.ok) {
    const body: unknown = await res.json().catch(() => null);
    throw new ApiError(res.status, envelopeError(body) ?? fallbackError(res.status));
  }
  const disposition = res.headers.get("Content-Disposition") ?? "";
  const encoded = disposition.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
  const plain = disposition.match(/filename="([^"]+)"|filename=([^;]+)/i);
  if (encoded) onFilename?.(decodeURIComponent(encoded));
  else if (plain) onFilename?.((plain[1] ?? plain[2]).trim());
  return res.blob();
}

async function resultWorkbook(path: keyof paths) {
  let filename = "hasil.xlsx";
  const blob = await authedBlob(path, (value) => { filename = value; });
  return { blob, filename };
}

function envelopeError(body: unknown): ErrorEnvelope["error"] | undefined {
  if (typeof body !== "object" || body === null || !("error" in body)) return undefined;
  const { error } = body as ErrorEnvelope;
  return error && typeof error.message === "string" ? error : undefined;
}

function fallbackError(status: number): ErrorEnvelope["error"] {
  return { code: "internal_error", message: `Request failed (${status})` };
}

/** The server's own message when it sent one, otherwise the caller's fallback (network, proxy). */
export function errorText(err: unknown, fallback: string): string {
  return err instanceof ApiError ? err.message : fallback;
}

export const api = {
  studentDashboard: () => authed<components["schemas"]["StudentDashboardSummary"]>("/api/v1/my/dashboard"),
  ready: (): Promise<Ready> =>
    request<Ready>("/readyz", undefined, (status, body) => {
      if (status !== 503) return undefined;
      const reason = (body as Partial<NotReady> | null)?.reason;
      return reason ? new ServiceUnavailableError(reason) : undefined;
    }),
  tenant: (): Promise<Tenant> => request<Tenant>("/api/v1/tenant"),

  login: (body: LoginBody) => post<TokenResponse>("/api/v1/auth/login", body).then(opened),
  register: (body: RegisterBody) => post<TokenResponse>("/api/v1/auth/register", body).then(opened),
  refresh,
  logout: async () => {
    await post<void>("/api/v1/auth/logout");
    accessToken = null;
  },
  me: () => authed<ApiUser>("/api/v1/me"),
  updateProfile: (body: UpdateProfileBody) => mutate<ApiUser>("PATCH", "/api/v1/me", body),
  setAvatar: (avatar: string | null) => mutate<ApiUser>("PUT", "/api/v1/me/avatar", { avatar }),
  changePassword: (body: ChangePasswordBody) => mutate<void>("POST", "/api/v1/me/password", body),
  forgotPassword: (email: string) => post<void>("/api/v1/auth/password/forgot", { email }),
  resetPassword: (token: string, password: string) =>
    post<void>("/api/v1/auth/password/reset", { token, password }),
  verifyEmail: (code: string) =>
    authed<void>("/api/v1/me/email/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    }),
  resendEmailCode: () => authed<void>("/api/v1/me/email/resend", { method: "POST" }),

  programs: {
    list: () => authed<ProgramList>("/api/v1/programs"),
    create: (body: CreateProgramBody) => mutate<Program>("POST", "/api/v1/programs", body),
    update: (id: string, body: UpdateProgramBody) => mutate<Program>("PUT", programPath(id), body),
    remove: (id: string) => mutate<void>("DELETE", programPath(id)),
  },

  questions: {
    list: (filters: QuestionFilters = {}) =>
      authed<QuestionList>(`/api/v1/questions${queryOf(filters)}` as keyof paths),
    get: (id: string) => authed<Question>(questionPath(id)),
    create: (body: CreateQuestionBody) => mutate<Question>("POST", "/api/v1/questions", body),
    update: (id: string, body: UpdateQuestionBody) => mutate<Question>("PUT", questionPath(id), body),
    remove: (id: string) => mutate<void>("DELETE", questionPath(id)),
    importPreview: (file: File) =>
      uploadForm<QuestionImportPreview>("/api/v1/questions/import/preview", file),
    importCommit: (file: File, rows: number[]) =>
      uploadForm<QuestionImportCommit>("/api/v1/questions/import/commit", file, rows),
    importTemplate: (format: QuestionTemplateFormat) =>
      authedBlob(`/api/v1/questions/import/template?format=${format}` as keyof paths),
  },

  products: {
    list: (filters: ProductFilters = {}) =>
      authed<ProductList>(`/api/v1/products${queryOf(filters)}` as keyof paths),
    get: (id: string) => authed<Product>(productPath(id)),
    create: (body: ProductBody) => mutate<Product>("POST", "/api/v1/products", body),
    update: (id: string, body: ProductBody) => mutate<Product>("PUT", productPath(id), body),
    remove: (id: string) => mutate<void>("DELETE", productPath(id)),
  },

  /** The public catalog: no Authorization header, so it works for an anonymous visitor. */
  catalog: {
    products: (filters: CatalogFilters = {}) =>
      request<PublicProductList>(`/api/v1/catalog/products${queryOf(filters)}` as keyof paths),
    product: (id: string) => request<PublicProduct>(catalogProductPath(id)),
    summary: () => request<CatalogSummary>("/api/v1/catalog/summary"),
    programs: () => request<PublicProgramList>("/api/v1/catalog/programs"),
  },

  /** The signed-in student's own wallet and ledger; staff routes live under `students`. */
  wallet: {
    get: () => authed<Wallet>("/api/v1/wallet"),
    entries: (filters: WalletEntryFilters = {}) =>
      authed<WalletEntryList>(`/api/v1/wallet/entries${queryOf(filters)}` as keyof paths),
  },

  students: {
    list: (filters: WalletStudentFilters = {}) =>
      authed<WalletStudentList>(`/api/v1/students${queryOf(filters)}` as keyof paths),
    wallet: (id: string) => authed<Wallet>(`/api/v1/students/${id}/wallet` as keyof paths),
    entries: (id: string, filters: WalletEntryFilters = {}) =>
      authed<WalletEntryList>(`/api/v1/students/${id}/wallet/entries${queryOf(filters)}` as keyof paths),
    adjust: (id: string, body: AdjustmentBody) =>
      mutate<AdjustmentResult>("POST", `/api/v1/students/${id}/wallet/adjustments` as keyof paths, body),
    /** Everything the student holds, with the server's answer on whether each is active now. */
    access: (id: string, filters: Pick<AdminUserFilters, "limit" | "offset"> = {}) =>
      authed<StudentAccessList>(`/api/v1/students/${id}/enrollments${queryOf(filters)}` as keyof paths),
    /** Access without an order; the same key with the same body replays instead of granting twice. */
    grant: (id: string, body: GrantAccessBody) =>
      mutate<StudentAccess>("POST", `/api/v1/students/${id}/grants` as keyof paths, body),
  },

  /** Tenant accounts (D02/D14): an Operator reaches students only; deactivation keeps every history link. */
  adminUsers: {
    list: (filters: AdminUserFilters = {}) =>
      authed<AdminUserList>(`/api/v1/admin/users${queryOf(filters)}` as keyof paths),
    create: (body: CreateUserBody) => mutate<AdminUser>("POST", "/api/v1/admin/users", body),
    update: (id: string, body: UpdateUserBody) =>
      mutate<AdminUser>("PUT", `/api/v1/admin/users/${id}` as keyof paths, body),
    deactivate: (id: string, reason: string) =>
      mutate<AdminUser>("POST", `/api/v1/admin/users/${id}/deactivate` as keyof paths, { reason }),
    reactivate: (id: string, reason: string) =>
      mutate<AdminUser>("POST", `/api/v1/admin/users/${id}/reactivate` as keyof paths, { reason }),
  },

  /** The Admin's revenue recap: confirmed orders and approved top-ups, never a settlement. */
  reports: {
    revenue: (filters: RevenueFilters = {}) =>
      authed<RevenueRecap>(`/api/v1/admin/reports/revenue${queryOf(filters)}` as keyof paths),
  },

  /** Checkout and the signed-in student's own orders and access. */
  orders: {
    checkout: (body: CheckoutBody) => mutate<Order>("POST", "/api/v1/orders", body),
    list: (filters: OrderFilters = {}) =>
      authed<OrderList>(`/api/v1/orders${queryOf(filters)}` as keyof paths),
    enrollments: () => authed<EnrollmentList>("/api/v1/enrollments"),
    bankTransfer: () => authed<BankTransfer>("/api/v1/payments/bank-transfer"),
    /** Reading a pending gateway order also asks Midtrans for its state, so this is the page's poll. */
    get: (id: string) => authed<Order>(orderPath(id)),
    /** Abandon an unpaid gateway order; a payment that already succeeded answers 409. */
    cancel: (id: string) => mutate<Order>("POST", `${orderPath(id)}/cancel` as keyof paths),
    /** Resolves when Midtrans is configured; a 503 means the gateway method is not offered. */
    gateway: () => authed<{ provider: "midtrans" }>("/api/v1/payments/gateway"),
  },

  /** Staff review of every order of the tenant. */
  adminOrders: {
    list: (filters: OrderFilters = {}) =>
      authed<OrderList>(`/api/v1/admin/orders${queryOf(filters)}` as keyof paths),
    confirm: (id: string) => mutate<Order>("POST", `${adminOrderPath(id)}/confirm` as keyof paths),
    cancel: (id: string, reason: string) =>
      mutate<Order>("POST", `${adminOrderPath(id)}/cancel` as keyof paths, { reason }),
  },

  /** Staff resolution of a gateway payment held for review (D07): credit the wallet once or mark it refunded. */
  paymentExceptions: {
    credit: (id: string, reason: string) =>
      mutate<PaymentException>("POST", `${exceptionPath(id)}/credit` as keyof paths, { reason }),
    refund: (id: string, reason: string) =>
      mutate<PaymentException>("POST", `${exceptionPath(id)}/refund` as keyof paths, { reason }),
  },

  /** The signed-in student's own manual top-up requests; the list also carries the tenant minimum. */
  topups: {
    create: (body: TopupBody) => mutate<Topup>("POST", "/api/v1/topups", body),
    get: (id: string) => authed<Topup>(topupPath(id)),
    cancel: (id: string) => mutate<Topup>("POST", `${topupPath(id)}/cancel` as keyof paths),
    list: (filters: Pick<TopupFilters, "limit" | "offset"> = {}) =>
      authed<TopupList>(`/api/v1/topups${queryOf(filters)}` as keyof paths),
  },

  /** Staff review of every top-up request of the tenant. */
  adminTopups: {
    list: (filters: TopupFilters = {}) =>
      authed<TopupList>(`/api/v1/admin/topups${queryOf(filters)}` as keyof paths),
    approve: (id: string) => mutate<Topup>("POST", `${adminTopupPath(id)}/approve` as keyof paths),
    reject: (id: string, reason: string) =>
      mutate<Topup>("POST", `${adminTopupPath(id)}/reject` as keyof paths, { reason }),
  },

  /** Kecermatan item packages: Admin and Operator. */
  itemPackages: {
    list: (filters: { type?: ItemPackageType; q?: string } = {}) =>
      authed<ItemPackageList>(`/api/v1/item-packages${queryOf(filters)}` as keyof paths),
    create: (body: CreateItemPackageBody) => mutate<ItemPackage>("POST", "/api/v1/item-packages", body),
    get: (id: string, revision?: number) =>
      authed<ItemPackageDetail>(`${itemPackagePath(id)}${queryOf({ revision })}` as keyof paths),
    rename: (id: string, name: string) => mutate<ItemPackage>("PUT", itemPackagePath(id), { name }),
    remove: (id: string) => mutate<void>("DELETE", itemPackagePath(id)),
    catalog: () => authed<ItemCatalog>("/api/v1/item-packages/catalog"),
    symbolTemplate: (format: "xlsx" | "csv") =>
      authedBlob(`/api/v1/item-packages/symbol-template?format=${format}` as keyof paths),
    preview: (id: string, input: ElementUpload) =>
      uploadElements<ItemElementPreview>(`${itemPackagePath(id)}/elements/preview` as keyof paths, input),
    commit: (id: string, input: ElementUpload) =>
      uploadElements<ItemElementCommit>(`${itemPackagePath(id)}/elements/commit` as keyof paths, input),
    removeElement: (id: string, elementId: string) =>
      mutate<ItemPackage>("DELETE", `${itemPackagePath(id)}/elements/${elementId}` as keyof paths),
    sample: (id: string, body: SampleColumnBody) =>
      mutate<SampleColumn>("POST", `${itemPackagePath(id)}/sample-column` as keyof paths, body),
  },

  /** Kecermatan test builder (Admin and Operator): the frozen generation configuration, never the seed. */
  kecermatan: {
    list: (filters: { program_id?: string; item_type?: KecermatanItemType; q?: string; limit?: number; offset?: number } = {}) =>
      authed<KecermatanTestList>(`/api/v1/kecermatan-tests${queryOf(filters)}` as keyof paths),
    get: (id: string) => authed<KecermatanTest>(kecermatanPath(id)),
    create: (body: KecermatanTestBody) => mutate<KecermatanTest>("POST", "/api/v1/kecermatan-tests", body),
    update: (id: string, body: UpdateKecermatanTestBody) => mutate<KecermatanTest>("PUT", kecermatanPath(id), body),
    remove: (id: string) => mutate<void>("DELETE", kecermatanPath(id)),
    /** Stores nothing; the response carries the answer key, so it is staff-only. */
    preview: (id: string, body: KecermatanPreviewBody = {}) =>
      mutate<KecermatanPreview>("POST", `${kecermatanPath(id)}/preview` as keyof paths, body),
  },

  assets: {
    uploadProof: (file: File) => uploadAsset(file, "payment_proof"),
    uploadQuestionImage: (file: File) => uploadAsset(file, "question_image"),
    url: (id: string) => authed<AssetLink>(`/api/v1/assets/${id}/url` as keyof paths),
    /** The raw bytes, for the browser PDF: the storage bucket has no CORS, so the presigned link cannot be fetched. */
    content: (id: string) => authedBlob(`/api/v1/assets/${id}/content` as keyof paths),
  },

  tryouts: {
    list: (filters: TryoutFilters = {}) =>
      authed<TryoutList>(`/api/v1/tryouts${queryOf(filters)}` as keyof paths),
    get: (id: string) => authed<Tryout>(tryoutPath(id)),
    create: (body: CreateTryoutBody) => mutate<Tryout>("POST", "/api/v1/tryouts", body),
    update: (id: string, body: UpdateTryoutBody) => mutate<Tryout>("PUT", tryoutPath(id), body),
    remove: (id: string) => mutate<void>("DELETE", tryoutPath(id)),
    publish: (id: string) => mutate<Tryout>("POST", `${tryoutPath(id)}/publish` as keyof paths),
    unpublish: (id: string) => mutate<Tryout>("POST", `${tryoutPath(id)}/unpublish` as keyof paths),
    /** Answer-free content for the browser-generated PDF: stored order, frozen versions, labels only. */
    print: (id: string) => authed<TryoutPrint>(`${tryoutPath(id)}/print` as keyof paths),
    /** D10: Admin only, and the one change a locked tryout still accepts. */
    setGrace: (id: string, body: GraceBody) => mutate<Tryout>("PUT", `${tryoutPath(id)}/grace` as keyof paths, body),
  },

  /** The signed-in student's attempts. Every deadline is decided by the server; these calls only report it. */
  runtime: {
    overview: (tryoutId: string) => authed<StudentTryout>(`/api/v1/my/tryouts/${tryoutId}` as keyof paths),
    start: (tryoutId: string) => mutate<TryoutSession>("POST", `/api/v1/my/tryouts/${tryoutId}/sessions` as keyof paths),
    attempts: () => authed<AttemptList>("/api/v1/my/tryout-sessions"),
    session: (id: string) => authed<TryoutSession>(sessionPath(id)),
    result: (id: string) => authed<TryoutResultDetail>(`${sessionPath(id)}/result` as keyof paths),
    /** 409 `explanations_not_released` before the tryout's release time. */
    review: (id: string) => authed<TryoutReview>(`${sessionPath(id)}/review` as keyof paths),
    subtest: (id: string, subtestId: string) =>
      authed<RuntimeSubtest>(`${sessionPath(id)}/subtests/${subtestId}` as keyof paths),
    startSubtest: (id: string, subtestId: string) =>
      mutate<TryoutSession>("POST", `${sessionPath(id)}/subtests/${subtestId}/start` as keyof paths),
    submitSubtest: (id: string, subtestId: string) =>
      mutate<TryoutSession>("POST", `${sessionPath(id)}/subtests/${subtestId}/submit` as keyof paths),
    saveAnswer: (id: string, questionId: string, body: AnswerBody) =>
      mutate<AnswerAck>("PUT", `${sessionPath(id)}/answers/${questionId}` as keyof paths, body),
    /** Best-effort evidence; the server stamps the time. A resend with the same `event_id` adds nothing. */
    reportViolation: (id: string, body: ViolationBody) =>
      mutate<Violation>("POST", `${sessionPath(id)}/violations` as keyof paths, body),
  },

  /**
   * The signed-in student's kecermatan attempts. Timers, credits and scoring are the server's; a 409
   * `kecermatan_no_credit` on `start` is what sends the student to the purchase.
   */
  kecermatanRuntime: {
    tests: () => authed<KecermatanStudentTestList>("/api/v1/my/kecermatan-tests"),
    overview: (testId: string) => authed<KecermatanOverview>(`/api/v1/my/kecermatan-tests/${testId}` as keyof paths),
    start: (testId: string) =>
      mutate<KecermatanSession>("POST", `/api/v1/my/kecermatan-tests/${testId}/sessions` as keyof paths),
    session: (id: string) => authed<KecermatanSession>(`/api/v1/my/kecermatan-sessions/${id}` as keyof paths),
    next: (id: string) =>
      mutate<KecermatanSession>("POST", `/api/v1/my/kecermatan-sessions/${id}/continue` as keyof paths),
    /** `null` skips the soal. Write-once: a different answer for the same soal is 409. */
    answer: (id: string, kolom: number, soal: number, answer: string | null) =>
      mutate<KecermatanAnswerAck>(
        "PUT",
        `/api/v1/my/kecermatan-sessions/${id}/kolom/${kolom}/soal/${soal}` as keyof paths,
        { answer },
      ),
    result: (id: string) => authed<KecermatanResult>(`/api/v1/my/kecermatan-sessions/${id}/result` as keyof paths),
  },

  /** Staff monitoring: tryout sessions in progress, and any session's violation timeline (also after it ended). */
  monitoring: {
    active: (filters: { q?: string; tryout_id?: string; status?: "running" | "between"; limit?: number; offset?: number } = {}) =>
      authed<ActiveSessionList>(`/api/v1/admin/monitoring/sessions${queryOf(filters)}` as keyof paths),
    /** Admin and Operator: adds seconds to the subtest running in this session (D10). */
    extend: (sessionId: string, body: ExtensionBody) =>
      mutate<Extension>("POST", `/api/v1/admin/tryout-sessions/${sessionId}/extensions` as keyof paths, body),
    violations: (sessionId: string) =>
      authed<ViolationTimeline>(`/api/v1/admin/tryout-sessions/${sessionId}/violations` as keyof paths),
  },

  /** Staff results: one row per student and tryout with the current rank, the per-student detail, and the per-tryout leaderboard. */
  results: {
    export: (filters: TryoutExportFilters = {}) => resultWorkbook(`/api/v1/admin/results/export${queryOf(filters)}` as keyof paths),
    list: (filters: StaffResultFilters = {}) =>
      authed<StaffResultStudentList>(`/api/v1/admin/results${queryOf(filters)}` as keyof paths),
    student: (studentId: string, tryoutId: string) =>
      authed<StaffResultStudentDetail>(
        `/api/v1/admin/results/students/${studentId}/tryouts/${tryoutId}` as keyof paths,
      ),
    leaderboard: (tryoutId: string, limit?: number) =>
      authed<Leaderboard>(
        `/api/v1/admin/tryouts/${tryoutId}/leaderboard${queryOf({ limit })}` as keyof paths,
      ),
  },

  /** Completed kecermatan attempts of the tenant: one row per student and test, with the attempts behind `student`. */
  kecermatanResults: {
    export: (filters: KecermatanExportFilters = {}) => resultWorkbook(`/api/v1/admin/kecermatan-results/export${queryOf(filters)}` as keyof paths),
    list: (filters: KecermatanResultFilters = {}) =>
      authed<KecermatanStaffStudentList>(`/api/v1/admin/kecermatan-results${queryOf(filters)}` as keyof paths),
    student: (studentId: string, testId: string) =>
      authed<KecermatanStaffStudentDetail>(kecermatanStudentPath(studentId, testId)),
    /** One attempt with its per-kolom counts. */
    get: (id: string) =>
      authed<KecermatanStaffResultDetail>(`/api/v1/admin/kecermatan-results/${id}` as keyof paths),
  },

  /** Marketing content: `published` is public, the rest is the Admin workbench (draft, save, publish, history). */
  website: {
    published: () => request<PublishedWebsite>("/api/v1/website"),
    workbench: () => authed<WebsiteWorkbench>("/api/v1/admin/website"),
    save: (body: SaveWebsiteBody) => mutate<WebsiteWorkbench>("PUT", "/api/v1/admin/website", body),
    publish: (body: PublishWebsiteBody) =>
      mutate<WebsitePublication>("POST", "/api/v1/admin/website/publish", body),
    history: (filters: WebsiteHistoryFilters = {}) =>
      authed<WebsitePublicationList>(`/api/v1/admin/website/history${queryOf(filters)}` as keyof paths),
  },

  /** D04: the scoring weights new attempts freeze. Admin only. */
  settings: {
    get: () => authed<Settings>("/api/v1/admin/settings"),
    update: (body: Settings) => mutate<Settings>("PUT", "/api/v1/admin/settings", body),
  },
};
