import { ListingScraperConfig } from '../base';

export interface BaseFetchParams {
  addHeaders?: Record<string, string>;
  cookie?: string;
  proxy?: string;
  userAgent?: string;
  sessionId?: string;
  /** @internal */
  desiredAccountId?: string;
  /** @internal */
  requiredAccountId?: string;
  usePrivatePool?: boolean;
  /** @internal */
  overridePath?: string;
  includeFields?: string[];
}

export interface GetLinkedInProfileParams {
  url?: string;
  publicIdentifier?: string;
  profileId?: string;
  query?: string;
  findEmail?: boolean;
  skipSmtp?: boolean;
  main?: boolean;
}

export interface GetLinkedinProfileByEmailParams {
  /** A work email address, e.g. `john.smith@acme.com`. */
  email: string;
  /** The person's first name, if known: replaces the first name read from the email address. */
  firstName?: string;
  /** The person's last name, if known: replaces the last name read from the email address. */
  lastName?: string;
}

export interface SearchLinkedInProfilesParams {
  currentCompany?: string | string[];
  currentCompanyId?: string | string[];
  currentCompanyUniversalName?: string | string[];
  pastCompany?: string | string[];
  pastCompanyId?: string | string[];
  pastCompanyUniversalName?: string | string[];
  school?: string | string[];
  schoolId?: string | string[];
  schoolUniversalName?: string | string[];
  geoId?: string | string[];
  location?: string | string[];
  industryId?: string | string[];
  search?: string;
  title?: string;
  firstName?: string;
  lastName?: string;
  keywordsCompany?: string;
  keywordsSchool?: string;
  followerOf?: string | string[];
  connectionOf?: string | string[];
  page?: number;
}

export type LsnCompanyHeadcount =
  | 'self-employed'
  | '1-10'
  | '11-50'
  | '51-200'
  | '201-500'
  | '501-1000'
  | '1001-5000'
  | '5001-10000'
  | '10001+';

export interface SearchLinkedInSalesNavLeadsParams {
  currentCompanies?: string | string[];
  pastCompanies?: string | string[];
  schools?: string | string[];
  locations?: string | string[];
  geoIds?: string | string[];
  search?: string;
  page?: number;
  salesNavUrl?: string;
  currentJobTitles?: string | string[];
  pastJobTitles?: string | string[];
  firstNames?: string | string[];
  lastNames?: string | string[];
  industryIds?: string | string[];
  /**
   * Map:
  {
    "1": "Less than 1 year",
    "2": "1 to 2 years",
    "3": "3 to 5 years",
    "4": "6 to 10 years",
    "5": "More than 10 years"
  }
   */
  yearsAtCurrentCompanyIds?: string | string[];
  /**
   * Map:
  {
    "1": "Less than 1 year",
    "2": "1 to 2 years",
    "3": "3 to 5 years",
    "4": "6 to 10 years",
    "5": "More than 10 years"
  }
   */
  yearsOfExperienceIds?: string | string[];
  /**
   * Map: {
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
   */
  seniorityLevelIds?: string | string[];
  /**
   * Map:
   * {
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
   */
  functionIds?: string | string[];

  recentlyChangedJobs?: boolean;
  postedOnLinkedin?: boolean;

  /**
   * Map:
   * {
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
   */
  profileLanguages?: string | string[];

  /**
   * Map:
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
   */
  companyHeadcount?: LsnCompanyHeadcount | LsnCompanyHeadcount[];
  companyHeadquarterLocations?: string | string[];

  excludeCurrentCompanies?: string | string[];
  excludePastCompanies?: string | string[];
  excludeLocations?: string | string[];
  excludeGeoIds?: string | string[];
  excludeSchools?: string | string[];
  excludeCurrentJobTitles?: string[];
  excludePastJobTitles?: string[];
  excludeIndustryIds?: string | string[];
  excludeSeniorityLevelIds?: string | string[];
  excludeFunctionIds?: string | string[];
  excludeCompanyHeadquarterLocations?: string | string[];

  /** @internal */
  skipSnRequest?: boolean;
}

export type LinkedinLsnSearchAccountQueryRange = {
  min?: number;
  max?: number;
};

export interface SearchLinkedInSalesNavAccountParams {
  search?: string;
  page?: number;

  headquarterLocations?: string | string[];
  headquarterGeoIds?: string | string[];
  industryIds?: string | string[];

  /**
   * Available options:
   * "self-employed", "1-10", "11-50", "51-200", "201-500", "501-1000", "1001-5000", "5001-10000", "10001+"
   */
  companyHeadcount?: string | string[];

  /**
   * Format: `min-max`. Example: `1-10`
   */
  companyHeadcountGrowth?: string;
  /**
   * Format: `min-max;currency`. Example: `1-10;USD`
   */
  annualRevenue?: string;

  /**
   * Available options:
   * "1-50", "51-100", "101-1000", "1001-5000", "5001+",
   */
  numOfFollowers?: string | string[];

  /**
   * Format: `min-max;department`. Example: `1-10;Accounting`.
   *
   * Full department list:
   * 'Accounting', 'Administrative', 'Arts and Design', 'Business Development', 'Community and Social Services', 'Consulting', 'Education', 'Engineering', 'Entrepreneurship', 'Finance', 'Healthcare Services', 'Human Resources', 'Information Technology', 'Legal', 'Marketing', 'Media and Communication', 'Military and Protective Services', 'Operations', 'Product Management', 'Program and Project Management', 'Purchasing', 'Quality Assurance', 'Real Estate', 'Research', 'Sales', 'Support'
   */
  departmentHeadcount?: string;
  /**
   * Format: `min-max;department`. Example: `1-10;Accounting`
   */
  departmentHeadcountGrowth?: string;

  /**
   * Available options:
   * "HIRING_ON_LINKEDIN"
   */
  jobOpportunities?: string | string[];

  /**
   * Available options:
   * "SENIOR_LEADERSHIP_CHANGES_LAST_3_MONTHS", "FUNDING_EVENTS_PAST_12_MONTHS"
   */
  accountActivities?: string | string[];

  /**
   * Available options:
   * "MODERATE_OR_HIGH_INTENT"
   */
  buyerIntentRelation?: string | string[];

  /**
   * Available options:
   * "50", "51_100", "101_250", "251_500"
   */
  fortune?: string | string[];

  postalCodes?: string | string[];
  technologiesUsed?: string | string[];

  excludeHeadquarterLocations?: string | string[];
  excludeHeadquarterGeoIds?: string | string[];
  excludeIndustryIds?: string | string[];
  excludeCompanyHeadcount?: string | string[];

  salesNavUrl?: string;

  /** @internal */
  skipSnRequest?: boolean;
}

export interface SearchLinkedinServicesParams {
  search?: string;
  page?: number;
  location?: string;
  geoId?: string;
}

export interface GetLinkedinCompanyParams {
  universalName?: string;
  url?: string;
  companyId?: string;
  search?: string;
  query?: string;
  location?: string;
  scrapePeopleTab?: boolean;
}

export interface SearchLinkedinAdsParams {
  searchUrl?: string;
  accountOwner?: string | null;
  keyword?: string | null;
  countries?: string[] | string | null;
  dateOption?:
    | 'last-30-days'
    | 'current-month'
    | 'current-year'
    | 'last-year'
    | 'custom-date-range'
    | null;
  startdate?: string | null;
  enddate?: string | null;
  paginationToken?: string | null;
}
export interface GetLinkedinAdParams {
  adId?: string;
  url?: string;
}

export type LinkedinCompanySize =
  | '1-10'
  | '11-50'
  | '51-200'
  | '201-500'
  | '501-1000'
  | '1001-5000'
  | '5001-10000'
  | '10001+';

export interface SearchLinkedinCompaniesParams {
  geoId?: string;
  location?: string;
  search?: string;
  page?: number;
  companySize?: LinkedinCompanySize | LinkedinCompanySize[];
  industryId?: string | string[] | number | number[];
}

export interface GetLinkedinCompanyPeopleStats {
  query?: string;
}

export interface GetLinkedinCompanyInsights {
  query?: string;
}

export interface GetLinkedinSalesNavigatorAccount {
  query?: string;
}

export interface GetLinkedinJobParams {
  jobId?: string;
  url?: string;
  withCompany?: boolean;
}

export type LinkedinSalaryRange =
  | '40k+'
  | '60k+'
  | '80k+'
  | '100k+'
  | '120k+'
  | '140k+'
  | '160k+'
  | '180k+'
  | '200k+';

export type LinkedinJobType = 'full-time' | 'part-time' | 'contract' | 'internship';
export type LinkedinWorkplaceType = 'office' | 'hybrid' | 'remote';
export type ExperienceLevel =
  | 'internship'
  | 'entry'
  | 'associate'
  | 'mid-senior'
  | 'director'
  | 'executive';

export interface SearchLinkedinJobsParams {
  search?: string;
  company?: string | string[];
  companyId?: string | string[];
  companyUniversalName?: string | string[];
  location?: string;
  geoId?: string;
  sortBy?: 'date' | 'relevance';
  workplaceType?: LinkedinWorkplaceType | LinkedinWorkplaceType[];
  employmentType?: LinkedinJobType | LinkedinJobType[];
  experienceLevel?: ExperienceLevel | ExperienceLevel[];
  under10Applicants?: boolean;
  easyApply?: boolean;
  postedLimit?: '1h' | '24h' | 'week' | 'month';
  page?: number;
  salary?: LinkedinSalaryRange | LinkedinSalaryRange[];
  functionId?: string | string[];
}

/** Employment types of LinkedIn's semantic job search (`searchJobsV2`). */
export type LinkedinJobTypeV2 = 'full-time' | 'part-time' | 'contract' | 'internship' | 'volunteer';
/** Experience levels of LinkedIn's semantic job search (`searchJobsV2`). */
export type ExperienceLevelV2 = 'entry' | 'senior' | 'manager' | 'director' | 'executive';

/**
 * Search of LinkedIn's semantic job search (`searchJobsV2`). It has no industry, job function
 * or salary filter and no sorting: those parameters, and values its filters do not offer, are
 * answered with status 400.
 */
export interface SearchLinkedinJobsV2Params {
  /**
   * Keywords, up to 500 characters. LinkedIn matches them by meaning: results include related
   * job titles, and quoted phrases are not matched exactly.
   */
  search: string;
  /**
   * Location as text, e.g. "United States" or "Berlin". A location (this or `geoId`) is required:
   * the search does not search worldwide.
   */
  location?: string;
  /** Location as a LinkedIn Geo ID (the API's /linkedin/geo-id-search finds it); overrides `location`. */
  geoId?: string;
  /** Company page URLs, company IDs or company names (a name is matched to a company). */
  company?: string | string[];
  companyId?: string | string[];
  companyUniversalName?: string | string[];
  workplaceType?: LinkedinWorkplaceType | LinkedinWorkplaceType[];
  employmentType?: LinkedinJobTypeV2 | LinkedinJobTypeV2[];
  experienceLevel?: ExperienceLevelV2 | ExperienceLevelV2[];
  postedLimit?: '24h' | 'week' | 'month';
  under10Applicants?: boolean;
  /** Easy Apply jobs only; there is no filter for jobs without Easy Apply. */
  easyApply?: true;
  /** Page number from 1 to 40, 25 jobs a page. A page with fewer than 25 jobs is the last. */
  page?: number;
}

export type ScrapePostedLimitOptions =
  | '1h'
  | '24h'
  | 'week'
  | 'month'
  | '3months'
  | '6months'
  | 'year';

export interface SearchLinkedinPostsParams {
  search?: string;
  page?: number;
  sortBy?: 'date' | 'relevance';
  postedLimit?: '24h' | 'week' | 'month';
  targetUrl?: string | string[];
  scrapePostedLimit?: ScrapePostedLimitOptions;
  profile?: string | string[];
  companyId?: string | string[];
  profileId?: string | string[];
  company?: string | string[];
  companyUniversalName?: string | string[];
  profilePublicIdentifier?: string | string[];
  authorsCompany?: string | string[];
  authorsCompanyUniversalName?: string | string[];
  authorsCompanyId?: string | string[];
  group?: string;
  paginationToken?: string | null;
  mentioningMember?: string | string[];
  mentioningCompany?: string | string[];
  contentType?:
    | 'videos'
    | 'images'
    | 'jobs'
    | 'live_videos'
    | 'documents'
    | 'collaborative_articles';
  authorsIndustryId?: string | string[];
  authorKeywords?: string;
  contextCountry?: 'us' | 'gb' | 'de' | 'fr';
}

export interface GetProfilePostsParams {
  profile?: string;
  profileId?: string;
  profilePublicIdentifier?: string;
  page?: number;
  paginationToken?: string;
  scrapePostedLimit?: ScrapePostedLimitOptions;
  contextCountry?: 'us' | 'gb' | 'de' | 'fr';
}

export interface GetCompanyPostsParams {
  company?: string;
  companyId?: string;
  companyUniversalName?: string;
  page?: number;
  paginationToken?: string;
  scrapePostedLimit?: ScrapePostedLimitOptions;
  contextCountry?: 'us' | 'gb' | 'de' | 'fr';
}

export interface GetLinkedinPostParams {
  post?: string | number;
  targetUrl?: string;
}
export interface GetLinkedinPostCommentParams {
  url?: string | number;
}

export interface GetLinkedinPostReactionsParams {
  post: string | number;
  page?: number;
  paginationToken?: string | null;
  sortBy?: 'date' | 'relevance';
}

export interface GetLinkedinPostCommentReactionsParams {
  url: string | number;
  page?: number;
}

export interface GetLinkedinPostCommentsParams {
  post: string | number;
  page?: number;
  paginationToken?: string | null;
  sortBy?: 'date' | 'relevance';
  postedLimit?: '24h' | 'week' | 'month';
}

export interface GetLinkedinPostCommentRepliesParams {
  url: string | number;
  paginationToken?: string | null;
  postedLimit?: '24h' | 'week' | 'month';
}

export interface GetLinkedinProfileCommentsParams {
  targetUrl?: string;
  profile?: string;
  profileId?: string;
  profilePublicIdentifier?: string;
  company?: string;
  companyId?: string;
  companyUniversalName?: string;
  page?: number;
  paginationToken?: string | null;
  postedLimit?: '24h' | 'week' | 'month';
}

export interface GetLinkedinProfileReactionsParams {
  targetUrl?: string;
  profile?: string;
  profileId?: string;
  profilePublicIdentifier?: string;
  company?: string;
  companyId?: string;
  companyUniversalName?: string;
  page?: number;
  paginationToken?: string | null;
}

export interface SearchLinkedinEventsParams {
  /** Keywords to search events for. */
  search: string;
  /** Page number; a page holds 50 events. */
  page?: number;
}

export interface GetLinkedinEventParams {
  /**
   * URL of the event, with its ID or its vanity name, e.g.
   * `https://www.linkedin.com/events/7523060148135907328/`.
   */
  url?: string;
  /** ID of the event, e.g. `7523060148135907328`. */
  eventId?: string;
}

export interface SearchLinkedinTypeaheadParams {
  /** The text typed into LinkedIn's search bar, up to 100 characters. */
  search: string;
  /**
   * Suggestions of one type only, 100 a page. Without it, the search bar's own suggestions: up
   * to 8 of every type, suggested searches included, in one page.
   */
  type?: 'company' | 'school' | 'profile';
  /** Page number of one type's suggestions, from 1 to 20; only 1 without `type`. */
  page?: number;
}

export type Profile = {
  id: string;
  publicIdentifier: string;
  lastName: string;
  firstName: string;
  /** The member's pronouns, e.g. "he/him"; null when not set. */
  pronoun: string | null;
  headline: string;
  about: string;
  /**
   * The About text in the profile's primary language and in English, when the member wrote both
   * and they differ; `about` is the English one.
   */
  multiLocaleAbout?: Array<{ about: string; locale: string }>;
  linkedinUrl: string;
  photo: string;
  emails: string[];
  websites: string[];
  registeredAt: string;
  topSkills: string;
  connectionsCount: number;
  followerCount: number;
  openToWork: boolean;
  /**
   * The profile's "Open to work" card, when it shows one to everyone. Its job titles, other
   * locations and start date are only on LinkedIn's details page.
   */
  openToWorkCard?: {
    /** "Everyone on LinkedIn". */
    visibility: string | null;
    /** The locations the card names (the first preferred one). */
    locations: string[];
    /** How many more preferred locations there are ("+2 more"). */
    moreLocations: number;
    /** "On-site", "Hybrid", "Remote". */
    workplaceTypes: string[];
    detailsUrl: string | null;
    /** The card's text as shown. */
    description: string | null;
  } | null;
  hiring: boolean;
  /** The profile's "Hiring" card: the role the member hires for. */
  hiringCard?: {
    jobTitle: string | null;
    companyName: string | null;
    location: string | null;
    /** "On-site", "Hybrid", "Remote". */
    workplaceType: string | null;
    /** How long ago the job was posted, as the card says it: "903 days ago". */
    postedAgo: string | null;
    jobUrl: string | null;
    jobId: string | null;
    /** The card's text as shown. */
    description: string | null;
  } | null;
  location: {
    linkedinText: string;
    countryCode: string;
    parsed: {
      text: string;
      countryCode: string;
      regionCode: string | null;
      country: string;
      countryFull: string;
      state: string;
      city: string;
    };
  };
  currentPosition: Array<{
    companyName: string;
  }>;
  experience: Array<{
    companyName: string;
    duration: string;
    position: string;
    location: string;
    /** LinkedIn geo id of the position's location ("102194656"); null when it has none. */
    geoId?: string | null;
    companyLink: string;
    description: string;
    startDate: { text: string; month?: string; year?: number } | null;
    endDate: { text: string; month?: string; year?: number } | null;
    employmentType: string;
    /**
     * The title in every language the member wrote it in, on profiles with more than one
     * language; absent for a single language. `position` is the English title, else the one in
     * the profile's primary language.
     */
    multiLocalePosition?: Array<{ position: string; locale: string }>;
    /** The description in every language the member wrote it in, as `multiLocalePosition`. */
    multiLocaleDescription?: Array<{ description: string; locale: string }>;
    /** The company name the member wrote per language, when the languages differ. */
    multiLocaleCompanyName?: Array<{ companyName: string; locale: string }>;
    /** The location the member wrote per language, when the languages differ. */
    multiLocaleLocation?: Array<{ location: string; locale: string }>;
  }>;
  education: Array<{
    title: string;
    link: string;
    degree: string;
    /**
     * The grade the member gave for this education ("Grade", "Note" in German), as written:
     * "1,0 (898 / 900 Points)"; null when none is given.
     */
    grade?: string | null;
    startDate: { text: string; month?: string; year?: number } | null;
    endDate: { text: string; month?: string; year?: number } | null;
    /** The school name the member wrote per language, when the languages differ. */
    multiLocaleSchoolName?: Array<{ schoolName: string; locale: string }>;
    /**
     * The degree in every language the member wrote it in, on profiles with more than one
     * language; absent for a single language. `degree` is the English one, else the primary's.
     */
    multiLocaleDegree?: Array<{ degree: string; locale: string }>;
    /** The field of study in every language the member wrote it in, as `multiLocaleDegree`. */
    multiLocaleFieldOfStudy?: Array<{ fieldOfStudy: string; locale: string }>;
    /** The description in every language the member wrote it in, as `multiLocaleDegree`. */
    multiLocaleDescription?: Array<{ description: string; locale: string }>;
    /** The grade in every language the member wrote it in, as `multiLocaleDegree`. */
    multiLocaleGrade?: Array<{ grade: string; locale: string }>;
    /** The grade and the activities and societies in every language the member wrote either in. */
    multiLocaleInsights?: Array<{ insights: string; locale: string }>;
  }>;
  certifications: Array<{
    title: string;
    issuedAt: string;
    issuedBy: string;
    issuedByLink: string;
  }>;
  /**
   * Apps the member connected to the profile (Duolingo, LinkedIn Recruiter, …), which LinkedIn
   * shows with the licenses & certifications; they are not part of `certifications`.
   */
  connectedApps?: Array<{
    name: string;
    /** The app the data comes from: "LinkedIn". */
    sourcedFrom: string;
    /** The month shown next to the source: "Oct 2026". */
    sourcedAt: string | null;
    companyLinkedinUrl: string | null;
  }>;
  receivedRecommendations: Array<{
    givenBy: string;
    givenAt: string;
    givenByLink: string;
    description: string;
  }>;
  /**
   * Recommendations the member wrote for others: the first entries the profile shows, up to the
   * first 20 when the profile has many received recommendations.
   */
  givenRecommendations?: Array<{
    givenTo: string;
    givenAt: string | null;
    givenToLink: string;
    givenToHeadline: string | null;
    description: string | null;
  }>;
  skills: Array<{
    name: string;
  }>;
  languages: Array<{
    language: string;
    proficiency: string;
  }>;
  projects: Array<{
    title: string;
    description: string;
    startDate: { text: string; month?: string; year?: number } | null;
    endDate: { text: string; month?: string; year?: number } | null;
  }>;
  publications: Array<{
    title: string;
    publishedAt: string;
    description: string;
    link: string;
  }>;
  honorsAndAwards: {
    title: string;
    issuedBy: string | null;
    issuedAt: string | null;
    description: string | null;
    mediaName?: string | null;
    mediaDescription?: string | null;
    mediaUrl?: string | null;
    associatedWith: string | null;
    associatedWithLink: string | null;
  }[];
  courses: {
    title: string;
    associatedWith?: string | null;
    associatedWithLink?: string | null;
  }[];
  featured: {
    images: string[];
    link: string;
    title: string;
    subtitle: string;
  };
  verified: boolean;
  moreProfiles: {
    id: string;
    firstName: string;
    lastName: string;
    position: string | null;
    publicIdentifier: string;
    linkedinUrl: string;
  }[];
};

export type ProfileShort = {
  id: string;
  publicIdentifier: string;
  name?: string;
  position?: string;
  location?: {
    linkedinText?: string;
  };
  linkedinUrl?: string;
  photo?: string;
  hidden?: boolean;
};

export type ProfileServiceShort = {
  id: string;
  name?: string;
  position?: string;
  location?: {
    linkedinText?: string;
  };
  linkedinProfileUrl?: string;
  picture?: string;
  services: string[];
  summary?: string;
  objectUrn: string;
};

export type Company = {
  id: string;
  universalName: string;
  name?: string;
  tagline?: string;
  website?: string;
  linkedinUrl?: string;
  logo?: string;
  foundedOn?: {
    month?: string | null;
    year?: number;
    day?: string | null;
  };
  employeeCount?: number;
  employeeCountRange?: {
    start?: number;
    end?: number;
  };
  followerCount?: number;
  description?: string;
  locations?: Array<{
    headquarter?: boolean;
    description?: string | null;
    country?: string;
    geographicArea?: string;
    city?: string;
    postalCode?: string | null;
    line2?: string | null;
    line1?: string;
    parsed?: {
      text?: string;
      countryCode?: string;
      regionCode?: string | null;
      country?: string;
      countryFull?: string;
      state?: string;
      city?: string;
    };
  }>;
  specialities?: string[];
  industries?: {
    id: string;
    name: string;
  }[];
  logos?: Array<{
    url?: string;
    width?: number;
    height?: number;
    expiresAt?: number;
  }>;
  backgroundCovers?: Array<{
    url?: string;
    width?: number;
    height?: number;
    expiresAt?: number;
  }>;
  active?: boolean;
  jobSearchUrl?: string;
  phone?: {
    number: string;
    extension?: string | null;
  };
  crunchbaseFundingData?: {
    numberOfFundingRounds?: number;
    lastFundingRound?: {
      localizedFundingType?: string;
      leadInvestors?: Array<Record<string, never>>; // Empty object type
      moneyRaised?: {
        amount?: string;
        currencyCode?: string;
      };
      fundingRoundUrl?: string;
      announcedOn?: {
        month?: number;
        year?: number;
        day?: number;
      };
      numberOfOtherInvestors?: number;
      investorsUrl?: string;
    };
    organizationUrl?: string;
    updatedAt?: number;
    fundingRoundsUrl?: string;
  };
  pageVerified?: boolean;
  similarOrganizations?: CompanyShort[];
};

export type CompanyShort = {
  id: string;
  universalName: string;
  linkedinUrl: string;
  name?: string;
  industries?: string;
  location?: {
    linkedinText?: string;
  };
  followers?: string;
  summary?: string;
  logo?: string;
};

export type CompanyPeopleStats = {
  id: string;
  universalName: string;
  linkedinUrl: string;
  peopleStats?: {
    statTitle?: string;
    values?: {
      title?: string;
      count?: number;
    }[];
  }[];
};

export type Job = {
  id: string;
  title?: string;
  url?: string;
  jobState?: string;
  postedDate?: string; // ISO 8601 date-time string
  descriptionText?: string;
  descriptionHtml?: string;
  location?: {
    linkedinText?: string;
    postalAddress?: string | null;
    parsed?: {
      text?: string;
      countryCode?: string;
      regionCode?: string | null;
      country?: string;
      countryFull?: string;
      state?: string;
      city?: string;
    };
  };
  employmentType?: 'full_time' | 'part_time' | 'contract' | 'internship';
  workplaceType?: 'on_site' | 'hybrid' | 'remote';
  workRemoteAllowed?: boolean;
  easyApplyUrl?: string;
  applicants?: number;
  company: Company;
  salary: {
    text: string;
    min: number;
    max: number;
    currency: string;
    payPeriod: string;
    compensationType: string;
    compensationSource: string;
    providedByEmployer: boolean;
  } | null;
  views?: number;
  expireAt?: string; // ISO 8601 date-time string
  new?: boolean;
  jobApplicationLimitReached?: boolean;
  applicantTrackingSystem?: string;
  experienceLevel?: string;
};

export type JobShort = {
  id: string;
  url?: string;
  title?: string;
  postedDate?: string; // ISO 8601 date-time string
  company?: CompanyShort;
  location?: {
    linkedinText?: string;
  };
  easyApply?: boolean;
};

/** A job of LinkedIn's semantic job search (`searchJobsV2`), as its results list shows it. */
export type JobShortV2 = {
  id: string;
  url: string;
  title: string | null;
  /** The company's name and logo URL; its page is in the job's details (`getJob`). */
  company: { name: string; logo: string | null } | null;
  location: {
    /** The location as LinkedIn shows it, e.g. "Boston, MA (Remote)". */
    linkedinText: string | null;
  };
  /** From the label after the location; null without one. */
  workplaceType: 'remote' | 'hybrid' | 'on_site' | null;
  /**
   * When the job was posted, as LinkedIn shows it, e.g. "5 hours ago" or "3 weeks ago". The
   * exact time is in the job's details (`getJob`).
   */
  postedAgo: string | null;
  /** The pay range LinkedIn shows, e.g. "$125K/yr - $222K/yr". */
  salary: string | null;
  /** The benefits LinkedIn shows, e.g. "Medical, Vision, Dental, 401(k)". */
  benefits: string | null;
  easyApply: boolean;
  /** LinkedIn's "Be an early applicant". */
  earlyApplicant: boolean;
  /** LinkedIn marks the job as verified. */
  verified: boolean;
  /** LinkedIn's other notes on the job, e.g. "Actively reviewing applicants". */
  insights: string[];
};

export type PostShort = {
  id: string;
  linkedinUrl: string;
  content?: string;
  contentAttributes: {
    start: number;
    end: number;
    type: string;
    hyperlink?: string;
    textLink?: string;
  }[];
  author: {
    id?: string | null;
    universalName?: string | null;
    publicIdentifier?: string | null;
    type?: 'company' | 'profile';
    name?: string;
    linkedinUrl?: string;
    info?: string;
    website?: string | null;
    websiteLabel?: string | null;
    avatar?: {
      url: string;
      width: number;
      height: number;
      expiresAt: number;
    };
  };
  article: {
    title: string | null;
    subtitle: string | null;
    link: string | null;
    linkLabel: string | null;
    description: string | null;
    image: string | null;
  } | null;
  postedAt: {
    timestamp: number;
    date: string;
    postedAgoShort: string;
    postedAgoText: string;
  };
  postImages?: {
    url: string;
    width: number;
    height: number;
    expiresAt: number;
  }[];
  repostId?: string | null;
  repost?: PostShort;
  repostedBy?: {
    name: string;
    publicIdentifier?: string;
    universalName?: string;
    linkedinUrl: string;
  };
  newsletterUrl?: string;
  newsletterTitle?: string;
  socialContent?: {
    hideCommentsCount: boolean;
    hideReactionsCount: boolean;
    hideSocialActivityCounts: boolean;
    hideShareAction: boolean;
    hideSendAction: boolean;
    hideRepostsCount: boolean;
    hideViewsCount: boolean;
    hideReactAction: boolean;
    hideCommentAction: boolean;
    shareUrl: string;
    showContributionExperience: boolean;
    showSocialDetail: boolean;
  };
  engagement?: {
    likes: number;
    comments: number;
    shares: number;
    reactions: {
      type: string;
      count: number;
    }[];
  };
  comments?: PostComment[];
  reactions?: PostReaction[];
};

export type PostReaction = {
  id: string;
  reactionType: string;
  postId: string;
  actor: {
    id: string;
    name: string;
    linkedinUrl: string;
    position: string;
    image: {
      url: string;
      width: number;
      height: number;
      expiresAt: number;
    };
  };
};

export type ProfileReaction = {
  id: string;
  action: string;
  postId: string;
  linkedinUrl: string;
  createdAt: string;
  createdAtTimestamp: number;
  actor: {
    id: string;
    linkedinUrl: string;
    picture: string;
  };
  post: PostShort;
};

export type PostComment = {
  id: string;
  linkedinUrl: string;
  commentary: string;
  createdAt: string;
  postId: string;
  actor: {
    id: string;
    name: string;
    linkedinUrl: string;
    position: string;
    pictureUrl: string;
    universalName?: string | null;
    type: 'profile' | 'company';
    picture: {
      url: string;
      width: number;
      height: number;
      expiresAt: number;
    };
  };
  replies?: PostComment[];
  createdAtTimestamp: number;
  pinned?: boolean | null;
  contributed?: boolean | null;
  edited?: boolean | null;
};

export type ScrapeLinkedinJobsParams = {
  query: SearchLinkedinJobsParams;
} & ListingScraperConfig<JobShort, Job>;

export type ScrapeLinkedinJobsV2Params = {
  query: SearchLinkedinJobsV2Params;
} & ListingScraperConfig<JobShortV2, Job>;

export type ScrapeLinkedinCompaniesParams = {
  query: SearchLinkedinCompaniesParams;
  scrapePeopleTab?: boolean;
} & ListingScraperConfig<CompanyShort, Company>;

export type ScrapeLinkedinProfilesParams = {
  query: SearchLinkedInProfilesParams;
  findEmail?: boolean;
} & ListingScraperConfig<ProfileShort, Profile>;

export type ScrapeLinkedinSalesNavLeadsParams = {
  query: BaseFetchParams & SearchLinkedInSalesNavLeadsParams;
  findEmail?: boolean;
  warnPageLimit?: boolean;
} & ListingScraperConfig<ProfileShort, Profile>;

export type ScrapeLinkedinPostsParams = {
  query: SearchLinkedinPostsParams;
} & ListingScraperConfig<PostShort, PostShort>;

export type ScrapeLinkedinPostReactionsParams = {
  query: GetLinkedinPostReactionsParams;
} & ListingScraperConfig<PostReaction, PostReaction>;

export type ScrapeLinkedinPostCommentsParams = {
  query: GetLinkedinPostCommentsParams;
} & ListingScraperConfig<PostComment, PostComment>;

export type ScrapeLinkedinPostCommentRepliesParams = {
  query: GetLinkedinPostCommentRepliesParams;
} & ListingScraperConfig<PostComment, PostComment>;

export type ScrapeLinkedinProfileCommentsParams = {
  query: GetLinkedinProfileCommentsParams;
} & ListingScraperConfig<PostComment, PostComment>;

export type ScrapeLinkedinProfileReactionsParams = {
  query: GetLinkedinProfileReactionsParams;
} & ListingScraperConfig<ProfileReaction, ProfileReaction>;

export type ScrapeLinkedinServicesParams = {
  query: SearchLinkedinServicesParams;
  findEmail?: boolean;
} & ListingScraperConfig<ProfileServiceShort, ProfileServiceShort & Profile>;

export type ErrorResponse = {
  error: string;
  message: string;
  status: number;
};

export type LinkedInAd = {
  id: string;
  variants: {
    advertiser: {
      name: string | null;
      linkedinUrl: string | undefined;
      imageUrl: string | null;
      headline: string | null;
    };
    content: {
      commentary: string | null;
      imageUrl: string | null;
      videoThumbnailUrl?: string | null;
      videoSource?: any;
      targetUrl: string | null;
      headline: string | null;
      ctaLabel: string | null;
      slides?: {
        imageUrl: string | null;
        targetUrl: string | null;
        title?: string | null;
      }[];
    };
    creativeType: string | null;
  }[];
  about: {
    format: string | null;
    advertiserName: string | null;
    advertiserUrl: string | null;
    paidBy: string | null;
    ranFrom?: string | null;
    ranTo?: string | null;
  };
  impressions: {
    total?: string | null;
    byCountry?: {
      name: string | null;
      percentage: string | null;
    }[];
  };
  targeting: {
    segments: {
      name: string;
      includes: string[];
      excludes: string[];
    }[];
    parameters: {
      name: string;
      targeted: boolean;
      excluded: boolean;
    }[];
  };
};

export type LinkedinAdShort = {
  id: string;
  advertiser: {
    name: string;
    imageUrl: string;
    headline: string;
  };
  content: {
    headline: string | null;
    commentary: string | null;
    pageUrl: string;
    imageUrl: string | null;
    message?: string;
    messageAuthor?: string;
  };
  creativeType: string;
};

export type LinkedinEventShort = {
  id: string;
  linkedinUrl: string | null;
  name: string | null;
  /**
   * When the event starts, as LinkedIn displays it, e.g. "Wed, Oct 21, 6:00 PM CDT" or
   * "Tomorrow, 9:00 AM UTC". The time zone shown is not necessarily the event's: `getEvent`
   * returns the exact time.
   */
  date: string | null;
  /** "Online", or the venue's name and address. */
  location: string | null;
  /** Name of the organizer, a company or a member. */
  organizer: string | null;
  /** The attendee count as LinkedIn displays it, e.g. "22 attendees". */
  attendees: string | null;
  /** The event's description. */
  summary: string | null;
  /** URL of the event's cover image. */
  image: string | null;
};

/** A member an event names: its organizer or a speaker. */
export type LinkedinEventProfile = {
  /** The member's profile ID, e.g. "ACoAAA5TIz4B…"; `getProfile` takes it as `profileId`. */
  id: string | null;
  linkedinUrl: string | null;
  firstName: string | null;
  lastName: string | null;
  headline: string | null;
  /** URL of the member's photo. */
  picture: string | null;
};

export type LinkedinEventTime = {
  /** ISO 8601 date-time string. */
  date: string;
  /** Milliseconds since the epoch. */
  timestamp: number;
};

export type LinkedinEvent = {
  id: string;
  linkedinUrl: string;
  vanityName: string | null;
  name: string | null;
  description: string | null;
  startsAt: LinkedinEventTime | null;
  /** Null when the organizer set no end time. */
  endsAt: LinkedinEventTime | null;
  /** The event's time zone as LinkedIn names it, e.g. "AMERICA_CHICAGO" or "ETC_UTC". */
  timeZone: string | null;
  /**
   * The event's time as LinkedIn displays it, e.g. "Oct 21, 2026, 6:00 PM - 8:00 PM CDT". The
   * time zone shown is not necessarily the event's: `startsAt` and `endsAt` are exact.
   */
  displayTime: string | null;
  status: 'FUTURE' | 'ONGOING' | 'PAST' | null;
  cancelled: boolean;
  privateEvent: boolean;
  /** How the event is streamed on LinkedIn; null for an event held in person or elsewhere online. */
  broadcastTool:
    | 'LINKEDIN_LIVE_VIDEO'
    | 'LINKEDIN_LIVE_AUDIO'
    | 'LINKEDIN_INTERACTIVE_MEETING'
    | null;
  /** Link of an event held outside LinkedIn. */
  externalUrl: string | null;
  /** Where an in-person event takes place. */
  address: {
    line1: string | null;
    line2: string | null;
    line3: string | null;
    line4: string | null;
    city: string | null;
    geographicArea: string | null;
    postalCode: string | null;
    /** Country code, e.g. "US". */
    country: string | null;
  } | null;
  /** The venue as the organizer describes it. */
  venueDetails: string | null;
  /** The attendee count as LinkedIn displays it, e.g. "22 attendees". */
  attendees: string | null;
  organizer:
    | {
        type: 'company';
        id: string | null;
        linkedinUrl: string | null;
        name: string | null;
        /** URL of the company's logo. */
        logo: string | null;
      }
    | ({ type: 'profile' } & LinkedinEventProfile)
    | null;
  speakers: LinkedinEventProfile[];
  /** URL of the event's cover image. */
  image: string | null;
  /** The LinkedIn post that announces the event. */
  post: {
    urn: string | null;
    linkedinUrl: string | null;
    text: string | null;
    likes: number | null;
    comments: number | null;
    shares: number | null;
  } | null;
};

/** A suggestion of LinkedIn's search bar. */
export type LinkedinTypeaheadSuggestion = {
  /** `query` for a suggested search; for an entity `company`, `school` or `profile`. */
  type: string;
  /**
   * The suggested search, or the entity's name: in lower case among the search bar's own
   * suggestions, as written among those of one `type`.
   */
  title: string;
  /**
   * What LinkedIn shows under the title: "Company • IT Services and IT Consulting", "School • US",
   * a member's headline, "in Jobs" for a suggested job search.
   */
  subtitle: string | null;
  /**
   * The entity's ID: the company ID of a company or school, the profile ID of a member. `getCompany`
   * takes a company's as `companyId`, `getProfile` a member's as `profileId`.
   */
  id: string | null;
  /**
   * The entity's URN: "urn:li:company:…" for a company, "urn:li:organization:…" for a school,
   * "urn:li:member:…" for a member.
   */
  urn: string | null;
  /**
   * The company or school page, or the member's profile: by profile ID when LinkedIn gives no
   * public identifier, as always among the suggestions of one `type`.
   */
  linkedinUrl: string | null;
  /** URL of the entity's logo or photo. */
  image: string | null;
};
