import crypto from 'crypto';
import { BaseScraper, ScraperOptions } from '../base';
import { ListingScraper } from '../base/listing.scraper';
import { ApiItemResponse, ApiListResponse } from '../types';
import {
  BaseFetchParams,
  Company,
  CompanyPeopleStats,
  CompanyShort,
  GetCompanyPostsParams,
  GetLinkedinAdParams,
  GetLinkedinCompanyParams,
  GetLinkedinCompanyPeopleStats,
  GetLinkedinEventParams,
  GetLinkedinJobParams,
  GetLinkedinPostCommentParams,
  GetLinkedinPostCommentReactionsParams,
  GetLinkedinPostCommentRepliesParams,
  GetLinkedinPostCommentsParams,
  GetLinkedinPostParams,
  GetLinkedinPostReactionsParams,
  GetLinkedinProfileByEmailParams,
  GetLinkedinProfileCommentsParams,
  GetLinkedInProfileParams,
  GetLinkedinProfileReactionsParams,
  GetLinkedinSalesNavigatorAccount,
  GetProfilePostsParams,
  Job,
  JobShort,
  JobShortV2,
  LinkedInAd,
  LinkedinAdShort,
  LinkedinEvent,
  LinkedinEventShort,
  LinkedinTypeaheadSuggestion,
  PostComment,
  PostReaction,
  PostShort,
  Profile,
  ProfileReaction,
  ProfileServiceShort,
  ProfileShort,
  ScrapeLinkedinCompaniesParams,
  ScrapeLinkedinJobsParams,
  ScrapeLinkedinJobsV2Params,
  ScrapeLinkedinPostCommentRepliesParams,
  ScrapeLinkedinPostCommentsParams,
  ScrapeLinkedinPostReactionsParams,
  ScrapeLinkedinPostsParams,
  ScrapeLinkedinProfileCommentsParams,
  ScrapeLinkedinProfileReactionsParams,
  ScrapeLinkedinProfilesParams,
  ScrapeLinkedinSalesNavLeadsParams,
  ScrapeLinkedinServicesParams,
  SearchLinkedinAdsParams,
  SearchLinkedinCompaniesParams,
  SearchLinkedinEventsParams,
  SearchLinkedinJobsParams,
  SearchLinkedinJobsV2Params,
  SearchLinkedinPostsParams,
  SearchLinkedinTypeaheadParams,
  SearchLinkedInProfilesParams,
  SearchLinkedInSalesNavAccountParams,
  SearchLinkedInSalesNavLeadsParams,
  SearchLinkedinServicesParams,
} from './types';

export class LinkedinScraper {
  private scraper: BaseScraper;

  /** @internal */
  constructor(private options: ScraperOptions) {
    this.scraper = new BaseScraper(options);
  }

  async getProfile(
    params: BaseFetchParams & GetLinkedInProfileParams,
  ): Promise<ApiItemResponse<Profile>> {
    return this.scraper.fetchApi({ path: 'linkedin/profile', params });
  }

  async getProfileId(
    params: BaseFetchParams & {
      url?: string;
      publicIdentifier?: string;
    },
  ): Promise<ApiItemResponse<{ id: string }>> {
    return this.scraper.fetchApi({ path: 'linkedin/profile-id', params });
  }

  /**
   * Finds the LinkedIn profile of the person behind a work email address by a live search, and
   * returns it as the main profile (as `getProfile` with `main: true`). A best-effort match: its
   * accuracy is not guaranteed.
   */
  async getProfileByEmail(
    params: BaseFetchParams & GetLinkedinProfileByEmailParams,
  ): Promise<ApiItemResponse<Profile>> {
    return this.scraper.fetchApi({ path: 'linkedin/profile-by-email', params });
  }

  /** @internal */
  async searchProfileEmail({
    profile,
    ...params
  }: BaseFetchParams & { profile: Partial<Profile> }): Promise<
    ApiItemResponse<{ email?: string }>
  > {
    return this.scraper.fetchApi({
      path: 'linkedin/email-search-by-profile',
      params,
      method: 'POST',
      body: {
        profile,
      },
    });
  }

  async searchProfiles(
    params: BaseFetchParams & SearchLinkedInProfilesParams,
  ): Promise<ApiListResponse<ProfileShort>> {
    return this.scraper.fetchApi({ path: 'linkedin/profile-search', params });
  }

  async getCompany(
    params: BaseFetchParams & GetLinkedinCompanyParams,
  ): Promise<ApiItemResponse<Company>> {
    return this.scraper.fetchApi({ path: 'linkedin/company', params });
  }

  async searchCompanies(
    params: BaseFetchParams & SearchLinkedinCompaniesParams,
  ): Promise<ApiListResponse<CompanyShort>> {
    return this.scraper.fetchApi({ path: 'linkedin/company-search', params });
  }

  async getCompanyPeopleStats(
    params: BaseFetchParams & GetLinkedinCompanyPeopleStats,
  ): Promise<ApiListResponse<CompanyPeopleStats>> {
    return this.scraper.fetchApi({ path: 'linkedin/company-people-stats', params });
  }

  async getJob(params: BaseFetchParams & GetLinkedinJobParams): Promise<ApiItemResponse<Job>> {
    const results = await this.scraper.fetchApi({ path: 'linkedin/job', params });
    return results;
  }

  async searchJobs(
    params: BaseFetchParams & SearchLinkedinJobsParams,
  ): Promise<ApiListResponse<JobShort>> {
    const results = await this.scraper.fetchApi({ path: 'linkedin/job-search', params });
    return results;
  }

  /**
   * Searches jobs on LinkedIn's semantic job search, the search LinkedIn now runs (it matches
   * keywords by meaning) and the one whose filters it applies: workplace type, employment type,
   * experience level, date posted, company, Easy Apply, under 10 applicants. 25 jobs a page, as
   * the results list shows them (the posting time as text, e.g. "3 weeks ago", no company page:
   * `getJob` has both). A location is required. LinkedIn gives no count: `pagination.totalPages`
   * is 0, `pagination.hasNextPage` says whether there are more, and a page with fewer than 25
   * jobs is the last.
   */
  async searchJobsV2(
    params: BaseFetchParams & SearchLinkedinJobsV2Params,
  ): Promise<ApiListResponse<JobShortV2>> {
    return this.scraper.fetchApi({ path: 'linkedin/job-search-v2', params });
  }

  async searchPosts(
    params: BaseFetchParams & SearchLinkedinPostsParams,
  ): Promise<ApiListResponse<PostShort>> {
    return this.scraper.fetchApi({ path: 'linkedin/post-search', params });
  }

  async getProfilePosts(
    params: BaseFetchParams & GetProfilePostsParams,
  ): Promise<ApiListResponse<PostShort>> {
    return this.scraper.fetchApi({ path: 'linkedin/profile-posts', params });
  }

  async getCompanyPosts(
    params: BaseFetchParams & GetCompanyPostsParams,
  ): Promise<ApiListResponse<PostShort>> {
    return this.scraper.fetchApi({ path: 'linkedin/company-posts', params });
  }

  async getPost(
    params: BaseFetchParams & GetLinkedinPostParams,
  ): Promise<ApiItemResponse<PostShort>> {
    return this.scraper.fetchApi({ path: 'linkedin/post', params });
  }

  async getSinglePostComment(
    params: BaseFetchParams & GetLinkedinPostCommentParams,
  ): Promise<ApiItemResponse<PostComment>> {
    return this.scraper.fetchApi({ path: 'linkedin/post-comment', params });
  }

  async getPostReactions(
    params: BaseFetchParams & GetLinkedinPostReactionsParams,
  ): Promise<ApiListResponse<PostReaction>> {
    return this.scraper.fetchApi({ path: 'linkedin/post-reactions', params });
  }

  async getPostComments(
    params: BaseFetchParams & GetLinkedinPostCommentsParams,
  ): Promise<ApiListResponse<PostComment>> {
    return this.scraper.fetchApi({ path: 'linkedin/post-comments', params });
  }

  async getPostCommentReplies(
    params: BaseFetchParams & GetLinkedinPostCommentRepliesParams,
  ): Promise<ApiListResponse<PostComment>> {
    return this.scraper.fetchApi({ path: 'linkedin/post-comment-replies', params });
  }

  async getCommentReactions(
    params: BaseFetchParams & GetLinkedinPostCommentReactionsParams,
  ): Promise<ApiListResponse<PostReaction>> {
    return this.scraper.fetchApi({ path: 'linkedin/comment-reactions', params });
  }

  async getProfileComments(
    params: BaseFetchParams & GetLinkedinProfileCommentsParams,
  ): Promise<ApiListResponse<PostComment>> {
    return this.scraper.fetchApi({ path: 'linkedin/profile-comments', params });
  }

  async getProfileReactions(
    params: BaseFetchParams & GetLinkedinProfileReactionsParams,
  ): Promise<ApiListResponse<ProfileReaction>> {
    return this.scraper.fetchApi({ path: 'linkedin/profile-reactions', params });
  }

  async scrapeJobs({ query, ...options }: ScrapeLinkedinJobsParams) {
    return new ListingScraper<JobShort, Job>({
      fetchList: (listParams) => this.searchJobs({ ...query, ...listParams }),
      fetchItem: async ({ item, ...rest }) =>
        item?.id ? this.getJob({ jobId: item.id, ...rest }) : { skipResult: true },
      scrapeDetails: true,
      entityName: 'jobs',
      sessionId: crypto.randomUUID(),
      ...options,
      maxPageNumber: 40,
    }).scrapeStart();
  }

  /**
   * Scrapes the jobs of `searchJobsV2` with their details (`getJob`). The search gives no count,
   * so pages are scraped until one comes back empty.
   */
  async scrapeJobsV2({ query, ...options }: ScrapeLinkedinJobsV2Params) {
    return new ListingScraper<JobShortV2, Job>({
      fetchList: (listParams) => this.searchJobsV2({ ...query, ...listParams }),
      fetchItem: async ({ item, ...rest }) =>
        item?.id ? this.getJob({ jobId: item.id, ...rest }) : { skipResult: true },
      scrapeDetails: true,
      entityName: 'jobs',
      sessionId: crypto.randomUUID(),
      ...options,
      maxPageNumber: 40,
    }).scrapeStart();
  }

  async scrapeCompanies({ query, ...options }: ScrapeLinkedinCompaniesParams) {
    return new ListingScraper<CompanyShort, Company>({
      fetchList: (listParams) => this.searchCompanies({ ...query, ...listParams }),
      fetchItem: async ({ item, ...rest }) =>
        item?.universalName
          ? this.getCompany({
              universalName: item.universalName,
              scrapePeopleTab: options?.scrapePeopleTab,
              ...rest,
            })
          : { skipResult: true },
      scrapeDetails: true,
      entityName: 'companies',
      sessionId: crypto.randomUUID(),
      ...options,
      maxPageNumber: 100,
    }).scrapeStart();
  }

  async scrapeProfiles({ query, findEmail, ...options }: ScrapeLinkedinProfilesParams) {
    return new ListingScraper<ProfileShort, Profile>({
      fetchList: (listParams) => this.searchProfiles({ ...query, ...listParams }),
      fetchItem: async ({ item, ...rest }) =>
        item?.publicIdentifier
          ? this.getProfile({ publicIdentifier: item.publicIdentifier, findEmail, ...rest })
          : { skipResult: true },
      scrapeDetails: true,
      entityName: 'profiles',
      sessionId: crypto.randomUUID(),
      ...options,
      maxPageNumber: 100,
    }).scrapeStart();
  }

  async scrapePosts({ query, ...options }: ScrapeLinkedinPostsParams) {
    return new ListingScraper<PostShort, PostShort>({
      fetchList: (listParams) => this.searchPosts({ ...query, ...listParams }),
      fetchItem: async ({ item }) =>
        item?.id
          ? ({ entityId: item?.id, element: item } as ApiItemResponse<PostShort>)
          : { skipResult: true },
      scrapeDetails: false,
      entityName: 'posts',
      sessionId: crypto.randomUUID(),
      ...options,
      maxPageNumber: 100,
    }).scrapeStart();
  }

  async scrapePostReactions({ query, ...options }: ScrapeLinkedinPostReactionsParams) {
    return new ListingScraper<PostReaction, PostReaction>({
      fetchList: (listParams) => this.getPostReactions({ ...query, ...listParams }),
      fetchItem: async ({ item }) =>
        item?.id
          ? ({ entityId: item?.id, element: item } as ApiItemResponse<PostReaction>)
          : { skipResult: true },
      scrapeDetails: false,
      entityName: 'post-reactions',
      ...options,
      maxPageNumber: 100,
    }).scrapeStart();
  }

  async scrapePostComments({ query, ...options }: ScrapeLinkedinPostCommentsParams) {
    return new ListingScraper<PostComment, PostComment>({
      fetchList: (fetchArgs) => this.getPostComments({ ...query, ...fetchArgs }),
      fetchItem: async ({ item }) =>
        item?.id
          ? ({ entityId: item?.id, element: item } as ApiItemResponse<PostComment>)
          : { skipResult: true },
      scrapeDetails: false,
      entityName: 'post-comments',
      ...options,
      maxPageNumber: 100,
    }).scrapeStart();
  }

  async scrapePostCommentReplies({ query, ...options }: ScrapeLinkedinPostCommentRepliesParams) {
    return new ListingScraper<PostComment, PostComment>({
      fetchList: (fetchArgs) => this.getPostCommentReplies({ ...query, ...fetchArgs }),
      fetchItem: async ({ item }) =>
        item?.id
          ? ({ entityId: item?.id, element: item } as ApiItemResponse<PostComment>)
          : { skipResult: true },
      scrapeDetails: false,
      entityName: 'post-comment-reply',
      ...options,
      maxPageNumber: 100,
    }).scrapeStart();
  }

  async scrapeProfileComments({ query, ...options }: ScrapeLinkedinProfileCommentsParams) {
    return new ListingScraper<PostComment, PostComment>({
      fetchList: (fetchArgs) => this.getProfileComments({ ...query, ...fetchArgs }),
      fetchItem: async ({ item }) =>
        item?.id
          ? ({ entityId: item?.id, element: item } as ApiItemResponse<PostComment>)
          : { skipResult: true },
      scrapeDetails: false,
      entityName: 'profile-comments',
      ...options,
      maxPageNumber: 100,
    }).scrapeStart();
  }

  async scrapeProfileReactions({ query, ...options }: ScrapeLinkedinProfileReactionsParams) {
    return new ListingScraper<ProfileReaction, ProfileReaction>({
      fetchList: (fetchArgs) => {
        return this.getProfileReactions({ ...query, ...fetchArgs });
      },
      fetchItem: async ({ item }) =>
        item?.id
          ? ({ entityId: item?.id, element: item } as ApiItemResponse<ProfileReaction>)
          : { skipResult: true },
      scrapeDetails: false,
      entityName: 'profile-reactions',
      ...options,
      maxPageNumber: 100,
    }).scrapeStart();
  }

  async searchSalesNavigatorLeads(
    params: BaseFetchParams & SearchLinkedInSalesNavLeadsParams,
  ): Promise<ApiListResponse<ProfileShort>> {
    return this.scraper.fetchApi({ path: 'linkedin-sales-nav/lead-search', params });
  }

  async scrapeSalesNavigatorLeads({
    query,
    findEmail,
    ...options
  }: ScrapeLinkedinSalesNavLeadsParams) {
    return new ListingScraper<ProfileShort, Profile>({
      fetchList: (listParams) => this.searchSalesNavigatorLeads({ ...query, ...listParams }),
      fetchItem: async ({ item, ...rest }) => {
        return item?.id
          ? this.getProfile({ profileId: item.id, findEmail, ...rest })
          : { skipResult: true };
      },
      getFetchListParams: () => ({}),
      scrapeDetails: true,
      entityName: 'profiles',
      warnPageLimit: true,
      sessionId: crypto.randomUUID(),
      ...options,
      maxPageNumber: 100,
    }).scrapeStart();
  }

  async searchSalesNavigatorAccounts(
    params: BaseFetchParams & SearchLinkedInSalesNavAccountParams,
  ): Promise<ApiListResponse<ProfileShort>> {
    return this.scraper.fetchApi({ path: 'linkedin-sales-nav/account-search', params });
  }

  async getSalesNavigatorAccount(
    params: BaseFetchParams & GetLinkedinSalesNavigatorAccount,
  ): Promise<ApiListResponse<any>> {
    return this.scraper.fetchApi({ path: 'linkedin/account-insights', params });
  }

  async getGroup(
    params: BaseFetchParams & { groupId?: string; url?: string },
  ): Promise<ApiItemResponse<{ name: string; url: string }>> {
    return this.scraper.fetchApi({ path: 'linkedin/group', params });
  }

  async searchGroups(
    params: BaseFetchParams & { search: string; page?: number },
  ): Promise<ApiListResponse<{ name: string; url: string }>> {
    return this.scraper.fetchApi({ path: 'linkedin/group-search', params });
  }

  /**
   * Searches LinkedIn events by keywords, 50 events a page (a page can hold a few more). A
   * search can be paged only so far: `pagination.totalElements` may count more events than the
   * pages reach, and a page past the last event comes back empty.
   */
  async searchEvents(
    params: BaseFetchParams & SearchLinkedinEventsParams,
  ): Promise<ApiListResponse<LinkedinEventShort>> {
    return this.scraper.fetchApi({ path: 'linkedin/event-search', params });
  }

  /**
   * Gets a LinkedIn event by its URL or ID: its description, exact start and end, place,
   * organizer, speakers and the post that announces it. For an event that does not exist the
   * response has status 404 and the error "Event not found".
   */
  async getEvent(
    params: BaseFetchParams & GetLinkedinEventParams,
  ): Promise<ApiItemResponse<LinkedinEvent>> {
    return this.scraper.fetchApi({ path: 'linkedin/event', params });
  }

  /**
   * Gets the suggestions LinkedIn's search bar gives for a text: companies, schools, members and
   * suggested searches, usually up to 8, in LinkedIn's order, with names in lower case. With
   * `type`, the suggestions of companies, schools or profiles only: 100 a page and up to 20 pages;
   * a page with fewer than 100 suggestions is the last.
   */
  async searchTypeahead(
    params: BaseFetchParams & SearchLinkedinTypeaheadParams,
  ): Promise<ApiListResponse<LinkedinTypeaheadSuggestion>> {
    return this.scraper.fetchApi({ path: 'linkedin/typeahead-search', params });
  }

  async searchServices(
    params: BaseFetchParams & SearchLinkedinServicesParams,
  ): Promise<ApiListResponse<ProfileServiceShort>> {
    return this.scraper.fetchApi({ path: 'linkedin/service-search', params });
  }

  async scrapeServices({ query, findEmail, ...options }: ScrapeLinkedinServicesParams) {
    return new ListingScraper<ProfileServiceShort, ProfileServiceShort & Profile>({
      fetchList: (listParams) => this.searchServices({ ...query, ...listParams }),
      fetchItem: async ({ item }) => {
        const profileResult = await this.getProfile({ url: item.linkedinProfileUrl, findEmail });
        profileResult.element = {
          ...item,
          ...profileResult.element,
        };
        return profileResult as ApiItemResponse<ProfileServiceShort & Profile>;
      },
      scrapeDetails: true,
      entityName: 'services',
      sessionId: crypto.randomUUID(),
      ...options,
      maxPageNumber: 100,
    }).scrapeStart();
  }

  async searchAds(
    params: BaseFetchParams & SearchLinkedinAdsParams,
  ): Promise<ApiListResponse<LinkedinAdShort>> {
    return this.scraper.fetchApi({ path: 'linkedin/ad-search', params });
  }

  async getAd(params: BaseFetchParams & GetLinkedinAdParams): Promise<ApiItemResponse<LinkedInAd>> {
    return this.scraper.fetchApi({ path: 'linkedin/ad', params });
  }

  async sendConnection(
    params: BaseFetchParams & { profile: string },
  ): Promise<ApiListResponse<any>> {
    return this.scraper.fetchApi({ path: 'linkedin/send-connection', params, method: 'POST' });
  }

  async getMyReceivedConnections(params: BaseFetchParams): Promise<ApiItemResponse<any>> {
    return this.scraper.fetchApi({ path: 'linkedin/received-connections', params });
  }

  async getMySentConnections(params: BaseFetchParams): Promise<ApiListResponse<any>> {
    return this.scraper.fetchApi({ path: 'linkedin/sent-connections', params });
  }

  async acceptMyConnectionInvitation(
    params: BaseFetchParams & {
      invitationId?: string;
      sharedSecret?: string;
    },
  ): Promise<ApiListResponse<any>> {
    return this.scraper.fetchApi({
      path: 'linkedin/accept-connection',
      params,
      method: 'POST',
    });
  }

  async getMyProfile(params: BaseFetchParams): Promise<ApiItemResponse<Profile>> {
    return this.scraper.fetchApi({ path: 'linkedin/my-profile', params });
  }

  async sendMessage(
    params: BaseFetchParams & {
      recipientProfile: string;
      message: string;
    },
  ): Promise<ApiListResponse<any>> {
    return this.scraper.fetchApi({ path: 'linkedin/send-message', params, method: 'POST' });
  }

  async follow(
    params: BaseFetchParams & {
      targetUrl: string;
    },
  ): Promise<ApiListResponse<any>> {
    return this.scraper.fetchApi({ path: 'linkedin/follow', params, method: 'POST' });
  }

  /** @internal */
  async test(params?: Record<string, any>) {
    return this.scraper.fetchApi({ path: 'linkedin/test', params });
  }
}
