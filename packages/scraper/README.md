# HarvestAPI scraping tools

HarvestAPI provides LinkedIn data scraping tools for real-time, high-performance scraping at a low cost.  
API allows to search for Linkedin `jobs`, `companies`, `profiles`, and `posts` using a wide range of filters.

## Installation

```bash
npm install @harvestapi/scraper
```

## Usage examples

### Search for specific items.

To search for specific items, such as job listings, you can use the searchJobs method. Below is an example of how to search for job listings and retrieve details for a specific job:

```JavaScript
import { createLinkedinScraper } from '@harvestapi/scraper';

// Initialize the scraper with your API key
const scraper = createLinkedinScraper({
  apiKey: 'your-api-key', // Replace with your HarvestAPI key. Obtain it at https://harvest-api.com/admin/api-keys
});

(async () => {
  const jobs = await scraper.searchJobs({
    search: 'software engineer', // Job title to search for
    location: 'California', // Location filter
    page: 1,  // Page number to retrieve
  });
  console.log(`jobs`, JSON.stringify(jobs, null, 2));

  const jobDetails = await scraper.getJob({
    jobId: jobs.elements[0].id, // Use the job ID from the search results
  });
  console.log(`jobDetails`, JSON.stringify(jobDetails, null, 2));
})();
```

### Scraping All Search Pages and Saving Data

The scrape methods allows you to scrape all pages of search results and save the data either to a SQLite database or a JSON file. This method automatically handles pagination and will scrape all available pages based on the `totalPages` metadata.
After fetching a page, the scraper will also make a separate request per each item, to fetch its details (default behavior).

1. Optionally install SQLite (if you want to save data to SQLite):

```bash
npm i sqlite sqlite3
```

2. Use the `scrapeJobs`, `scrapeCompanies`, `scrapeProfiles`, or `scrapePosts` methods to scrape data and save it to a SQLite database or JSON file.

```JavaScript
await scraper.scrapeProfiles({
  query: {
    search: 'Mark',
    companyId: '1441', // Google company id.
    location: 'US',
  },
  outputType: 'sqlite',
});
```

If you you want make requests to only fetch search pages, without fetching item details, you can pass `scrapeDetails: false` option to the scrape method. For example `scrapeJobs` will not fetch job descriptions in this case, but you will get job title, links and some other basic info (check JobShort below).

After the scraping process is complete, you can view the data using any SQLite database browser. The data will be saved in a file located at `./output/{timestamp}_profiles_{id}.{sqlite|json}`.

## API Reference

For more detailed information on the available methods and their parameters, check the API reference below


### createLinkedinScraper()

> **createLinkedinScraper**(`options`): [`LinkedinScraper`](#linkedinscraper)

#### Parameters

##### options

[`ScraperOptions`](#scraperoptions)

#### Returns

[`LinkedinScraper`](#linkedinscraper)

***

### createConcurrentQueues()

> **createConcurrentQueues**\<`TArgs`, `TRes`\>(`concurrency`, `fn`, `opts`?): `AsyncFunction`\<`TArgs`, `TRes`\>

#### Type Parameters

• **TArgs** *extends* `any`[] = `any`[]

• **TRes** = `any`

#### Parameters

##### concurrency

`number`

##### fn

`AsyncFunction`\<`TArgs`, `TRes`\>

##### opts?

[`CreateConcurrentQueuesOptions`](#createconcurrentqueuesoptions)

#### Returns

`AsyncFunction`\<`TArgs`, `TRes`\>

***

### createConcurrentQueuesPerKey()

> **createConcurrentQueuesPerKey**\<`TArgs`, `TRes`\>(`keyGetter`, `queuesNumber`, `fn`, `opts`?): `AsyncFunction`\<`TArgs`, `TRes`\>

#### Type Parameters

• **TArgs** *extends* `any`[]

• **TRes** = `any`

#### Parameters

##### keyGetter

(...`args`) => `string`

##### queuesNumber

`number`

##### fn

`AsyncFunction`\<`TArgs`, `TRes`\>

##### opts?

[`CreateConcurrentQueuesOptions`](#createconcurrentqueuesoptions)

#### Returns

`AsyncFunction`\<`TArgs`, `TRes`\>

## Classes

### LinkedinScraper

#### Methods

##### getProfile()

> **getProfile**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`Profile`](#profile-4)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedInProfileParams`](#getlinkedinprofileparams)

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`Profile`](#profile-4)\>\>

##### getProfileId()

> **getProfileId**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<\{ `id`: `string`; \}\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & `object`

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<\{ `id`: `string`; \}\>\>

##### getProfileByEmail()

> **getProfileByEmail**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`Profile`](#profile-4)\>\>

Finds the LinkedIn profile of the person behind a work email address by a live search, and
returns it as the main profile (as `getProfile` with `main: true`). A best-effort match: its
accuracy is not guaranteed.

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinProfileByEmailParams`](#getlinkedinprofilebyemailparams)

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`Profile`](#profile-4)\>\>

##### searchProfiles()

> **searchProfiles**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`ProfileShort`](#profileshort)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`SearchLinkedInProfilesParams`](#searchlinkedinprofilesparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`ProfileShort`](#profileshort)\>\>

##### getCompany()

> **getCompany**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`Company`](#company-6)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinCompanyParams`](#getlinkedincompanyparams)

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`Company`](#company-6)\>\>

##### searchCompanies()

> **searchCompanies**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`CompanyShort`](#companyshort)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`SearchLinkedinCompaniesParams`](#searchlinkedincompaniesparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`CompanyShort`](#companyshort)\>\>

##### getCompanyPeopleStats()

> **getCompanyPeopleStats**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`CompanyPeopleStats`](#companypeoplestats)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinCompanyPeopleStats`](#getlinkedincompanypeoplestats)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`CompanyPeopleStats`](#companypeoplestats)\>\>

##### getJob()

> **getJob**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`Job`](#job)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinJobParams`](#getlinkedinjobparams)

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`Job`](#job)\>\>

##### searchJobs()

> **searchJobs**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`JobShort`](#jobshort)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`SearchLinkedinJobsParams`](#searchlinkedinjobsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`JobShort`](#jobshort)\>\>

##### searchJobsV2()

> **searchJobsV2**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`JobShortV2`](#jobshortv2)\>\>

Searches jobs on LinkedIn's semantic job search, the search LinkedIn now runs (it matches
keywords by meaning) and the one whose filters it applies: workplace type, employment type,
experience level, date posted, company, Easy Apply, under 10 applicants. 25 jobs a page, as
the results list shows them (the posting time as text, e.g. "3 weeks ago", no company page:
`getJob` has both). A location is required. LinkedIn gives no count: `pagination.totalPages`
is 0, `pagination.hasNextPage` says whether there are more, and a page with fewer than 25
jobs is the last.

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`SearchLinkedinJobsV2Params`](#searchlinkedinjobsv2params)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`JobShortV2`](#jobshortv2)\>\>

##### searchPosts()

> **searchPosts**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostShort`](#postshort)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`SearchLinkedinPostsParams`](#searchlinkedinpostsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostShort`](#postshort)\>\>

##### getProfilePosts()

> **getProfilePosts**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostShort`](#postshort)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetProfilePostsParams`](#getprofilepostsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostShort`](#postshort)\>\>

##### getCompanyPosts()

> **getCompanyPosts**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostShort`](#postshort)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetCompanyPostsParams`](#getcompanypostsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostShort`](#postshort)\>\>

##### getPost()

> **getPost**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`PostShort`](#postshort)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinPostParams`](#getlinkedinpostparams)

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`PostShort`](#postshort)\>\>

##### getSinglePostComment()

> **getSinglePostComment**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`PostComment`](#postcomment)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinPostCommentParams`](#getlinkedinpostcommentparams)

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`PostComment`](#postcomment)\>\>

##### getPostReactions()

> **getPostReactions**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostReaction`](#postreaction)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinPostReactionsParams`](#getlinkedinpostreactionsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostReaction`](#postreaction)\>\>

##### getPostComments()

> **getPostComments**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostComment`](#postcomment)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinPostCommentsParams`](#getlinkedinpostcommentsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostComment`](#postcomment)\>\>

##### getPostCommentReplies()

> **getPostCommentReplies**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostComment`](#postcomment)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinPostCommentRepliesParams`](#getlinkedinpostcommentrepliesparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostComment`](#postcomment)\>\>

##### getCommentReactions()

> **getCommentReactions**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostReaction`](#postreaction)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinPostCommentReactionsParams`](#getlinkedinpostcommentreactionsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostReaction`](#postreaction)\>\>

##### getProfileComments()

> **getProfileComments**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostComment`](#postcomment)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinProfileCommentsParams`](#getlinkedinprofilecommentsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`PostComment`](#postcomment)\>\>

##### getProfileReactions()

> **getProfileReactions**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`ProfileReaction`](#profilereaction)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinProfileReactionsParams`](#getlinkedinprofilereactionsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`ProfileReaction`](#profilereaction)\>\>

##### scrapeJobs()

> **scrapeJobs**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinJobsParams`](#scrapelinkedinjobsparams)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### scrapeJobsV2()

> **scrapeJobsV2**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

Scrapes the jobs of `searchJobsV2` with their details (`getJob`). The search gives no count,
so pages are scraped until one comes back empty.

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinJobsV2Params`](#scrapelinkedinjobsv2params)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### scrapeCompanies()

> **scrapeCompanies**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinCompaniesParams`](#scrapelinkedincompaniesparams)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### scrapeProfiles()

> **scrapeProfiles**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinProfilesParams`](#scrapelinkedinprofilesparams)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### scrapePosts()

> **scrapePosts**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinPostsParams`](#scrapelinkedinpostsparams)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### scrapePostReactions()

> **scrapePostReactions**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinPostReactionsParams`](#scrapelinkedinpostreactionsparams)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### scrapePostComments()

> **scrapePostComments**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinPostCommentsParams`](#scrapelinkedinpostcommentsparams)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### scrapePostCommentReplies()

> **scrapePostCommentReplies**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinPostCommentRepliesParams`](#scrapelinkedinpostcommentrepliesparams)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### scrapeProfileComments()

> **scrapeProfileComments**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinProfileCommentsParams`](#scrapelinkedinprofilecommentsparams)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### scrapeProfileReactions()

> **scrapeProfileReactions**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinProfileReactionsParams`](#scrapelinkedinprofilereactionsparams)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### searchSalesNavigatorLeads()

> **searchSalesNavigatorLeads**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`ProfileShort`](#profileshort)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`SearchLinkedInSalesNavLeadsParams`](#searchlinkedinsalesnavleadsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`ProfileShort`](#profileshort)\>\>

##### scrapeSalesNavigatorLeads()

> **scrapeSalesNavigatorLeads**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinSalesNavLeadsParams`](#scrapelinkedinsalesnavleadsparams)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### searchSalesNavigatorAccounts()

> **searchSalesNavigatorAccounts**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`ProfileShort`](#profileshort)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`SearchLinkedInSalesNavAccountParams`](#searchlinkedinsalesnavaccountparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`ProfileShort`](#profileshort)\>\>

##### getSalesNavigatorAccount()

> **getSalesNavigatorAccount**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinSalesNavigatorAccount`](#getlinkedinsalesnavigatoraccount)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

##### getGroup()

> **getGroup**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<\{ `name`: `string`; `url`: `string`; \}\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & `object`

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<\{ `name`: `string`; `url`: `string`; \}\>\>

##### searchGroups()

> **searchGroups**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<\{ `name`: `string`; `url`: `string`; \}\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & `object`

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<\{ `name`: `string`; `url`: `string`; \}\>\>

##### searchEvents()

> **searchEvents**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`LinkedinEventShort`](#linkedineventshort)\>\>

Searches LinkedIn events by keywords, 50 events a page (a page can hold a few more). A
search can be paged only so far: `pagination.totalElements` may count more events than the
pages reach, and a page past the last event comes back empty.

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`SearchLinkedinEventsParams`](#searchlinkedineventsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`LinkedinEventShort`](#linkedineventshort)\>\>

##### getEvent()

> **getEvent**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`LinkedinEvent`](#linkedinevent)\>\>

Gets a LinkedIn event by its URL or ID: its description, exact start and end, place,
organizer, speakers and the post that announces it. For an event that does not exist the
response has status 404 and the error "Event not found".

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinEventParams`](#getlinkedineventparams)

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`LinkedinEvent`](#linkedinevent)\>\>

##### searchTypeahead()

> **searchTypeahead**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`LinkedinTypeaheadSuggestion`](#linkedintypeaheadsuggestion)\>\>

Gets the suggestions LinkedIn's search bar gives for a text: companies, schools, members and
suggested searches, usually up to 8, in LinkedIn's order, with names in lower case. With
`type`, the suggestions of companies, schools or profiles only: 100 a page and up to 20 pages;
a page with fewer than 100 suggestions is the last.

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`SearchLinkedinTypeaheadParams`](#searchlinkedintypeaheadparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`LinkedinTypeaheadSuggestion`](#linkedintypeaheadsuggestion)\>\>

##### searchServices()

> **searchServices**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`ProfileServiceShort`](#profileserviceshort)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`SearchLinkedinServicesParams`](#searchlinkedinservicesparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`ProfileServiceShort`](#profileserviceshort)\>\>

##### scrapeServices()

> **scrapeServices**(`__namedParameters`): `Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

###### Parameters

###### \_\_namedParameters

[`ScrapeLinkedinServicesParams`](#scrapelinkedinservicesparams)

###### Returns

`Promise`\<`undefined` \| \{ `pages`: `number`; `pagesSuccess`: `number`; `items`: `number`; `itemsSuccess`: `number`; `itemsFailed`: `number`; `itemsSkipped`: `number`; `itemsDuplicate`: `number`; `requests`: `number`; `requestsStartTime`: `Date`; \}\>

##### searchAds()

> **searchAds**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`LinkedinAdShort`](#linkedinadshort)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`SearchLinkedinAdsParams`](#searchlinkedinadsparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<[`LinkedinAdShort`](#linkedinadshort)\>\>

##### getAd()

> **getAd**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`LinkedInAd`](#linkedinad)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & [`GetLinkedinAdParams`](#getlinkedinadparams)

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`LinkedInAd`](#linkedinad)\>\>

##### sendConnection()

> **sendConnection**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & `object`

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

##### getMyReceivedConnections()

> **getMyReceivedConnections**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<`any`\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams)

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<`any`\>\>

##### getMySentConnections()

> **getMySentConnections**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams)

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

##### acceptMyConnectionInvitation()

> **acceptMyConnectionInvitation**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & `object`

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

##### getMyProfile()

> **getMyProfile**(`params`): `Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`Profile`](#profile-4)\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams)

###### Returns

`Promise`\<[`ApiItemResponse`](#apiitemresponsetitem)\<[`Profile`](#profile-4)\>\>

##### sendMessage()

> **sendMessage**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & `object`

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

##### follow()

> **follow**(`params`): `Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

###### Parameters

###### params

[`BaseFetchParams`](#basefetchparams) & `object`

###### Returns

`Promise`\<[`ApiListResponse`](#apilistresponsetitem)\<`any`\>\>

## Interfaces

### BaseFetchParams

#### Properties

##### addHeaders?

> `optional` **addHeaders**: `Record`\<`string`, `string`\>

##### cookie?

> `optional` **cookie**: `string`

##### proxy?

> `optional` **proxy**: `string`

##### userAgent?

> `optional` **userAgent**: `string`

##### sessionId?

> `optional` **sessionId**: `string`

##### usePrivatePool?

> `optional` **usePrivatePool**: `boolean`

##### includeFields?

> `optional` **includeFields**: `string`[]

***

### GetLinkedInProfileParams

#### Properties

##### url?

> `optional` **url**: `string`

##### publicIdentifier?

> `optional` **publicIdentifier**: `string`

##### profileId?

> `optional` **profileId**: `string`

##### query?

> `optional` **query**: `string`

##### findEmail?

> `optional` **findEmail**: `boolean`

##### skipSmtp?

> `optional` **skipSmtp**: `boolean`

##### main?

> `optional` **main**: `boolean`

***

### GetLinkedinProfileByEmailParams

#### Properties

##### email

> **email**: `string`

A work email address, e.g. `john.smith@acme.com`.

##### firstName?

> `optional` **firstName**: `string`

The person's first name, if known: replaces the first name read from the email address.

##### lastName?

> `optional` **lastName**: `string`

The person's last name, if known: replaces the last name read from the email address.

***

### SearchLinkedInProfilesParams

#### Properties

##### currentCompany?

> `optional` **currentCompany**: `string` \| `string`[]

##### currentCompanyId?

> `optional` **currentCompanyId**: `string` \| `string`[]

##### currentCompanyUniversalName?

> `optional` **currentCompanyUniversalName**: `string` \| `string`[]

##### pastCompany?

> `optional` **pastCompany**: `string` \| `string`[]

##### pastCompanyId?

> `optional` **pastCompanyId**: `string` \| `string`[]

##### pastCompanyUniversalName?

> `optional` **pastCompanyUniversalName**: `string` \| `string`[]

##### school?

> `optional` **school**: `string` \| `string`[]

##### schoolId?

> `optional` **schoolId**: `string` \| `string`[]

##### schoolUniversalName?

> `optional` **schoolUniversalName**: `string` \| `string`[]

##### geoId?

> `optional` **geoId**: `string` \| `string`[]

##### location?

> `optional` **location**: `string` \| `string`[]

##### industryId?

> `optional` **industryId**: `string` \| `string`[]

##### search?

> `optional` **search**: `string`

##### title?

> `optional` **title**: `string`

##### firstName?

> `optional` **firstName**: `string`

##### lastName?

> `optional` **lastName**: `string`

##### keywordsCompany?

> `optional` **keywordsCompany**: `string`

##### keywordsSchool?

> `optional` **keywordsSchool**: `string`

##### followerOf?

> `optional` **followerOf**: `string` \| `string`[]

##### connectionOf?

> `optional` **connectionOf**: `string` \| `string`[]

##### page?

> `optional` **page**: `number`

***

### SearchLinkedInSalesNavLeadsParams

#### Properties

##### currentCompanies?

> `optional` **currentCompanies**: `string` \| `string`[]

##### pastCompanies?

> `optional` **pastCompanies**: `string` \| `string`[]

##### schools?

> `optional` **schools**: `string` \| `string`[]

##### locations?

> `optional` **locations**: `string` \| `string`[]

##### geoIds?

> `optional` **geoIds**: `string` \| `string`[]

##### search?

> `optional` **search**: `string`

##### page?

> `optional` **page**: `number`

##### salesNavUrl?

> `optional` **salesNavUrl**: `string`

##### currentJobTitles?

> `optional` **currentJobTitles**: `string` \| `string`[]

##### pastJobTitles?

> `optional` **pastJobTitles**: `string` \| `string`[]

##### firstNames?

> `optional` **firstNames**: `string` \| `string`[]

##### lastNames?

> `optional` **lastNames**: `string` \| `string`[]

##### industryIds?

> `optional` **industryIds**: `string` \| `string`[]

##### yearsAtCurrentCompanyIds?

> `optional` **yearsAtCurrentCompanyIds**: `string` \| `string`[]

Map:
{
 "1": "Less than 1 year",
 "2": "1 to 2 years",
 "3": "3 to 5 years",
 "4": "6 to 10 years",
 "5": "More than 10 years"
}

##### yearsOfExperienceIds?

> `optional` **yearsOfExperienceIds**: `string` \| `string`[]

Map:
{
 "1": "Less than 1 year",
 "2": "1 to 2 years",
 "3": "3 to 5 years",
 "4": "6 to 10 years",
 "5": "More than 10 years"
}

##### seniorityLevelIds?

> `optional` **seniorityLevelIds**: `string` \| `string`[]

Map: {
"100": "In Training",
"110": "Entry Level",
"120": "Senior",
"130": "Strategic",
"200": "Entry Level Manager",
"210": "Experienced Manager",
"220": "Director",
"300": "Vice President",
"310": "CXO",
"320": "Owner / Partner"
}

##### functionIds?

> `optional` **functionIds**: `string` \| `string`[]

Map:
{
"1": "Accounting",
"2": "Administrative",
"3": "Arts and Design",
"4": "Business Development",
"5": "Community and Social Services",
"6": "Consulting",
"7": "Education",
"8": "Engineering",
"9": "Entrepreneurship",
"10": "Finance",
"11": "Healthcare Services",
"12": "Human Resources",
"13": "Information Technology",
"14": "Legal",
"15": "Marketing",
"16": "Media and Communication",
"17": "Military and Protective Services",
"18": "Operations",
"19": "Product Management",
"20": "Program and Project Management",
"21": "Purchasing",
"22": "Quality Assurance",
"23": "Real Estate",
"24": "Research",
"25": "Sales",
"26": "Customer Success and Support"
}

##### recentlyChangedJobs?

> `optional` **recentlyChangedJobs**: `boolean`

##### postedOnLinkedin?

> `optional` **postedOnLinkedin**: `boolean`

##### profileLanguages?

> `optional` **profileLanguages**: `string` \| `string`[]

Map:
{
"ar": "Arabic",
"en": "English",
"es": "Spanish",
"pt": "Portuguese",
"zh": "Chinese",
"fr": "French",
"it": "Italian",
"ru": "Russian",
"de": "German",
"nl": "Dutch",
"tr": "Turkish",
"tl": "Tagalog",
"pl": "Polish",
"ko": "Korean",
"ja": "Japanese",
"ms": "Malay",
"no": "Norwegian",
"da": "Danish",
"ro": "Romanian",
"sv": "Swedish",
"in": "Bahasa Indonesia",
"cs": "Czech"
}

##### companyHeadcount?

> `optional` **companyHeadcount**: [`LsnCompanyHeadcount`](#lsncompanyheadcount) \| [`LsnCompanyHeadcount`](#lsncompanyheadcount)[]

Map:
{
"A": "self-employed",
"B": "1-10",
"C": "11-50",
"D": "51-200",
"E": "201-500",
"F": "501-1000",
"G": "1001-5000",
"H": "5001-10000",
"I": "10001+"
}

##### companyHeadquarterLocations?

> `optional` **companyHeadquarterLocations**: `string` \| `string`[]

##### excludeCurrentCompanies?

> `optional` **excludeCurrentCompanies**: `string` \| `string`[]

##### excludePastCompanies?

> `optional` **excludePastCompanies**: `string` \| `string`[]

##### excludeLocations?

> `optional` **excludeLocations**: `string` \| `string`[]

##### excludeGeoIds?

> `optional` **excludeGeoIds**: `string` \| `string`[]

##### excludeSchools?

> `optional` **excludeSchools**: `string` \| `string`[]

##### excludeCurrentJobTitles?

> `optional` **excludeCurrentJobTitles**: `string`[]

##### excludePastJobTitles?

> `optional` **excludePastJobTitles**: `string`[]

##### excludeIndustryIds?

> `optional` **excludeIndustryIds**: `string` \| `string`[]

##### excludeSeniorityLevelIds?

> `optional` **excludeSeniorityLevelIds**: `string` \| `string`[]

##### excludeFunctionIds?

> `optional` **excludeFunctionIds**: `string` \| `string`[]

##### excludeCompanyHeadquarterLocations?

> `optional` **excludeCompanyHeadquarterLocations**: `string` \| `string`[]

***

### SearchLinkedInSalesNavAccountParams

#### Properties

##### search?

> `optional` **search**: `string`

##### page?

> `optional` **page**: `number`

##### headquarterLocations?

> `optional` **headquarterLocations**: `string` \| `string`[]

##### headquarterGeoIds?

> `optional` **headquarterGeoIds**: `string` \| `string`[]

##### industryIds?

> `optional` **industryIds**: `string` \| `string`[]

##### companyHeadcount?

> `optional` **companyHeadcount**: `string` \| `string`[]

Available options:
"self-employed", "1-10", "11-50", "51-200", "201-500", "501-1000", "1001-5000", "5001-10000", "10001+"

##### companyHeadcountGrowth?

> `optional` **companyHeadcountGrowth**: `string`

Format: `min-max`. Example: `1-10`

##### annualRevenue?

> `optional` **annualRevenue**: `string`

Format: `min-max;currency`. Example: `1-10;USD`

##### numOfFollowers?

> `optional` **numOfFollowers**: `string` \| `string`[]

Available options:
"1-50", "51-100", "101-1000", "1001-5000", "5001+",

##### departmentHeadcount?

> `optional` **departmentHeadcount**: `string`

Format: `min-max;department`. Example: `1-10;Accounting`.

Full department list:
'Accounting', 'Administrative', 'Arts and Design', 'Business Development', 'Community and Social Services', 'Consulting', 'Education', 'Engineering', 'Entrepreneurship', 'Finance', 'Healthcare Services', 'Human Resources', 'Information Technology', 'Legal', 'Marketing', 'Media and Communication', 'Military and Protective Services', 'Operations', 'Product Management', 'Program and Project Management', 'Purchasing', 'Quality Assurance', 'Real Estate', 'Research', 'Sales', 'Support'

##### departmentHeadcountGrowth?

> `optional` **departmentHeadcountGrowth**: `string`

Format: `min-max;department`. Example: `1-10;Accounting`

##### jobOpportunities?

> `optional` **jobOpportunities**: `string` \| `string`[]

Available options:
"HIRING_ON_LINKEDIN"

##### accountActivities?

> `optional` **accountActivities**: `string` \| `string`[]

Available options:
"SENIOR_LEADERSHIP_CHANGES_LAST_3_MONTHS", "FUNDING_EVENTS_PAST_12_MONTHS"

##### buyerIntentRelation?

> `optional` **buyerIntentRelation**: `string` \| `string`[]

Available options:
"MODERATE_OR_HIGH_INTENT"

##### fortune?

> `optional` **fortune**: `string` \| `string`[]

Available options:
"50", "51_100", "101_250", "251_500"

##### postalCodes?

> `optional` **postalCodes**: `string` \| `string`[]

##### technologiesUsed?

> `optional` **technologiesUsed**: `string` \| `string`[]

##### excludeHeadquarterLocations?

> `optional` **excludeHeadquarterLocations**: `string` \| `string`[]

##### excludeHeadquarterGeoIds?

> `optional` **excludeHeadquarterGeoIds**: `string` \| `string`[]

##### excludeIndustryIds?

> `optional` **excludeIndustryIds**: `string` \| `string`[]

##### excludeCompanyHeadcount?

> `optional` **excludeCompanyHeadcount**: `string` \| `string`[]

##### salesNavUrl?

> `optional` **salesNavUrl**: `string`

***

### SearchLinkedinServicesParams

#### Properties

##### search?

> `optional` **search**: `string`

##### page?

> `optional` **page**: `number`

##### location?

> `optional` **location**: `string`

##### geoId?

> `optional` **geoId**: `string`

***

### GetLinkedinCompanyParams

#### Properties

##### universalName?

> `optional` **universalName**: `string`

##### url?

> `optional` **url**: `string`

##### companyId?

> `optional` **companyId**: `string`

##### search?

> `optional` **search**: `string`

##### query?

> `optional` **query**: `string`

##### location?

> `optional` **location**: `string`

##### scrapePeopleTab?

> `optional` **scrapePeopleTab**: `boolean`

***

### SearchLinkedinAdsParams

#### Properties

##### searchUrl?

> `optional` **searchUrl**: `string`

##### accountOwner?

> `optional` **accountOwner**: `null` \| `string`

##### keyword?

> `optional` **keyword**: `null` \| `string`

##### countries?

> `optional` **countries**: `null` \| `string` \| `string`[]

##### dateOption?

> `optional` **dateOption**: `null` \| `"last-30-days"` \| `"current-month"` \| `"current-year"` \| `"last-year"` \| `"custom-date-range"`

##### startdate?

> `optional` **startdate**: `null` \| `string`

##### enddate?

> `optional` **enddate**: `null` \| `string`

##### paginationToken?

> `optional` **paginationToken**: `null` \| `string`

***

### GetLinkedinAdParams

#### Properties

##### adId?

> `optional` **adId**: `string`

##### url?

> `optional` **url**: `string`

***

### SearchLinkedinCompaniesParams

#### Properties

##### geoId?

> `optional` **geoId**: `string`

##### location?

> `optional` **location**: `string`

##### search?

> `optional` **search**: `string`

##### page?

> `optional` **page**: `number`

##### companySize?

> `optional` **companySize**: [`LinkedinCompanySize`](#linkedincompanysize) \| [`LinkedinCompanySize`](#linkedincompanysize)[]

##### industryId?

> `optional` **industryId**: `string` \| `number` \| `string`[] \| `number`[]

***

### GetLinkedinCompanyPeopleStats

#### Properties

##### query?

> `optional` **query**: `string`

***

### GetLinkedinCompanyInsights

#### Properties

##### query?

> `optional` **query**: `string`

***

### GetLinkedinSalesNavigatorAccount

#### Properties

##### query?

> `optional` **query**: `string`

***

### GetLinkedinJobParams

#### Properties

##### jobId?

> `optional` **jobId**: `string`

##### url?

> `optional` **url**: `string`

##### withCompany?

> `optional` **withCompany**: `boolean`

***

### SearchLinkedinJobsParams

#### Properties

##### search?

> `optional` **search**: `string`

##### company?

> `optional` **company**: `string` \| `string`[]

##### companyId?

> `optional` **companyId**: `string` \| `string`[]

##### companyUniversalName?

> `optional` **companyUniversalName**: `string` \| `string`[]

##### location?

> `optional` **location**: `string`

##### geoId?

> `optional` **geoId**: `string`

##### sortBy?

> `optional` **sortBy**: `"date"` \| `"relevance"`

##### workplaceType?

> `optional` **workplaceType**: [`LinkedinWorkplaceType`](#linkedinworkplacetype) \| [`LinkedinWorkplaceType`](#linkedinworkplacetype)[]

##### employmentType?

> `optional` **employmentType**: [`LinkedinJobType`](#linkedinjobtype) \| [`LinkedinJobType`](#linkedinjobtype)[]

##### experienceLevel?

> `optional` **experienceLevel**: [`ExperienceLevel`](#experiencelevel-2) \| [`ExperienceLevel`](#experiencelevel-2)[]

##### under10Applicants?

> `optional` **under10Applicants**: `boolean`

##### easyApply?

> `optional` **easyApply**: `boolean`

##### postedLimit?

> `optional` **postedLimit**: `"1h"` \| `"24h"` \| `"week"` \| `"month"`

##### page?

> `optional` **page**: `number`

##### salary?

> `optional` **salary**: [`LinkedinSalaryRange`](#linkedinsalaryrange) \| [`LinkedinSalaryRange`](#linkedinsalaryrange)[]

##### functionId?

> `optional` **functionId**: `string` \| `string`[]

***

### SearchLinkedinJobsV2Params

Search of LinkedIn's semantic job search (`searchJobsV2`). It has no industry, job function
or salary filter and no sorting: those parameters, and values its filters do not offer, are
answered with status 400.

#### Properties

##### search

> **search**: `string`

Keywords, up to 500 characters. LinkedIn matches them by meaning: results include related
job titles, and quoted phrases are not matched exactly.

##### location?

> `optional` **location**: `string`

Location as text, e.g. "United States" or "Berlin". A location (this or `geoId`) is required:
the search does not search worldwide.

##### geoId?

> `optional` **geoId**: `string`

Location as a LinkedIn Geo ID (the API's /linkedin/geo-id-search finds it); overrides `location`.

##### company?

> `optional` **company**: `string` \| `string`[]

Company page URLs, company IDs or company names (a name is matched to a company).

##### companyId?

> `optional` **companyId**: `string` \| `string`[]

##### companyUniversalName?

> `optional` **companyUniversalName**: `string` \| `string`[]

##### workplaceType?

> `optional` **workplaceType**: [`LinkedinWorkplaceType`](#linkedinworkplacetype) \| [`LinkedinWorkplaceType`](#linkedinworkplacetype)[]

##### employmentType?

> `optional` **employmentType**: [`LinkedinJobTypeV2`](#linkedinjobtypev2) \| [`LinkedinJobTypeV2`](#linkedinjobtypev2)[]

##### experienceLevel?

> `optional` **experienceLevel**: [`ExperienceLevelV2`](#experiencelevelv2) \| [`ExperienceLevelV2`](#experiencelevelv2)[]

##### postedLimit?

> `optional` **postedLimit**: `"24h"` \| `"week"` \| `"month"`

##### under10Applicants?

> `optional` **under10Applicants**: `boolean`

##### easyApply?

> `optional` **easyApply**: `true`

Easy Apply jobs only; there is no filter for jobs without Easy Apply.

##### page?

> `optional` **page**: `number`

Page number from 1 to 40, 25 jobs a page. A page with fewer than 25 jobs is the last.

***

### SearchLinkedinPostsParams

#### Properties

##### search?

> `optional` **search**: `string`

##### page?

> `optional` **page**: `number`

##### sortBy?

> `optional` **sortBy**: `"date"` \| `"relevance"`

##### postedLimit?

> `optional` **postedLimit**: `"24h"` \| `"week"` \| `"month"`

##### targetUrl?

> `optional` **targetUrl**: `string` \| `string`[]

##### scrapePostedLimit?

> `optional` **scrapePostedLimit**: [`ScrapePostedLimitOptions`](#scrapepostedlimitoptions)

##### profile?

> `optional` **profile**: `string` \| `string`[]

##### companyId?

> `optional` **companyId**: `string` \| `string`[]

##### profileId?

> `optional` **profileId**: `string` \| `string`[]

##### company?

> `optional` **company**: `string` \| `string`[]

##### companyUniversalName?

> `optional` **companyUniversalName**: `string` \| `string`[]

##### profilePublicIdentifier?

> `optional` **profilePublicIdentifier**: `string` \| `string`[]

##### authorsCompany?

> `optional` **authorsCompany**: `string` \| `string`[]

##### authorsCompanyUniversalName?

> `optional` **authorsCompanyUniversalName**: `string` \| `string`[]

##### authorsCompanyId?

> `optional` **authorsCompanyId**: `string` \| `string`[]

##### group?

> `optional` **group**: `string`

##### paginationToken?

> `optional` **paginationToken**: `null` \| `string`

##### mentioningMember?

> `optional` **mentioningMember**: `string` \| `string`[]

##### mentioningCompany?

> `optional` **mentioningCompany**: `string` \| `string`[]

##### contentType?

> `optional` **contentType**: `"videos"` \| `"images"` \| `"jobs"` \| `"live_videos"` \| `"documents"` \| `"collaborative_articles"`

##### authorsIndustryId?

> `optional` **authorsIndustryId**: `string` \| `string`[]

##### authorKeywords?

> `optional` **authorKeywords**: `string`

##### contextCountry?

> `optional` **contextCountry**: `"us"` \| `"gb"` \| `"de"` \| `"fr"`

***

### GetProfilePostsParams

#### Properties

##### profile?

> `optional` **profile**: `string`

##### profileId?

> `optional` **profileId**: `string`

##### profilePublicIdentifier?

> `optional` **profilePublicIdentifier**: `string`

##### page?

> `optional` **page**: `number`

##### paginationToken?

> `optional` **paginationToken**: `string`

##### scrapePostedLimit?

> `optional` **scrapePostedLimit**: [`ScrapePostedLimitOptions`](#scrapepostedlimitoptions)

##### contextCountry?

> `optional` **contextCountry**: `"us"` \| `"gb"` \| `"de"` \| `"fr"`

***

### GetCompanyPostsParams

#### Properties

##### company?

> `optional` **company**: `string`

##### companyId?

> `optional` **companyId**: `string`

##### companyUniversalName?

> `optional` **companyUniversalName**: `string`

##### page?

> `optional` **page**: `number`

##### paginationToken?

> `optional` **paginationToken**: `string`

##### scrapePostedLimit?

> `optional` **scrapePostedLimit**: [`ScrapePostedLimitOptions`](#scrapepostedlimitoptions)

##### contextCountry?

> `optional` **contextCountry**: `"us"` \| `"gb"` \| `"de"` \| `"fr"`

***

### GetLinkedinPostParams

#### Properties

##### post?

> `optional` **post**: `string` \| `number`

##### targetUrl?

> `optional` **targetUrl**: `string`

***

### GetLinkedinPostCommentParams

#### Properties

##### url?

> `optional` **url**: `string` \| `number`

***

### GetLinkedinPostReactionsParams

#### Properties

##### post

> **post**: `string` \| `number`

##### page?

> `optional` **page**: `number`

##### paginationToken?

> `optional` **paginationToken**: `null` \| `string`

##### sortBy?

> `optional` **sortBy**: `"date"` \| `"relevance"`

***

### GetLinkedinPostCommentReactionsParams

#### Properties

##### url

> **url**: `string` \| `number`

##### page?

> `optional` **page**: `number`

***

### GetLinkedinPostCommentsParams

#### Properties

##### post

> **post**: `string` \| `number`

##### page?

> `optional` **page**: `number`

##### paginationToken?

> `optional` **paginationToken**: `null` \| `string`

##### sortBy?

> `optional` **sortBy**: `"date"` \| `"relevance"`

##### postedLimit?

> `optional` **postedLimit**: `"24h"` \| `"week"` \| `"month"`

***

### GetLinkedinPostCommentRepliesParams

#### Properties

##### url

> **url**: `string` \| `number`

##### paginationToken?

> `optional` **paginationToken**: `null` \| `string`

##### postedLimit?

> `optional` **postedLimit**: `"24h"` \| `"week"` \| `"month"`

***

### GetLinkedinProfileCommentsParams

#### Properties

##### targetUrl?

> `optional` **targetUrl**: `string`

##### profile?

> `optional` **profile**: `string`

##### profileId?

> `optional` **profileId**: `string`

##### profilePublicIdentifier?

> `optional` **profilePublicIdentifier**: `string`

##### company?

> `optional` **company**: `string`

##### companyId?

> `optional` **companyId**: `string`

##### companyUniversalName?

> `optional` **companyUniversalName**: `string`

##### page?

> `optional` **page**: `number`

##### paginationToken?

> `optional` **paginationToken**: `null` \| `string`

##### postedLimit?

> `optional` **postedLimit**: `"24h"` \| `"week"` \| `"month"`

***

### GetLinkedinProfileReactionsParams

#### Properties

##### targetUrl?

> `optional` **targetUrl**: `string`

##### profile?

> `optional` **profile**: `string`

##### profileId?

> `optional` **profileId**: `string`

##### profilePublicIdentifier?

> `optional` **profilePublicIdentifier**: `string`

##### company?

> `optional` **company**: `string`

##### companyId?

> `optional` **companyId**: `string`

##### companyUniversalName?

> `optional` **companyUniversalName**: `string`

##### page?

> `optional` **page**: `number`

##### paginationToken?

> `optional` **paginationToken**: `null` \| `string`

***

### SearchLinkedinEventsParams

#### Properties

##### search

> **search**: `string`

Keywords to search events for.

##### page?

> `optional` **page**: `number`

Page number; a page holds 50 events.

***

### GetLinkedinEventParams

#### Properties

##### url?

> `optional` **url**: `string`

URL of the event, with its ID or its vanity name, e.g.
`https://www.linkedin.com/events/7523060148135907328/`.

##### eventId?

> `optional` **eventId**: `string`

ID of the event, e.g. `7523060148135907328`.

***

### SearchLinkedinTypeaheadParams

#### Properties

##### search

> **search**: `string`

The text typed into LinkedIn's search bar, up to 100 characters.

##### type?

> `optional` **type**: `"company"` \| `"school"` \| `"profile"`

Suggestions of one type only, 100 a page. Without it, the search bar's own suggestions: up
to 8 of every type, suggested searches included, in one page.

##### page?

> `optional` **page**: `number`

Page number of one type's suggestions, from 1 to 20; only 1 without `type`.

***

### BaseApiResponse

#### Properties

##### entityId

> **entityId**: `null` \| `string`

##### requestId

> **requestId**: `string`

##### status

> **status**: `number`

##### error

> **error**: `any`

##### query

> **query**: `Record`\<`string`, `any`\>

##### originalQuery

> **originalQuery**: `Record`\<`string`, `any`\>

##### user?

> `optional` **user**: `object`

###### membershipTier

> **membershipTier**: `string`

###### requestsConcurrency

> **requestsConcurrency**: `number`

##### payments

> **payments**: `string`[]

##### cost

> **cost**: `number`

## Type Aliases

### ListingScraperConfig\<TItemShot, TItemDetails\>

> **ListingScraperConfig**\<`TItemShot`, `TItemDetails`\>: `object`

#### Type Parameters

• **TItemShot**

• **TItemDetails**

#### Type declaration

##### outputType?

> `optional` **outputType**: `"json"` \| `"sqlite"` \| `"callback"`

##### outputDir?

> `optional` **outputDir**: `string`

##### filename?

> `optional` **filename**: `string`

##### tableName?

> `optional` **tableName**: `string`

Table name for SQLite output.

##### scrapeDetails?

> `optional` **scrapeDetails**: `boolean`

Whether to make an additional request for each item details.

###### Default

```ts
true
```

##### keepScrapingIfAllSkippedOnPage?

> `optional` **keepScrapingIfAllSkippedOnPage**: `boolean`

Whether to keep scraping further pages if all items on the current page were skipped.

###### Default

```ts
false
```

##### onItemScraped()?

> `optional` **onItemScraped**: (`args`) => `any`

###### Parameters

###### args

`object` & `Partial`\<[`ApiItemResponse`](#apiitemresponsetitem)\<`TItemShot` \| `TItemDetails`\>\>

###### Returns

`any`

##### onFirstPageFetched()?

> `optional` **onFirstPageFetched**: (`args`) => `any`

###### Parameters

###### args

###### data

[`ApiListResponse`](#apilistresponsetitem)\<`TItemShot`\> \| `null`

###### Returns

`any`

##### onPageFetched()?

> `optional` **onPageFetched**: (`args`) => `Promise`\<`OnPageFetchedCallbackRes` \| `void`\> \| `OnPageFetchedCallbackRes` \| `void`

###### Parameters

###### args

###### page

`number`

###### data

[`ApiListResponse`](#apilistresponsetitem)\<`TItemShot`\> \| `null`

###### Returns

`Promise`\<`OnPageFetchedCallbackRes` \| `void`\> \| `OnPageFetchedCallbackRes` \| `void`

##### overrideConcurrency?

> `optional` **overrideConcurrency**: `number`

##### overridePageConcurrency?

> `optional` **overridePageConcurrency**: `number`

##### maxItems?

> `optional` **maxItems**: `number`

##### disableLog?

> `optional` **disableLog**: `boolean`

##### disableErrorLog?

> `optional` **disableErrorLog**: `boolean`

##### optionsOverride?

> `optional` **optionsOverride**: `Partial`\<`ListingScraperOptions`\<`TItemShot`, `TItemDetails`\>\>

##### disableLogTimestamps?

> `optional` **disableLogTimestamps**: `boolean`

##### onLog()?

> `optional` **onLog**: (`args`) => `undefined` \| \{ `skip`: `boolean`; `overrideArgs`: `any`[]; \}

###### Parameters

###### args

###### args

`any`[]

###### Returns

`undefined` \| \{ `skip`: `boolean`; `overrideArgs`: `any`[]; \}

##### sessionId?

> `optional` **sessionId**: `string`

##### addListingHeaders?

> `optional` **addListingHeaders**: `Record`\<`string`, `string`\>

##### addItemHeaders?

> `optional` **addItemHeaders**: `Record`\<`string`, `string`\>

##### takePages?

> `optional` **takePages**: `number`

##### startPage?

> `optional` **startPage**: `number`

##### getFetchListParams()?

> `optional` **getFetchListParams**: (`args`) => `Record`\<`string`, `any`\>

###### Parameters

###### args

###### page

`number`

###### pagination

[`ApiPagination`](#apipagination) \| `null`

###### Returns

`Record`\<`string`, `any`\>

***

### ScraperOptions

> **ScraperOptions**: `object`

#### Type declaration

##### apiKey

> **apiKey**: `string`

##### baseUrl?

> `optional` **baseUrl**: `string`

##### addHeaders?

> `optional` **addHeaders**: `Record`\<`string`, `string`\>

##### requestTimeoutMs?

> `optional` **requestTimeoutMs**: `number`

How long a request may take, in milliseconds, before it fails with status 504 and the error
`Request timed out after N seconds`. The default is 5 minutes: the API answers every request
within that time.

##### logger?

> `optional` **logger**: `object`

###### logger.log()

> **log**: (...`args`) => `void`

###### Parameters

###### args

...`any`[]

###### Returns

`void`

###### logger.error()

> **error**: (...`args`) => `void`

###### Parameters

###### args

...`any`[]

###### Returns

`void`

***

### LsnCompanyHeadcount

> **LsnCompanyHeadcount**: `"self-employed"` \| `"1-10"` \| `"11-50"` \| `"51-200"` \| `"201-500"` \| `"501-1000"` \| `"1001-5000"` \| `"5001-10000"` \| `"10001+"`

***

### LinkedinLsnSearchAccountQueryRange

> **LinkedinLsnSearchAccountQueryRange**: `object`

#### Type declaration

##### min?

> `optional` **min**: `number`

##### max?

> `optional` **max**: `number`

***

### LinkedinCompanySize

> **LinkedinCompanySize**: `"1-10"` \| `"11-50"` \| `"51-200"` \| `"201-500"` \| `"501-1000"` \| `"1001-5000"` \| `"5001-10000"` \| `"10001+"`

***

### LinkedinSalaryRange

> **LinkedinSalaryRange**: `"40k+"` \| `"60k+"` \| `"80k+"` \| `"100k+"` \| `"120k+"` \| `"140k+"` \| `"160k+"` \| `"180k+"` \| `"200k+"`

***

### LinkedinJobType

> **LinkedinJobType**: `"full-time"` \| `"part-time"` \| `"contract"` \| `"internship"`

***

### LinkedinWorkplaceType

> **LinkedinWorkplaceType**: `"office"` \| `"hybrid"` \| `"remote"`

***

### ExperienceLevel

> **ExperienceLevel**: `"internship"` \| `"entry"` \| `"associate"` \| `"mid-senior"` \| `"director"` \| `"executive"`

***

### LinkedinJobTypeV2

> **LinkedinJobTypeV2**: `"full-time"` \| `"part-time"` \| `"contract"` \| `"internship"` \| `"volunteer"`

Employment types of LinkedIn's semantic job search (`searchJobsV2`).

***

### ExperienceLevelV2

> **ExperienceLevelV2**: `"entry"` \| `"senior"` \| `"manager"` \| `"director"` \| `"executive"`

Experience levels of LinkedIn's semantic job search (`searchJobsV2`).

***

### ScrapePostedLimitOptions

> **ScrapePostedLimitOptions**: `"1h"` \| `"24h"` \| `"week"` \| `"month"` \| `"3months"` \| `"6months"` \| `"year"`

***

### Profile

> **Profile**: `object`

#### Type declaration

##### id

> **id**: `string`

##### publicIdentifier

> **publicIdentifier**: `string`

##### lastName

> **lastName**: `string`

##### firstName

> **firstName**: `string`

##### pronoun

> **pronoun**: `string` \| `null`

The member's pronouns, e.g. "he/him"; null when not set.

##### headline

> **headline**: `string`

##### about

> **about**: `string`

##### multiLocaleAbout?

> `optional` **multiLocaleAbout**: `object`[]

The About text in the profile's primary language and in English, when the member wrote both
and they differ; `about` is the English one.

##### linkedinUrl

> **linkedinUrl**: `string`

##### photo

> **photo**: `string`

##### emails

> **emails**: `string`[]

##### websites

> **websites**: `string`[]

##### registeredAt

> **registeredAt**: `string`

##### topSkills

> **topSkills**: `string`

##### connectionsCount

> **connectionsCount**: `number`

##### followerCount

> **followerCount**: `number`

##### openToWork

> **openToWork**: `boolean`

##### openToWorkCard?

> `optional` **openToWorkCard**: \{ `visibility`: `string` \| `null`; `locations`: `string`[]; `moreLocations`: `number`; `workplaceTypes`: `string`[]; `detailsUrl`: `string` \| `null`; `description`: `string` \| `null`; \} \| `null`

The profile's "Open to work" card, when it shows one to everyone. Its job titles, other
locations and start date are only on LinkedIn's details page.

###### Type declaration

\{ `visibility`: `string` \| `null`; `locations`: `string`[]; `moreLocations`: `number`; `workplaceTypes`: `string`[]; `detailsUrl`: `string` \| `null`; `description`: `string` \| `null`; \}

`null`

##### hiring

> **hiring**: `boolean`

##### hiringCard?

> `optional` **hiringCard**: \{ `jobTitle`: `string` \| `null`; `companyName`: `string` \| `null`; `location`: `string` \| `null`; `workplaceType`: `string` \| `null`; `postedAgo`: `string` \| `null`; `jobUrl`: `string` \| `null`; `jobId`: `string` \| `null`; `description`: `string` \| `null`; \} \| `null`

The profile's "Hiring" card: the role the member hires for.

###### Type declaration

\{ `jobTitle`: `string` \| `null`; `companyName`: `string` \| `null`; `location`: `string` \| `null`; `workplaceType`: `string` \| `null`; `postedAgo`: `string` \| `null`; `jobUrl`: `string` \| `null`; `jobId`: `string` \| `null`; `description`: `string` \| `null`; \}

`null`

##### location

> **location**: `object`

###### location.linkedinText

> **linkedinText**: `string`

###### location.countryCode

> **countryCode**: `string`

###### location.parsed

> **parsed**: `object`

###### location.parsed.text

> **text**: `string`

###### location.parsed.countryCode

> **countryCode**: `string`

###### location.parsed.regionCode

> **regionCode**: `string` \| `null`

###### location.parsed.country

> **country**: `string`

###### location.parsed.countryFull

> **countryFull**: `string`

###### location.parsed.state

> **state**: `string`

###### location.parsed.city

> **city**: `string`

##### currentPosition

> **currentPosition**: `object`[]

##### experience

> **experience**: `object`[]

##### education

> **education**: `object`[]

##### certifications

> **certifications**: `object`[]

##### connectedApps?

> `optional` **connectedApps**: `object`[]

Apps the member connected to the profile (Duolingo, LinkedIn Recruiter, …), which LinkedIn
shows with the licenses & certifications; they are not part of `certifications`.

##### receivedRecommendations

> **receivedRecommendations**: `object`[]

##### givenRecommendations?

> `optional` **givenRecommendations**: `object`[]

Recommendations the member wrote for others: the first entries the profile shows, up to the
first 20 when the profile has many received recommendations.

##### skills

> **skills**: `object`[]

##### languages

> **languages**: `object`[]

##### projects

> **projects**: `object`[]

##### publications

> **publications**: `object`[]

##### honorsAndAwards

> **honorsAndAwards**: `object`[]

##### courses

> **courses**: `object`[]

##### featured

> **featured**: `object`

###### featured.images

> **images**: `string`[]

###### featured.link

> **link**: `string`

###### featured.title

> **title**: `string`

###### featured.subtitle

> **subtitle**: `string`

##### verified

> **verified**: `boolean`

##### moreProfiles

> **moreProfiles**: `object`[]

***

### ProfileShort

> **ProfileShort**: `object`

#### Type declaration

##### id

> **id**: `string`

##### publicIdentifier

> **publicIdentifier**: `string`

##### name?

> `optional` **name**: `string`

##### position?

> `optional` **position**: `string`

##### location?

> `optional` **location**: `object`

###### location.linkedinText?

> `optional` **linkedinText**: `string`

##### linkedinUrl?

> `optional` **linkedinUrl**: `string`

##### photo?

> `optional` **photo**: `string`

##### hidden?

> `optional` **hidden**: `boolean`

***

### ProfileServiceShort

> **ProfileServiceShort**: `object`

#### Type declaration

##### id

> **id**: `string`

##### name?

> `optional` **name**: `string`

##### position?

> `optional` **position**: `string`

##### location?

> `optional` **location**: `object`

###### location.linkedinText?

> `optional` **linkedinText**: `string`

##### linkedinProfileUrl?

> `optional` **linkedinProfileUrl**: `string`

##### picture?

> `optional` **picture**: `string`

##### services

> **services**: `string`[]

##### summary?

> `optional` **summary**: `string`

##### objectUrn

> **objectUrn**: `string`

***

### Company

> **Company**: `object`

#### Type declaration

##### id

> **id**: `string`

##### universalName

> **universalName**: `string`

##### name?

> `optional` **name**: `string`

##### tagline?

> `optional` **tagline**: `string`

##### website?

> `optional` **website**: `string`

##### linkedinUrl?

> `optional` **linkedinUrl**: `string`

##### logo?

> `optional` **logo**: `string`

##### foundedOn?

> `optional` **foundedOn**: `object`

###### foundedOn.month?

> `optional` **month**: `string` \| `null`

###### foundedOn.year?

> `optional` **year**: `number`

###### foundedOn.day?

> `optional` **day**: `string` \| `null`

##### employeeCount?

> `optional` **employeeCount**: `number`

##### employeeCountRange?

> `optional` **employeeCountRange**: `object`

###### employeeCountRange.start?

> `optional` **start**: `number`

###### employeeCountRange.end?

> `optional` **end**: `number`

##### followerCount?

> `optional` **followerCount**: `number`

##### description?

> `optional` **description**: `string`

##### locations?

> `optional` **locations**: `object`[]

##### specialities?

> `optional` **specialities**: `string`[]

##### industries?

> `optional` **industries**: `object`[]

##### logos?

> `optional` **logos**: `object`[]

##### backgroundCovers?

> `optional` **backgroundCovers**: `object`[]

##### active?

> `optional` **active**: `boolean`

##### jobSearchUrl?

> `optional` **jobSearchUrl**: `string`

##### phone?

> `optional` **phone**: `object`

###### phone.number

> **number**: `string`

###### phone.extension?

> `optional` **extension**: `string` \| `null`

##### crunchbaseFundingData?

> `optional` **crunchbaseFundingData**: `object`

###### crunchbaseFundingData.numberOfFundingRounds?

> `optional` **numberOfFundingRounds**: `number`

###### crunchbaseFundingData.lastFundingRound?

> `optional` **lastFundingRound**: `object`

###### crunchbaseFundingData.lastFundingRound.localizedFundingType?

> `optional` **localizedFundingType**: `string`

###### crunchbaseFundingData.lastFundingRound.leadInvestors?

> `optional` **leadInvestors**: `Record`\<`string`, `never`\>[]

###### crunchbaseFundingData.lastFundingRound.moneyRaised?

> `optional` **moneyRaised**: `object`

###### crunchbaseFundingData.lastFundingRound.moneyRaised.amount?

> `optional` **amount**: `string`

###### crunchbaseFundingData.lastFundingRound.moneyRaised.currencyCode?

> `optional` **currencyCode**: `string`

###### crunchbaseFundingData.lastFundingRound.fundingRoundUrl?

> `optional` **fundingRoundUrl**: `string`

###### crunchbaseFundingData.lastFundingRound.announcedOn?

> `optional` **announcedOn**: `object`

###### crunchbaseFundingData.lastFundingRound.announcedOn.month?

> `optional` **month**: `number`

###### crunchbaseFundingData.lastFundingRound.announcedOn.year?

> `optional` **year**: `number`

###### crunchbaseFundingData.lastFundingRound.announcedOn.day?

> `optional` **day**: `number`

###### crunchbaseFundingData.lastFundingRound.numberOfOtherInvestors?

> `optional` **numberOfOtherInvestors**: `number`

###### crunchbaseFundingData.lastFundingRound.investorsUrl?

> `optional` **investorsUrl**: `string`

###### crunchbaseFundingData.organizationUrl?

> `optional` **organizationUrl**: `string`

###### crunchbaseFundingData.updatedAt?

> `optional` **updatedAt**: `number`

###### crunchbaseFundingData.fundingRoundsUrl?

> `optional` **fundingRoundsUrl**: `string`

##### pageVerified?

> `optional` **pageVerified**: `boolean`

##### similarOrganizations?

> `optional` **similarOrganizations**: [`CompanyShort`](#companyshort)[]

***

### CompanyShort

> **CompanyShort**: `object`

#### Type declaration

##### id

> **id**: `string`

##### universalName

> **universalName**: `string`

##### linkedinUrl

> **linkedinUrl**: `string`

##### name?

> `optional` **name**: `string`

##### industries?

> `optional` **industries**: `string`

##### location?

> `optional` **location**: `object`

###### location.linkedinText?

> `optional` **linkedinText**: `string`

##### followers?

> `optional` **followers**: `string`

##### summary?

> `optional` **summary**: `string`

##### logo?

> `optional` **logo**: `string`

***

### CompanyPeopleStats

> **CompanyPeopleStats**: `object`

#### Type declaration

##### id

> **id**: `string`

##### universalName

> **universalName**: `string`

##### linkedinUrl

> **linkedinUrl**: `string`

##### peopleStats?

> `optional` **peopleStats**: `object`[]

***

### Job

> **Job**: `object`

#### Type declaration

##### id

> **id**: `string`

##### title?

> `optional` **title**: `string`

##### url?

> `optional` **url**: `string`

##### jobState?

> `optional` **jobState**: `string`

##### postedDate?

> `optional` **postedDate**: `string`

##### descriptionText?

> `optional` **descriptionText**: `string`

##### descriptionHtml?

> `optional` **descriptionHtml**: `string`

##### location?

> `optional` **location**: `object`

###### location.linkedinText?

> `optional` **linkedinText**: `string`

###### location.postalAddress?

> `optional` **postalAddress**: `string` \| `null`

###### location.parsed?

> `optional` **parsed**: `object`

###### location.parsed.text?

> `optional` **text**: `string`

###### location.parsed.countryCode?

> `optional` **countryCode**: `string`

###### location.parsed.regionCode?

> `optional` **regionCode**: `string` \| `null`

###### location.parsed.country?

> `optional` **country**: `string`

###### location.parsed.countryFull?

> `optional` **countryFull**: `string`

###### location.parsed.state?

> `optional` **state**: `string`

###### location.parsed.city?

> `optional` **city**: `string`

##### employmentType?

> `optional` **employmentType**: `"full_time"` \| `"part_time"` \| `"contract"` \| `"internship"`

##### workplaceType?

> `optional` **workplaceType**: `"on_site"` \| `"hybrid"` \| `"remote"`

##### workRemoteAllowed?

> `optional` **workRemoteAllowed**: `boolean`

##### easyApplyUrl?

> `optional` **easyApplyUrl**: `string`

##### applicants?

> `optional` **applicants**: `number`

##### company

> **company**: [`Company`](#company-6)

##### salary

> **salary**: \{ `text`: `string`; `min`: `number`; `max`: `number`; `currency`: `string`; `payPeriod`: `string`; `compensationType`: `string`; `compensationSource`: `string`; `providedByEmployer`: `boolean`; \} \| `null`

##### views?

> `optional` **views**: `number`

##### expireAt?

> `optional` **expireAt**: `string`

##### new?

> `optional` **new**: `boolean`

##### jobApplicationLimitReached?

> `optional` **jobApplicationLimitReached**: `boolean`

##### applicantTrackingSystem?

> `optional` **applicantTrackingSystem**: `string`

##### experienceLevel?

> `optional` **experienceLevel**: `string`

***

### JobShort

> **JobShort**: `object`

#### Type declaration

##### id

> **id**: `string`

##### url?

> `optional` **url**: `string`

##### title?

> `optional` **title**: `string`

##### postedDate?

> `optional` **postedDate**: `string`

##### company?

> `optional` **company**: [`CompanyShort`](#companyshort)

##### location?

> `optional` **location**: `object`

###### location.linkedinText?

> `optional` **linkedinText**: `string`

##### easyApply?

> `optional` **easyApply**: `boolean`

***

### JobShortV2

> **JobShortV2**: `object`

A job of LinkedIn's semantic job search (`searchJobsV2`), as its results list shows it.

#### Type declaration

##### id

> **id**: `string`

##### url

> **url**: `string`

##### title

> **title**: `string` \| `null`

##### company

> **company**: \{ `name`: `string`; `logo`: `string` \| `null`; \} \| `null`

The company's name and logo URL; its page is in the job's details (`getJob`).

##### location

> **location**: `object`

###### location.linkedinText

> **linkedinText**: `string` \| `null`

The location as LinkedIn shows it, e.g. "Boston, MA (Remote)".

##### workplaceType

> **workplaceType**: `"remote"` \| `"hybrid"` \| `"on_site"` \| `null`

From the label after the location; null without one.

##### postedAgo

> **postedAgo**: `string` \| `null`

When the job was posted, as LinkedIn shows it, e.g. "5 hours ago" or "3 weeks ago". The
exact time is in the job's details (`getJob`).

##### salary

> **salary**: `string` \| `null`

The pay range LinkedIn shows, e.g. "$125K/yr - $222K/yr".

##### benefits

> **benefits**: `string` \| `null`

The benefits LinkedIn shows, e.g. "Medical, Vision, Dental, 401(k)".

##### easyApply

> **easyApply**: `boolean`

##### earlyApplicant

> **earlyApplicant**: `boolean`

LinkedIn's "Be an early applicant".

##### verified

> **verified**: `boolean`

LinkedIn marks the job as verified.

##### insights

> **insights**: `string`[]

LinkedIn's other notes on the job, e.g. "Actively reviewing applicants".

***

### PostShort

> **PostShort**: `object`

#### Type declaration

##### id

> **id**: `string`

##### linkedinUrl

> **linkedinUrl**: `string`

##### content?

> `optional` **content**: `string`

##### contentAttributes

> **contentAttributes**: `object`[]

##### author

> **author**: `object`

###### author.id?

> `optional` **id**: `string` \| `null`

###### author.universalName?

> `optional` **universalName**: `string` \| `null`

###### author.publicIdentifier?

> `optional` **publicIdentifier**: `string` \| `null`

###### author.type?

> `optional` **type**: `"company"` \| `"profile"`

###### author.name?

> `optional` **name**: `string`

###### author.linkedinUrl?

> `optional` **linkedinUrl**: `string`

###### author.info?

> `optional` **info**: `string`

###### author.website?

> `optional` **website**: `string` \| `null`

###### author.websiteLabel?

> `optional` **websiteLabel**: `string` \| `null`

###### author.avatar?

> `optional` **avatar**: `object`

###### author.avatar.url

> **url**: `string`

###### author.avatar.width

> **width**: `number`

###### author.avatar.height

> **height**: `number`

###### author.avatar.expiresAt

> **expiresAt**: `number`

##### article

> **article**: \{ `title`: `string` \| `null`; `subtitle`: `string` \| `null`; `link`: `string` \| `null`; `linkLabel`: `string` \| `null`; `description`: `string` \| `null`; `image`: `string` \| `null`; \} \| `null`

##### postedAt

> **postedAt**: `object`

###### postedAt.timestamp

> **timestamp**: `number`

###### postedAt.date

> **date**: `string`

###### postedAt.postedAgoShort

> **postedAgoShort**: `string`

###### postedAt.postedAgoText

> **postedAgoText**: `string`

##### postImages?

> `optional` **postImages**: `object`[]

##### repostId?

> `optional` **repostId**: `string` \| `null`

##### repost?

> `optional` **repost**: [`PostShort`](#postshort)

##### repostedBy?

> `optional` **repostedBy**: `object`

###### repostedBy.name

> **name**: `string`

###### repostedBy.publicIdentifier?

> `optional` **publicIdentifier**: `string`

###### repostedBy.universalName?

> `optional` **universalName**: `string`

###### repostedBy.linkedinUrl

> **linkedinUrl**: `string`

##### newsletterUrl?

> `optional` **newsletterUrl**: `string`

##### newsletterTitle?

> `optional` **newsletterTitle**: `string`

##### socialContent?

> `optional` **socialContent**: `object`

###### socialContent.hideCommentsCount

> **hideCommentsCount**: `boolean`

###### socialContent.hideReactionsCount

> **hideReactionsCount**: `boolean`

###### socialContent.hideSocialActivityCounts

> **hideSocialActivityCounts**: `boolean`

###### socialContent.hideShareAction

> **hideShareAction**: `boolean`

###### socialContent.hideSendAction

> **hideSendAction**: `boolean`

###### socialContent.hideRepostsCount

> **hideRepostsCount**: `boolean`

###### socialContent.hideViewsCount

> **hideViewsCount**: `boolean`

###### socialContent.hideReactAction

> **hideReactAction**: `boolean`

###### socialContent.hideCommentAction

> **hideCommentAction**: `boolean`

###### socialContent.shareUrl

> **shareUrl**: `string`

###### socialContent.showContributionExperience

> **showContributionExperience**: `boolean`

###### socialContent.showSocialDetail

> **showSocialDetail**: `boolean`

##### engagement?

> `optional` **engagement**: `object`

###### engagement.likes

> **likes**: `number`

###### engagement.comments

> **comments**: `number`

###### engagement.shares

> **shares**: `number`

###### engagement.reactions

> **reactions**: `object`[]

##### comments?

> `optional` **comments**: [`PostComment`](#postcomment)[]

##### reactions?

> `optional` **reactions**: [`PostReaction`](#postreaction)[]

***

### PostReaction

> **PostReaction**: `object`

#### Type declaration

##### id

> **id**: `string`

##### reactionType

> **reactionType**: `string`

##### postId

> **postId**: `string`

##### actor

> **actor**: `object`

###### actor.id

> **id**: `string`

###### actor.name

> **name**: `string`

###### actor.linkedinUrl

> **linkedinUrl**: `string`

###### actor.position

> **position**: `string`

###### actor.image

> **image**: `object`

###### actor.image.url

> **url**: `string`

###### actor.image.width

> **width**: `number`

###### actor.image.height

> **height**: `number`

###### actor.image.expiresAt

> **expiresAt**: `number`

***

### ProfileReaction

> **ProfileReaction**: `object`

#### Type declaration

##### id

> **id**: `string`

##### action

> **action**: `string`

##### postId

> **postId**: `string`

##### linkedinUrl

> **linkedinUrl**: `string`

##### createdAt

> **createdAt**: `string`

##### createdAtTimestamp

> **createdAtTimestamp**: `number`

##### actor

> **actor**: `object`

###### actor.id

> **id**: `string`

###### actor.linkedinUrl

> **linkedinUrl**: `string`

###### actor.picture

> **picture**: `string`

##### post

> **post**: [`PostShort`](#postshort)

***

### PostComment

> **PostComment**: `object`

#### Type declaration

##### id

> **id**: `string`

##### linkedinUrl

> **linkedinUrl**: `string`

##### commentary

> **commentary**: `string`

##### createdAt

> **createdAt**: `string`

##### postId

> **postId**: `string`

##### actor

> **actor**: `object`

###### actor.id

> **id**: `string`

###### actor.name

> **name**: `string`

###### actor.linkedinUrl

> **linkedinUrl**: `string`

###### actor.position

> **position**: `string`

###### actor.pictureUrl

> **pictureUrl**: `string`

###### actor.universalName?

> `optional` **universalName**: `string` \| `null`

###### actor.type

> **type**: `"profile"` \| `"company"`

###### actor.picture

> **picture**: `object`

###### actor.picture.url

> **url**: `string`

###### actor.picture.width

> **width**: `number`

###### actor.picture.height

> **height**: `number`

###### actor.picture.expiresAt

> **expiresAt**: `number`

##### replies?

> `optional` **replies**: [`PostComment`](#postcomment)[]

##### createdAtTimestamp

> **createdAtTimestamp**: `number`

##### pinned?

> `optional` **pinned**: `boolean` \| `null`

##### contributed?

> `optional` **contributed**: `boolean` \| `null`

##### edited?

> `optional` **edited**: `boolean` \| `null`

***

### ScrapeLinkedinJobsParams

> **ScrapeLinkedinJobsParams**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`JobShort`](#jobshort), [`Job`](#job)\>

#### Type declaration

##### query

> **query**: [`SearchLinkedinJobsParams`](#searchlinkedinjobsparams)

***

### ScrapeLinkedinJobsV2Params

> **ScrapeLinkedinJobsV2Params**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`JobShortV2`](#jobshortv2), [`Job`](#job)\>

#### Type declaration

##### query

> **query**: [`SearchLinkedinJobsV2Params`](#searchlinkedinjobsv2params)

***

### ScrapeLinkedinCompaniesParams

> **ScrapeLinkedinCompaniesParams**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`CompanyShort`](#companyshort), [`Company`](#company-6)\>

#### Type declaration

##### query

> **query**: [`SearchLinkedinCompaniesParams`](#searchlinkedincompaniesparams)

##### scrapePeopleTab?

> `optional` **scrapePeopleTab**: `boolean`

***

### ScrapeLinkedinProfilesParams

> **ScrapeLinkedinProfilesParams**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`ProfileShort`](#profileshort), [`Profile`](#profile-4)\>

#### Type declaration

##### query

> **query**: [`SearchLinkedInProfilesParams`](#searchlinkedinprofilesparams)

##### findEmail?

> `optional` **findEmail**: `boolean`

***

### ScrapeLinkedinSalesNavLeadsParams

> **ScrapeLinkedinSalesNavLeadsParams**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`ProfileShort`](#profileshort), [`Profile`](#profile-4)\>

#### Type declaration

##### query

> **query**: [`BaseFetchParams`](#basefetchparams) & [`SearchLinkedInSalesNavLeadsParams`](#searchlinkedinsalesnavleadsparams)

##### findEmail?

> `optional` **findEmail**: `boolean`

##### warnPageLimit?

> `optional` **warnPageLimit**: `boolean`

***

### ScrapeLinkedinPostsParams

> **ScrapeLinkedinPostsParams**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`PostShort`](#postshort), [`PostShort`](#postshort)\>

#### Type declaration

##### query

> **query**: [`SearchLinkedinPostsParams`](#searchlinkedinpostsparams)

***

### ScrapeLinkedinPostReactionsParams

> **ScrapeLinkedinPostReactionsParams**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`PostReaction`](#postreaction), [`PostReaction`](#postreaction)\>

#### Type declaration

##### query

> **query**: [`GetLinkedinPostReactionsParams`](#getlinkedinpostreactionsparams)

***

### ScrapeLinkedinPostCommentsParams

> **ScrapeLinkedinPostCommentsParams**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`PostComment`](#postcomment), [`PostComment`](#postcomment)\>

#### Type declaration

##### query

> **query**: [`GetLinkedinPostCommentsParams`](#getlinkedinpostcommentsparams)

***

### ScrapeLinkedinPostCommentRepliesParams

> **ScrapeLinkedinPostCommentRepliesParams**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`PostComment`](#postcomment), [`PostComment`](#postcomment)\>

#### Type declaration

##### query

> **query**: [`GetLinkedinPostCommentRepliesParams`](#getlinkedinpostcommentrepliesparams)

***

### ScrapeLinkedinProfileCommentsParams

> **ScrapeLinkedinProfileCommentsParams**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`PostComment`](#postcomment), [`PostComment`](#postcomment)\>

#### Type declaration

##### query

> **query**: [`GetLinkedinProfileCommentsParams`](#getlinkedinprofilecommentsparams)

***

### ScrapeLinkedinProfileReactionsParams

> **ScrapeLinkedinProfileReactionsParams**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`ProfileReaction`](#profilereaction), [`ProfileReaction`](#profilereaction)\>

#### Type declaration

##### query

> **query**: [`GetLinkedinProfileReactionsParams`](#getlinkedinprofilereactionsparams)

***

### ScrapeLinkedinServicesParams

> **ScrapeLinkedinServicesParams**: `object` & [`ListingScraperConfig`](#listingscraperconfigtitemshot-titemdetails)\<[`ProfileServiceShort`](#profileserviceshort), [`ProfileServiceShort`](#profileserviceshort) & [`Profile`](#profile-4)\>

#### Type declaration

##### query

> **query**: [`SearchLinkedinServicesParams`](#searchlinkedinservicesparams)

##### findEmail?

> `optional` **findEmail**: `boolean`

***

### ErrorResponse

> **ErrorResponse**: `object`

#### Type declaration

##### error

> **error**: `string`

##### message

> **message**: `string`

##### status

> **status**: `number`

***

### LinkedInAd

> **LinkedInAd**: `object`

#### Type declaration

##### id

> **id**: `string`

##### variants

> **variants**: `object`[]

##### about

> **about**: `object`

###### about.format

> **format**: `string` \| `null`

###### about.advertiserName

> **advertiserName**: `string` \| `null`

###### about.advertiserUrl

> **advertiserUrl**: `string` \| `null`

###### about.paidBy

> **paidBy**: `string` \| `null`

###### about.ranFrom?

> `optional` **ranFrom**: `string` \| `null`

###### about.ranTo?

> `optional` **ranTo**: `string` \| `null`

##### impressions

> **impressions**: `object`

###### impressions.total?

> `optional` **total**: `string` \| `null`

###### impressions.byCountry?

> `optional` **byCountry**: `object`[]

##### targeting

> **targeting**: `object`

###### targeting.segments

> **segments**: `object`[]

###### targeting.parameters

> **parameters**: `object`[]

***

### LinkedinAdShort

> **LinkedinAdShort**: `object`

#### Type declaration

##### id

> **id**: `string`

##### advertiser

> **advertiser**: `object`

###### advertiser.name

> **name**: `string`

###### advertiser.imageUrl

> **imageUrl**: `string`

###### advertiser.headline

> **headline**: `string`

##### content

> **content**: `object`

###### content.headline

> **headline**: `string` \| `null`

###### content.commentary

> **commentary**: `string` \| `null`

###### content.pageUrl

> **pageUrl**: `string`

###### content.imageUrl

> **imageUrl**: `string` \| `null`

###### content.message?

> `optional` **message**: `string`

###### content.messageAuthor?

> `optional` **messageAuthor**: `string`

##### creativeType

> **creativeType**: `string`

***

### LinkedinEventShort

> **LinkedinEventShort**: `object`

#### Type declaration

##### id

> **id**: `string`

##### linkedinUrl

> **linkedinUrl**: `string` \| `null`

##### name

> **name**: `string` \| `null`

##### date

> **date**: `string` \| `null`

When the event starts, as LinkedIn displays it, e.g. "Wed, Oct 21, 6:00 PM CDT" or
"Tomorrow, 9:00 AM UTC". The time zone shown is not necessarily the event's: `getEvent`
returns the exact time.

##### location

> **location**: `string` \| `null`

"Online", or the venue's name and address.

##### organizer

> **organizer**: `string` \| `null`

Name of the organizer, a company or a member.

##### attendees

> **attendees**: `string` \| `null`

The attendee count as LinkedIn displays it, e.g. "22 attendees".

##### summary

> **summary**: `string` \| `null`

The event's description.

##### image

> **image**: `string` \| `null`

URL of the event's cover image.

***

### LinkedinEventProfile

> **LinkedinEventProfile**: `object`

A member an event names: its organizer or a speaker.

#### Type declaration

##### id

> **id**: `string` \| `null`

The member's profile ID, e.g. "ACoAAA5TIz4B…"; `getProfile` takes it as `profileId`.

##### linkedinUrl

> **linkedinUrl**: `string` \| `null`

##### firstName

> **firstName**: `string` \| `null`

##### lastName

> **lastName**: `string` \| `null`

##### headline

> **headline**: `string` \| `null`

##### picture

> **picture**: `string` \| `null`

URL of the member's photo.

***

### LinkedinEventTime

> **LinkedinEventTime**: `object`

#### Type declaration

##### date

> **date**: `string`

ISO 8601 date-time string.

##### timestamp

> **timestamp**: `number`

Milliseconds since the epoch.

***

### LinkedinEvent

> **LinkedinEvent**: `object`

#### Type declaration

##### id

> **id**: `string`

##### linkedinUrl

> **linkedinUrl**: `string`

##### vanityName

> **vanityName**: `string` \| `null`

##### name

> **name**: `string` \| `null`

##### description

> **description**: `string` \| `null`

##### startsAt

> **startsAt**: [`LinkedinEventTime`](#linkedineventtime) \| `null`

##### endsAt

> **endsAt**: [`LinkedinEventTime`](#linkedineventtime) \| `null`

Null when the organizer set no end time.

##### timeZone

> **timeZone**: `string` \| `null`

The event's time zone as LinkedIn names it, e.g. "AMERICA_CHICAGO" or "ETC_UTC".

##### displayTime

> **displayTime**: `string` \| `null`

The event's time as LinkedIn displays it, e.g. "Oct 21, 2026, 6:00 PM - 8:00 PM CDT". The
time zone shown is not necessarily the event's: `startsAt` and `endsAt` are exact.

##### status

> **status**: `"FUTURE"` \| `"ONGOING"` \| `"PAST"` \| `null`

##### cancelled

> **cancelled**: `boolean`

##### privateEvent

> **privateEvent**: `boolean`

##### broadcastTool

> **broadcastTool**: `"LINKEDIN_LIVE_VIDEO"` \| `"LINKEDIN_LIVE_AUDIO"` \| `"LINKEDIN_INTERACTIVE_MEETING"` \| `null`

How the event is streamed on LinkedIn; null for an event held in person or elsewhere online.

##### externalUrl

> **externalUrl**: `string` \| `null`

Link of an event held outside LinkedIn.

##### address

> **address**: \{ `line1`: `string` \| `null`; `line2`: `string` \| `null`; `line3`: `string` \| `null`; `line4`: `string` \| `null`; `city`: `string` \| `null`; `geographicArea`: `string` \| `null`; `postalCode`: `string` \| `null`; `country`: `string` \| `null`; \} \| `null`

Where an in-person event takes place.

###### Type declaration

\{ `line1`: `string` \| `null`; `line2`: `string` \| `null`; `line3`: `string` \| `null`; `line4`: `string` \| `null`; `city`: `string` \| `null`; `geographicArea`: `string` \| `null`; `postalCode`: `string` \| `null`; `country`: `string` \| `null`; \}

`null`

##### venueDetails

> **venueDetails**: `string` \| `null`

The venue as the organizer describes it.

##### attendees

> **attendees**: `string` \| `null`

The attendee count as LinkedIn displays it, e.g. "22 attendees".

##### organizer

> **organizer**: \{ `type`: `"company"`; `id`: `string` \| `null`; `linkedinUrl`: `string` \| `null`; `name`: `string` \| `null`; `logo`: `string` \| `null`; \} \| `object` & [`LinkedinEventProfile`](#linkedineventprofile) \| `null`

###### Type declaration

\{ `type`: `"company"`; `id`: `string` \| `null`; `linkedinUrl`: `string` \| `null`; `name`: `string` \| `null`; `logo`: `string` \| `null`; \}

`object` & [`LinkedinEventProfile`](#linkedineventprofile)

`null`

##### speakers

> **speakers**: [`LinkedinEventProfile`](#linkedineventprofile)[]

##### image

> **image**: `string` \| `null`

URL of the event's cover image.

##### post

> **post**: \{ `urn`: `string` \| `null`; `linkedinUrl`: `string` \| `null`; `text`: `string` \| `null`; `likes`: `number` \| `null`; `comments`: `number` \| `null`; `shares`: `number` \| `null`; \} \| `null`

The LinkedIn post that announces the event.

***

### LinkedinTypeaheadSuggestion

> **LinkedinTypeaheadSuggestion**: `object`

A suggestion of LinkedIn's search bar.

#### Type declaration

##### type

> **type**: `string`

`query` for a suggested search; for an entity `company`, `school` or `profile`.

##### title

> **title**: `string`

The suggested search, or the entity's name: in lower case among the search bar's own
suggestions, as written among those of one `type`.

##### subtitle

> **subtitle**: `string` \| `null`

What LinkedIn shows under the title: "Company • IT Services and IT Consulting", "School • US",
a member's headline, "in Jobs" for a suggested job search.

##### id

> **id**: `string` \| `null`

The entity's ID: the company ID of a company or school, the profile ID of a member. `getCompany`
takes a company's as `companyId`, `getProfile` a member's as `profileId`.

##### urn

> **urn**: `string` \| `null`

The entity's URN: "urn:li:company:…" for a company, "urn:li:organization:…" for a school,
"urn:li:member:…" for a member.

##### linkedinUrl

> **linkedinUrl**: `string` \| `null`

The company or school page, or the member's profile: by profile ID when LinkedIn gives no
public identifier, as always among the suggestions of one `type`.

##### image

> **image**: `string` \| `null`

URL of the entity's logo or photo.

***

### ApiItemResponse\<TItem\>

> **ApiItemResponse**\<`TItem`\>: [`BaseApiResponse`](#baseapiresponse) & `object`

#### Type declaration

##### element

> **element**: `TItem`

#### Type Parameters

• **TItem**

***

### ApiPagination

> **ApiPagination**: `object`

#### Type declaration

##### totalPages

> **totalPages**: `number`

##### totalElements

> **totalElements**: `number`

##### pageNumber

> **pageNumber**: `number`

##### previousElements

> **previousElements**: `number`

##### pageSize

> **pageSize**: `number`

##### paginationToken?

> `optional` **paginationToken**: `string` \| `null`

##### totalResultCount?

> `optional` **totalResultCount**: `number`

##### hasNextPage?

> `optional` **hasNextPage**: `boolean`

Whether there are more results after this page, for searches LinkedIn gives no count for
(their `totalPages` and `totalElements` are 0), such as `searchJobsV2`.

***

### ApiListResponse\<TItem\>

> **ApiListResponse**\<`TItem`\>: [`BaseApiResponse`](#baseapiresponse) & `object`

#### Type declaration

##### pagination

> **pagination**: [`ApiPagination`](#apipagination) \| `null`

##### elements

> **elements**: `TItem`[]

#### Type Parameters

• **TItem**

***

### CreateConcurrentQueuesOptions

> **CreateConcurrentQueuesOptions**: `object`

#### Type declaration

##### id?

> `optional` **id**: `string`
