export interface PersonStructuredData {
  readonly name: string;
  readonly jobTitle: string;
  readonly url: string;
  readonly sameAs: readonly string[];
  readonly alumniOf?: readonly string[];
}

export interface SeoConfiguration {
  readonly defaultTitle: string;
  readonly titleTemplate: string;
  readonly defaultDescription: string;
  readonly locale: string;
  readonly socialImage?: `/${string}`;
}
