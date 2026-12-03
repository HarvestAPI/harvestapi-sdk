import { ApiItemResponse, ApiListResponse, ApiPagination } from '../types';

export type OnPageFetchedCallbackRes = { doneAll?: boolean; donePages?: boolean; retryPage?: boolean };

export type ListingScraperConfig<TItemShot, TItemDetails> = {
  outputType?: 'json' | 'sqlite' | 'callback';
  outputDir?: string;
  filename?: string;
  /**
   * Table name for SQLite output.
   */
  tableName?: string;
  /**
   * Whether to make an additional request for each item details.
   * @default true
   */
  scrapeDetails?: boolean;

  /**
   * Whether to keep scraping further pages if all items on the current page were skipped.
   * @default false
   */
  keepScrapingIfAllSkippedOnPage?: boolean;

  onItemScraped?: (
    args: {
      pagination: ApiPagination | null;
      item: TItemShot | TItemDetails;
      logger: Required<ScraperOptions>['logger'];
    } & Partial<ApiItemResponse<TItemShot | TItemDetails>>,
  ) => any;
  onFirstPageFetched?: (args: { data: ApiListResponse<TItemShot> | null }) => any;
  onPageFetched?: (args: {
    page: number;
    data: ApiListResponse<TItemShot> | null;
  }) => Promise<OnPageFetchedCallbackRes | void> | OnPageFetchedCallbackRes | void;
  overrideConcurrency?: number;
  overridePageConcurrency?: number;
  maxItems?: number;
  disableLog?: boolean;
  disableErrorLog?: boolean;
  optionsOverride?: Partial<ListingScraperOptions<TItemShot, TItemDetails>>;
  disableLogTimestamps?: boolean;
  onLog?: (args: { args: any[] }) => undefined | { skip: boolean; overrideArgs?: any[] };
  sessionId?: string;
  addListingHeaders?: Record<string, string>;
  addItemHeaders?: Record<string, string>;
  takePages?: number;
  startPage?: number;
  getFetchListParams?: (args: {
    page: number;
    pagination: ApiPagination | null;
  }) => Record<string, any>;
};

export type ItemDetailsExtendedProperties = {
  skipResult?: boolean;
  skipCount?: boolean;
  done?: boolean;
  keepScrapingIfAllSkippedOnPage?: boolean;
};

export type ListingScraperOptions<TItemShot, TItemDetails> = ListingScraperConfig<
  TItemShot,
  TItemDetails
> & {
  fetchList: (args: {
    page: number;
    paginationToken?: string | null;
    sessionId?: string;
    addHeaders?: Record<string, string>;
  }) => Promise<ApiListResponse<TItemShot>>;
  fetchItem: (args: {
    item: TItemShot;
    sessionId?: string;
    addHeaders?: Record<string, string>;
  }) => Promise<(ApiItemResponse<TItemDetails> | ItemDetailsExtendedProperties) | null> | null;
  maxPageNumber: number;
  entityName: string;
  warnPageLimit?: boolean;
};

export type ScraperOptions = {
  apiKey: string;
  baseUrl?: string;
  addHeaders?: Record<string, string>;
  /**
   * How long a request may take, in milliseconds, before it fails with status 504 and the error
   * `Request timed out after N seconds`. The default is 5 minutes: the API answers every request
   * within that time.
   */
  requestTimeoutMs?: number;
  logger?: {
    log: (...args: any[]) => void;
    error: (...args: any[]) => void;
  };
};
