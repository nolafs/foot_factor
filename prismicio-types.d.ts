import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

/**
 * Content for Author documents
 */
interface AuthorDocumentData {
	/**
	 * Profile Image field in *Author*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: author.profile_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	profile_image: prismic.ImageField<never>;
	
	/**
	 * Name field in *Author*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: author.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Description field in *Author*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: author.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Email field in *Author*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: author.email
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	email: prismic.KeyTextField;
	
	/**
	 * Link field in *Author*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: author.link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Author document from Prismic
 *
 * - **API ID**: `author`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AuthorDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<AuthorDocumentData>, "author", Lang>;

/**
 * Item in *Case Studies → Tags*
 */
export interface CaseStudiesDocumentDataTagsItem {
	/**
	 * Tag field in *Case Studies → Tags*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.tags[].tag
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	tag: ContentRelationshipFieldWithData<[{"id":"post_tags","fields":["name"]}]>;
}

type CaseStudiesDocumentDataSlicesSlice = TestimonialSlice | CallToActionSlice | MediaSectionSlice | SectionSlice

/**
 * Content for Case Studies documents
 */
interface CaseStudiesDocumentData {
	/**
	 * Feature Image field in *Case Studies*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.feature_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	feature_image: prismic.ImageField<never>;
	
	/**
	 * Featured field in *Case Studies*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: case_studies.featured
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	featured: prismic.BooleanField;
	
	/**
	 * Publishing Date field in *Case Studies*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.publishing_date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	publishing_date: prismic.DateField;
	
	/**
	 * Author field in *Case Studies*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.author
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	author: ContentRelationshipFieldWithData<[{"id":"author","fields":["profile_image","name","link"]}]>;
	
	/**
	 * Client Name field in *Case Studies*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.client_name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	client_name: prismic.KeyTextField;
	
	/**
	 * Client Age field in *Case Studies*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.client_age
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	client_age: prismic.NumberField;
	
	/**
	 * Activity field in *Case Studies*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.activity
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	activity: prismic.KeyTextField;
	
	/**
	 * Condition field in *Case Studies*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.condition
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	condition: ContentRelationshipFieldWithData<[{"id":"condition","fields":["title"]}]>;
	
	/**
	 * Category field in *Case Studies*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"id":"condition_category","fields":["name"]}]>;
	
	/**
	 * Excerpt field in *Case Studies*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.excerpt
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	excerpt: prismic.KeyTextField;
	
	/**
	 * Tags field in *Case Studies*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.tags[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	tags: prismic.GroupField<Simplify<CaseStudiesDocumentDataTagsItem>>;
	
	/**
	 * Slice Zone field in *Case Studies*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<CaseStudiesDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Case Studies*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: case_studies.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Case Studies*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: case_studies.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Case Studies*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Case Studies document from Prismic
 *
 * - **API ID**: `case_studies`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CaseStudiesDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<CaseStudiesDocumentData>, "case_studies", Lang>;

/**
 * Item in *Condition → Tags*
 */
export interface ConditionDocumentDataTagsItem {
	/**
	 * Tag field in *Condition → Tags*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition.tags[].tag
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	tag: ContentRelationshipFieldWithData<[{"id":"post_tags","fields":["name"]}]>;
}

type ConditionDocumentDataSlicesSlice = MediaSectionSlice | CallToActionSlice | FaqsSlice | SectionSlice

/**
 * Content for Condition documents
 */
interface ConditionDocumentData {
	/**
	 * Feature Image field in *Condition*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition.feature_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	feature_image: prismic.ImageField<never>;
	
	/**
	 * Featured field in *Condition*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: condition.featured
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	featured: prismic.BooleanField;
	
	/**
	 * Author field in *Condition*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition.author
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	author: ContentRelationshipFieldWithData<[{"id":"author","fields":["profile_image","name","link"]}]>;
	
	/**
	 * Title field in *Condition*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Category field in *Condition*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"id":"condition_category","fields":["name","image"]}]>;
	
	/**
	 * Excerpt field in *Condition*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition.excerpt
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	excerpt: prismic.KeyTextField;
	
	/**
	 * Tags field in *Condition*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition.tags[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	tags: prismic.GroupField<Simplify<ConditionDocumentDataTagsItem>>;
	
	/**
	 * Slice Zone field in *Condition*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ConditionDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Condition*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: condition.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Condition*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: condition.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Condition*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Condition document from Prismic
 *
 * - **API ID**: `condition`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ConditionDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ConditionDocumentData>, "condition", Lang>;

/**
 * Content for Condition Category documents
 */
interface ConditionCategoryDocumentData {
	/**
	 * Image field in *Condition Category*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition_category.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Name field in *Condition Category*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition_category.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Description field in *Condition Category*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition_category.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
	
	/**
	 * Weight field in *Condition Category*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition_category.weight
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	weight: prismic.NumberField;
	
	/**
	 * Card Style field in *Condition Category*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: condition_category.card_style
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	card_style: prismic.SelectField<"default" | "center" | "left">;
}

/**
 * Condition Category document from Prismic
 *
 * - **API ID**: `condition_category`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ConditionCategoryDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ConditionCategoryDocumentData>, "condition_category", Lang>;

type ConditionsDocumentDataSlicesSlice = ReviewsSlice | ListSlice | CallToActionSlice | FaqsSlice

/**
 * Item in *Conditions → Social Cards*
 */
export interface ConditionsDocumentDataSocialCardsItem {
	/**
	 * Social Card Image field in *Conditions → Social Cards*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: conditions.social_cards[].social_card_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	social_card_image: prismic.ImageField<never>;
	
	/**
	 * Social Card Title field in *Conditions → Social Cards*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: conditions.social_cards[].social_card_title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	social_card_title: prismic.KeyTextField;
	
	/**
	 * Social Card description  field in *Conditions → Social Cards*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: conditions.social_cards[].social_card_description
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	social_card_description: prismic.KeyTextField;
}

/**
 * Content for Conditions documents
 */
interface ConditionsDocumentData {
	/**
	 * Title field in *Conditions*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: conditions.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Lead field in *Conditions*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: conditions.lead
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Slice Zone field in *Conditions*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: conditions.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ConditionsDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Conditions*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: conditions.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Conditions*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: conditions.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Conditions*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: conditions.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Social Cards field in *Conditions*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: conditions.social_cards[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	social_cards: prismic.GroupField<Simplify<ConditionsDocumentDataSocialCardsItem>>;
}

/**
 * Conditions document from Prismic
 *
 * - **API ID**: `conditions`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ConditionsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<ConditionsDocumentData>, "conditions", Lang>;

/**
 * Content for FAQ documents
 */
interface FaqDocumentData {
	/**
	 * Show on FAQs field in *FAQ*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: faq.show_on_faqs
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_on_faqs: prismic.BooleanField;
	
	/**
	 * Category field in *FAQ*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"id":"faq_category","fields":["name"]}]>;
	
	/**
	 * Heading field in *FAQ*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *FAQ*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq.body
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
}

/**
 * FAQ document from Prismic
 *
 * - **API ID**: `faq`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type FaqDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<FaqDocumentData>, "faq", Lang>;

/**
 * Content for Faq Category documents
 */
interface FaqCategoryDocumentData {
	/**
	 * Name field in *Faq Category*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq_category.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
}

/**
 * Faq Category document from Prismic
 *
 * - **API ID**: `faq_category`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type FaqCategoryDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<FaqCategoryDocumentData>, "faq_category", Lang>;

/**
 * Item in *Guide → Tags*
 */
export interface GuideDocumentDataTagsItem {
	/**
	 * Tag field in *Guide → Tags*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.tags[].tag
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	tag: ContentRelationshipFieldWithData<[{"id":"post_tags","fields":["name"]}]>;
}

type GuideDocumentDataSlicesSlice = ListSlice | VerticalStepsWithImagesSlice | CaseStudiesSlice | TestimonialSlice | SoleDeconstructSlice | ReviewsSlice | FaqsSlice | MediaSectionSlice | SectionSlice | IconNavListSlice | CallToActionSlice

/**
 * Item in *Guide → Keywords*
 */
export interface GuideDocumentDataKeywordsItem {
	/**
	 * word field in *Guide → Keywords*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.keywords[].word
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	word: prismic.KeyTextField;
}

/**
 * Content for Guide documents
 */
interface GuideDocumentData {
	/**
	 * Name field in *Guide*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Feature Image field in *Guide*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.feature_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	feature_image: prismic.ImageField<"master" | "thumb">;
	
	/**
	 * Featured field in *Guide*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: guide.featured
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	featured: prismic.BooleanField;
	
	/**
	 * Publishing Date field in *Guide*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.publishing_date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	publishing_date: prismic.DateField;
	
	/**
	 * Author field in *Guide*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.author
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	author: ContentRelationshipFieldWithData<[{"id":"author","fields":["name","link","description","profile_image"]}]>;
	
	/**
	 * Category field in *Guide*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"id":"condition_category","fields":["name"]}]>;
	
	/**
	 * Description field in *Guide*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * File field in *Guide*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.file
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	file: prismic.LinkToMediaField<prismic.FieldState, never>;
	
	/**
	 * Tags field in *Guide*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.tags[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	tags: prismic.GroupField<Simplify<GuideDocumentDataTagsItem>>;
	
	/**
	 * Slice Zone field in *Guide*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<GuideDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Guide*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: guide.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Guide*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: guide.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Guide*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Keywords field in *Guide*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.keywords[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	keywords: prismic.GroupField<Simplify<GuideDocumentDataKeywordsItem>>;
}

/**
 * Guide document from Prismic
 *
 * - **API ID**: `guide`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type GuideDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<GuideDocumentData>, "guide", Lang>;

type HomeDocumentDataSlicesSlice = CaseStudiesSlice | ListSlice | MediaSectionSlice | SectionSlice | HeroSlice | TestimonialSlice | FaqsSlice | CallToActionSlice

/**
 * Content for Home documents
 */
interface HomeDocumentData {
	/**
	 * Slice Zone field in *Home*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomeDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: home.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Home*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: home.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Home*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Home document from Prismic
 *
 * - **API ID**: `home`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomeDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomeDocumentData>, "home", Lang>;

type LegalDocumentDataSlicesSlice = never

/**
 * Content for Legal documents
 */
interface LegalDocumentData {
	/**
	 * Title field in *Legal*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: legal.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Last Update field in *Legal*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: legal.last_update
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	last_update: prismic.DateField;
	
	/**
	 * Body field in *Legal*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: legal.body
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Legal*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: legal.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<LegalDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Legal*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: legal.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Legal*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: legal.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Legal*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: legal.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Legal document from Prismic
 *
 * - **API ID**: `legal`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type LegalDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<LegalDocumentData>, "legal", Lang>;

/**
 * Item in *Make Booking → Appointment Type*
 */
export interface MakeBookingDocumentDataAppointmentTypeItem {
	/**
	 * Label field in *Make Booking → Appointment Type*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: make_booking.appointment_type[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Value field in *Make Booking → Appointment Type*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: make_booking.appointment_type[].value
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	value: prismic.KeyTextField;
}

/**
 * Item in *Make Booking → Call To Actions*
 */
export interface MakeBookingDocumentDataCallToActionsItem {
	/**
	 * Header field in *Make Booking → Call To Actions*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: make_booking.call_to_actions[].header
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	header: prismic.KeyTextField;
	
	/**
	 * Body field in *Make Booking → Call To Actions*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: make_booking.call_to_actions[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link field in *Make Booking → Call To Actions*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: make_booking.call_to_actions[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Make Booking documents
 */
interface MakeBookingDocumentData {
	/**
	 * Header field in *Make Booking*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: make_booking.header
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	header: prismic.KeyTextField;
	
	/**
	 * Appointment Type field in *Make Booking*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: make_booking.appointment_type[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	appointment_type: prismic.GroupField<Simplify<MakeBookingDocumentDataAppointmentTypeItem>>;
	
	/**
	 * Call To Actions field in *Make Booking*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: make_booking.call_to_actions[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	call_to_actions: prismic.GroupField<Simplify<MakeBookingDocumentDataCallToActionsItem>>;
}

/**
 * Make Booking document from Prismic
 *
 * - **API ID**: `make_booking`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type MakeBookingDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<MakeBookingDocumentData>, "make_booking", Lang>;

/**
 * Item in *Navigation Bar → Navigation Items*
 */
export interface NavigationBarDocumentDataNavigationItemsItem {
	/**
	 * Navigation Item field in *Navigation Bar → Navigation Items*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_bar.navigation_items[].navigation_item
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	navigation_item: prismic.ContentRelationshipField<"navigation_element"> | prismic.ContentRelationshipField<"navigation_mega_menu_item">;
}

/**
 * Content for Navigation Bar documents
 */
interface NavigationBarDocumentData {
	/**
	 * Navigation Items field in *Navigation Bar*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_bar.navigation_items[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	navigation_items: prismic.GroupField<Simplify<NavigationBarDocumentDataNavigationItemsItem>>;
}

/**
 * Navigation Bar document from Prismic
 *
 * - **API ID**: `navigation_bar`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type NavigationBarDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<NavigationBarDocumentData>, "navigation_bar", Lang>;

/**
 * Item in *Navigation Element → Subs*
 */
export interface NavigationElementDocumentDataSubsItem {
	/**
	 * Default field in *Navigation Element → Subs*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: navigation_element.subs[].default
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	default: prismic.BooleanField;
	
	/**
	 * id field in *Navigation Element → Subs*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element.subs[].id
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	id: prismic.KeyTextField;
	
	/**
	 * Icon field in *Navigation Element → Subs*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element.subs[].icon
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	icon: prismic.ImageField<never>;
	
	/**
	 * Label field in *Navigation Element → Subs*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element.subs[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Subtitle field in *Navigation Element → Subs*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element.subs[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subtitle: prismic.KeyTextField;
	
	/**
	 * Image field in *Navigation Element → Subs*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element.subs[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Description field in *Navigation Element → Subs*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element.subs[].description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Link field in *Navigation Element → Subs*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element.subs[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Navigation Element documents
 */
interface NavigationElementDocumentData {
	/**
	 * Icon field in *Navigation Element*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element.icon
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	icon: prismic.ImageField<never>;
	
	/**
	 * Label field in *Navigation Element*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element.label
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Link field in *Navigation Element*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element.link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Subs field in *Navigation Element*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element.subs[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	subs: prismic.GroupField<Simplify<NavigationElementDocumentDataSubsItem>>;
}

/**
 * Navigation Element document from Prismic
 *
 * - **API ID**: `navigation_element`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type NavigationElementDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<NavigationElementDocumentData>, "navigation_element", Lang>;

/**
 * Content for Navigation Element Simple documents
 */
interface NavigationElementSimpleDocumentData {
	/**
	 * Image field in *Navigation Element Simple*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element_simple.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Icon field in *Navigation Element Simple*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element_simple.icon
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	icon: prismic.ImageField<never>;
	
	/**
	 * Link field in *Navigation Element Simple*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_element_simple.link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Navigation Element Simple document from Prismic
 *
 * - **API ID**: `navigation_element_simple`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type NavigationElementSimpleDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<NavigationElementSimpleDocumentData>, "navigation_element_simple", Lang>;

/**
 * Item in *Navigation Item → Links*
 */
export interface NavigationItemDocumentDataLinksItem {
	/**
	 * Service field in *Navigation Item → Links*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_item.links[].service
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	service: ContentRelationshipFieldWithData<[{"id":"services","fields":["heading","lead","thumb"]}]>;
	
	/**
	 * Treatment field in *Navigation Item → Links*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_item.links[].treatment
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	treatment: ContentRelationshipFieldWithData<[{"id":"treatment","fields":["heading","lead","thumb"]}]>;
	
	/**
	 * Orthotic field in *Navigation Item → Links*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_item.links[].othotic
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	othotic: ContentRelationshipFieldWithData<[{"id":"orthotics","fields":["heading","lead","thumb"]}]>;
	
	/**
	 * Navigation item field in *Navigation Item → Links*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_item.links[].navigation_item
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	navigation_item: ContentRelationshipFieldWithData<[{"id":"navigation_element_simple","fields":["image","icon","link"]}]>;
}

/**
 * Content for Navigation Item documents
 */
interface NavigationItemDocumentData {
	/**
	 * Links field in *Navigation Item*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_item.links[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	links: prismic.GroupField<Simplify<NavigationItemDocumentDataLinksItem>>;
}

/**
 * Navigation Item document from Prismic
 *
 * - **API ID**: `navigation_item`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type NavigationItemDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<NavigationItemDocumentData>, "navigation_item", Lang>;

/**
 * Item in *Navigation Mega Menu Item → Subs*
 */
export interface NavigationMegaMenuItemDocumentDataSubsItem {
	/**
	 * Image field in *Navigation Mega Menu Item → Subs*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_mega_menu_item.subs[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Icon field in *Navigation Mega Menu Item → Subs*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_mega_menu_item.subs[].icon
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	icon: prismic.ImageField<never>;
	
	/**
	 * Label field in *Navigation Mega Menu Item → Subs*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_mega_menu_item.subs[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Subtitle field in *Navigation Mega Menu Item → Subs*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_mega_menu_item.subs[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subtitle: prismic.KeyTextField;
	
	/**
	 * Description field in *Navigation Mega Menu Item → Subs*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_mega_menu_item.subs[].description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Link field in *Navigation Mega Menu Item → Subs*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_mega_menu_item.subs[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

type NavigationMegaMenuItemDocumentDataSlicesSlice = MegamenuSlice

/**
 * Content for Navigation Mega Menu Item documents
 */
interface NavigationMegaMenuItemDocumentData {
	/**
	 * Icon field in *Navigation Mega Menu Item*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_mega_menu_item.icon
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	icon: prismic.ImageField<never>;
	
	/**
	 * Label field in *Navigation Mega Menu Item*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_mega_menu_item.label
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Link field in *Navigation Mega Menu Item*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_mega_menu_item.link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Subs field in *Navigation Mega Menu Item*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_mega_menu_item.subs[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	subs: prismic.GroupField<Simplify<NavigationMegaMenuItemDocumentDataSubsItem>>;
	
	/**
	 * Slice Zone field in *Navigation Mega Menu Item*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation_mega_menu_item.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<NavigationMegaMenuItemDocumentDataSlicesSlice>;
}

/**
 * Navigation Mega Menu Item document from Prismic
 *
 * - **API ID**: `navigation_mega_menu_item`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type NavigationMegaMenuItemDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<NavigationMegaMenuItemDocumentData>, "navigation_mega_menu_item", Lang>;

type OrthoticsDocumentDataSlicesSlice = IconNavListSlice | ListSlice | MediaSectionSlice | ReviewsSlice | SoleDeconstructSlice | FaqsSlice | CallToActionSlice | SectionSlice | TestimonialSlice | HeroSlice

/**
 * Content for Orthotics documents
 */
interface OrthoticsDocumentData {
	/**
	 * Subheading field in *Orthotics*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: orthotics.subheading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subheading: prismic.KeyTextField;
	
	/**
	 * Heading field in *Orthotics*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: orthotics.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *Orthotics*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: orthotics.lead
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	lead: prismic.RichTextField;
	
	/**
	 * Description field in *Orthotics*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: orthotics.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
	
	/**
	 * Image field in *Orthotics*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: orthotics.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Thumb field in *Orthotics*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: orthotics.thumb
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	thumb: prismic.ImageField<never>;
	
	/**
	 * Category field in *Orthotics*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: orthotics.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"id":"post_category","fields":["name"]}]>;
	
	/**
	 * Slice Zone field in *Orthotics*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: orthotics.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<OrthoticsDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Orthotics*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: orthotics.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Orthotics*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: orthotics.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Orthotics*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: orthotics.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Orthotics document from Prismic
 *
 * - **API ID**: `orthotics`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type OrthoticsDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<OrthoticsDocumentData>, "orthotics", Lang>;

type PageDocumentDataSlicesSlice = ContactFormSectionSlice | ReviewsSlice | LocationMapCalloutSlice | VerticalStepsWithImagesSlice | CaseStudiesSlice | TestimonialsSlice | TimelineSlice | IconNavListSlice | TeamCarouselSlice | MediaSectionSlice | ListSlice | SectionSlice | TestimonialSlice | HeroSlice | CallToActionSlice | FaqsSlice

/**
 * Content for Page documents
 */
interface PageDocumentData {
	/**
	 * Slice Zone field in *Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.slices[]
	 * - **Tab**: Page
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: My title for Search Engine
	 * - **API ID Path**: page.meta_title
	 * - **Tab**: SEO Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: The description that will appear in search engine
	 * - **API ID Path**: page.meta_description
	 * - **Tab**: SEO Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.meta_image
	 * - **Tab**: SEO Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Page document from Prismic
 *
 * - **API ID**: `page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PageDocumentData>, "page", Lang>;

/**
 * Content for Post Category documents
 */
interface PostCategoryDocumentData {
	/**
	 * Name field in *Post Category*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Category Name
	 * - **API ID Path**: post_category.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
}

/**
 * Post Category document from Prismic
 *
 * - **API ID**: `post_category`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PostCategoryDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PostCategoryDocumentData>, "post_category", Lang>;

/**
 * Content for Post Tags documents
 */
interface PostTagsDocumentData {
	/**
	 * Name field in *Post Tags*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post_tags.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
}

/**
 * Post Tags document from Prismic
 *
 * - **API ID**: `post_tags`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PostTagsDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PostTagsDocumentData>, "post_tags", Lang>;

/**
 * Item in *Posts → Tags*
 */
export interface PostsDocumentDataTagsItem {
	/**
	 * Tag field in *Posts → Tags*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.tags[].tag
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	tag: prismic.ContentRelationshipField<"post_tags">;
}

type PostsDocumentDataSlicesSlice = never

/**
 * Item in *Posts → Keywords*
 */
export interface PostsDocumentDataKeywordsItem {
	/**
	 * Word field in *Posts → Keywords*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.keywords[].word
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	word: prismic.KeyTextField;
}

/**
 * Content for Posts documents
 */
interface PostsDocumentData {
	/**
	 * Feature Image field in *Posts*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.feature_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	feature_image: prismic.ImageField<never>;
	
	/**
	 * Featured field in *Posts*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: posts.featured
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	featured: prismic.BooleanField;
	
	/**
	 * Author field in *Posts*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.author
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	author: prismic.ContentRelationshipField<"author">;
	
	/**
	 * Category field in *Posts*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: prismic.ContentRelationshipField<"post_category">;
	
	/**
	 * Publishing Date field in *Posts*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.publishing_date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	publishing_date: prismic.DateField;
	
	/**
	 * Title field in *Posts*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: posts.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Excerpt field in *Posts*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Excerpt
	 * - **API ID Path**: posts.excerpt
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	excerpt: prismic.RichTextField;
	
	/**
	 * Content field in *Posts*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Post body content
	 * - **API ID Path**: posts.content
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Tags field in *Posts*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.tags[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	tags: prismic.GroupField<Simplify<PostsDocumentDataTagsItem>>;
	
	/**
	 * Slice Zone field in *Posts*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PostsDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Posts*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.meta_title
	 * - **Tab**: SEO & Meta Data
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Posts*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.meta_description
	 * - **Tab**: SEO & Meta Data
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Posts*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.meta_image
	 * - **Tab**: SEO & Meta Data
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Keywords field in *Posts*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: posts.keywords[]
	 * - **Tab**: SEO & Meta Data
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	keywords: prismic.GroupField<Simplify<PostsDocumentDataKeywordsItem>>;
}

/**
 * Posts document from Prismic
 *
 * - **API ID**: `posts`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PostsDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PostsDocumentData>, "posts", Lang>;

type ServicesDocumentDataSlicesSlice = SoleDeconstructSlice | ReviewsSlice | CaseStudiesSlice | IconNavListSlice | MediaSectionSlice | ListSlice | CallToActionSlice | VerticalStepsWithImagesSlice | FaqsSlice | SectionSlice

/**
 * Content for Services documents
 */
interface ServicesDocumentData {
	/**
	 * Heading field in *Services*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *Services*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.lead
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Thumb field in *Services*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.thumb
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	thumb: prismic.ImageField<never>;
	
	/**
	 * Wave field in *Services*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.wave
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	wave: prismic.SelectField<"default" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8">;
	
	/**
	 * Category field in *Services*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"id":"post_category","fields":["name"]}]>;
	
	/**
	 * Description field in *Services*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
	
	/**
	 * Slice Zone field in *Services*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ServicesDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Services*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: services.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Services*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: services.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Services*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;/**
	 * Heading field in *Services*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.price_heading
	 * - **Tab**: Pricing Table
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	price_heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *Services*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.price_lead
	 * - **Tab**: Pricing Table
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	price_lead: prismic.KeyTextField;
	
	/**
	 * Price field in *Services*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.price
	 * - **Tab**: Pricing Table
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	price: prismic.NumberField;
	
	/**
	 * Features field in *Services*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.price_features
	 * - **Tab**: Pricing Table
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	price_features: prismic.RichTextField;
	
	/**
	 * Has Booking field in *Services*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: services.has_booking
	 * - **Tab**: Pricing Table
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	has_booking: prismic.BooleanField;
	
	/**
	 * Telephone field in *Services*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services.telephone
	 * - **Tab**: Pricing Table
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	telephone: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Services document from Prismic
 *
 * - **API ID**: `services`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ServicesDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ServicesDocumentData>, "services", Lang>;

/**
 * Item in *Settings → Secondary Navigation*
 */
export interface SettingsDocumentDataSecondaryNavigationItem {
	/**
	 * Link field in *Settings → Secondary Navigation*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.secondary_navigation[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Settings → Social Media*
 */
export interface SettingsDocumentDataSocialMediaItem {
	/**
	 * Type field in *Settings → Social Media*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.social_media[].type
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	type: prismic.SelectField<"facebook" | "instagram" | "twitter" | "gitHub" | "youtube" | "tiktok" | "linkedin" | "doctify" | "trustpilot" | "googleBusinessProfile">;
	
	/**
	 * Name field in *Settings → Social Media*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.social_media[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Url field in *Settings → Social Media*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.social_media[].url
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Settings → Contact Form Enquiries*
 */
export interface SettingsDocumentDataContactFormEnquiriesItem {
	/**
	 * Label field in *Settings → Contact Form Enquiries*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.contact_form_enquiries[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Value field in *Settings → Contact Form Enquiries*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.contact_form_enquiries[].value
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	value: prismic.KeyTextField;
	
	/**
	 * Email Template Id field in *Settings → Contact Form Enquiries*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.contact_form_enquiries[].email_template_id
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	email_template_id: prismic.KeyTextField;
}

/**
 * Content for Settings documents
 */
interface SettingsDocumentData {
	/**
	 * Logo field in *Settings*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.logo
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	logo: prismic.ImageField<never>;
	
	/**
	 * Logo Alt field in *Settings*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.logo_alt
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	logo_alt: prismic.ImageField<never>;
	
	/**
	 * Site Name field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.site_name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	site_name: prismic.KeyTextField;
	
	/**
	 * Favicon field in *Settings*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.favicon
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	favicon: prismic.ImageField<never>;/**
	 * Canonical Url field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.canonical_url
	 * - **Tab**: SEO & Meta
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	canonical_url: prismic.KeyTextField;
	
	/**
	 * Share Image field in *Settings*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.share_image
	 * - **Tab**: SEO & Meta
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	share_image: prismic.ImageField<never>;
	
	/**
	 * Meta title field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.meta_title
	 * - **Tab**: SEO & Meta
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.meta_description
	 * - **Tab**: SEO & Meta
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Keywords field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.meta_keywords
	 * - **Tab**: SEO & Meta
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_keywords: prismic.KeyTextField;/**
	 * Footer Logo field in *Settings*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.footer_logo
	 * - **Tab**: Footer
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	footer_logo: prismic.ImageField<never>;
	
	/**
	 * Copyright Line field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.copyright_line
	 * - **Tab**: Footer
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	copyright_line: prismic.KeyTextField;
	
	/**
	 * Secondary Navigation field in *Settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.secondary_navigation[]
	 * - **Tab**: Footer
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	secondary_navigation: prismic.GroupField<Simplify<SettingsDocumentDataSecondaryNavigationItem>>;
	
	/**
	 * Footer Cta Heading field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.footer_cta_heading
	 * - **Tab**: Footer
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	footer_cta_heading: prismic.KeyTextField;
	
	/**
	 * Footer Cta Body field in *Settings*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.footer_cta_body
	 * - **Tab**: Footer
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	footer_cta_body: prismic.RichTextField;
	
	/**
	 * Google Rating field in *Settings*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.google_rating
	 * - **Tab**: Footer
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	google_rating: prismic.ImageField<never>;
	
	/**
	 * Google Widget field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.google_widget
	 * - **Tab**: Footer
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	google_widget: prismic.KeyTextField;/**
	 * Social Media field in *Settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.social_media[]
	 * - **Tab**: Social Media
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	social_media: prismic.GroupField<Simplify<SettingsDocumentDataSocialMediaItem>>;/**
	 * Contact Form Enquiries field in *Settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.contact_form_enquiries[]
	 * - **Tab**: Contact
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	contact_form_enquiries: prismic.GroupField<Simplify<SettingsDocumentDataContactFormEnquiriesItem>>;
	
	/**
	 * Address field in *Settings*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.address
	 * - **Tab**: Contact
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	address: prismic.RichTextField;
	
	/**
	 * Telephone field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.telephone
	 * - **Tab**: Contact
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	telephone: prismic.KeyTextField;
	
	/**
	 * Email field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.email
	 * - **Tab**: Contact
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	email: prismic.KeyTextField;/**
	 * Booking New Patient field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.booking_new_patient
	 * - **Tab**: CRM
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	booking_new_patient: prismic.KeyTextField;
	
	/**
	 * Booking Existing Patient field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.booking_existing_patient
	 * - **Tab**: CRM
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	booking_existing_patient: prismic.KeyTextField;
	
	/**
	 * Booking Referral Patient field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.booking_referral_patient
	 * - **Tab**: CRM
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	booking_referral_patient: prismic.KeyTextField;
	
	/**
	 * Booking Referral Professional field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.booking_referral_professional
	 * - **Tab**: CRM
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	booking_referral_professional: prismic.KeyTextField;
}

/**
 * Settings document from Prismic
 *
 * - **API ID**: `settings`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SettingsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<SettingsDocumentData>, "settings", Lang>;

type TestimonialDocumentDataSlicesSlice = never

/**
 * Content for Testimonial documents
 */
interface TestimonialDocumentData {
	/**
	 * Client Name field in *Testimonial*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.client_name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	client_name: prismic.KeyTextField;
	
	/**
	 * Client Profile Image field in *Testimonial*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.client_profile_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	client_profile_image: prismic.ImageField<never>;
	
	/**
	 * Featured field in *Testimonial*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: testimonial.featured
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	featured: prismic.BooleanField;
	
	/**
	 * Activity field in *Testimonial*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.activity
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	activity: prismic.KeyTextField;
	
	/**
	 * Quote field in *Testimonial*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.quote
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	quote: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Testimonial*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<TestimonialDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Testimonial*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: testimonial.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Testimonial*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: testimonial.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Testimonial*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Testimonial document from Prismic
 *
 * - **API ID**: `testimonial`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TestimonialDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<TestimonialDocumentData>, "testimonial", Lang>;

type TreatmentDocumentDataSlicesSlice = ListSlice | SectionSlice | VerticalStepsWithImagesSlice | MediaSectionSlice | SoleDeconstructSlice | TestimonialSlice | TimelineSlice | TestimonialsSlice | ReviewsSlice | IconNavListSlice | FaqsSlice | CaseStudiesSlice | CallToActionSlice

/**
 * Content for Treatment documents
 */
interface TreatmentDocumentData {
	/**
	 * Heading field in *Treatment*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *Treatment*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.lead
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Description field in *Treatment*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
	
	/**
	 * Service field in *Treatment*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.service
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	service: ContentRelationshipFieldWithData<[{"id":"services","fields":["heading",{"id":"category","customtypes":[{"id":"post_category","fields":["name"]}]}]}]>;
	
	/**
	 * Category field in *Treatment*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"id":"post_category","fields":["name"]}]>;
	
	/**
	 * Wave field in *Treatment*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.wave
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	wave: prismic.SelectField<"default" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8">;
	
	/**
	 * Feature Image field in *Treatment*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.feature_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	feature_image: prismic.ImageField<never>;
	
	/**
	 * Thumb field in *Treatment*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.thumb
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	thumb: prismic.ImageField<never>;
	
	/**
	 * Featured field in *Treatment*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: treatment.featured
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	featured: prismic.BooleanField;
	
	/**
	 * Weight field in *Treatment*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.weight
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	weight: prismic.NumberField;
	
	/**
	 * Slice Zone field in *Treatment*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<TreatmentDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Treatment*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: treatment.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Treatment*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: treatment.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Treatment*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;/**
	 * Price field in *Treatment*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.price
	 * - **Tab**: Pricing
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	price: prismic.NumberField;
	
	/**
	 * Features field in *Treatment*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatment.features
	 * - **Tab**: Pricing
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	features: prismic.RichTextField;
	
	/**
	 * Has Booking field in *Treatment*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: treatment.has_booking
	 * - **Tab**: Pricing
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	has_booking: prismic.BooleanField;
	
	/**
	 * Has Telephone field in *Treatment*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: treatment.has_telephone
	 * - **Tab**: Pricing
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	has_telephone: prismic.BooleanField;
}

/**
 * Treatment document from Prismic
 *
 * - **API ID**: `treatment`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TreatmentDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<TreatmentDocumentData>, "treatment", Lang>;

type TreatmentsDocumentDataSlicesSlice = never

/**
 * Content for Treatments documents
 */
interface TreatmentsDocumentData {
	/**
	 * Title field in *Treatments*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatments.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Lead field in *Treatments*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatments.lead
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Number of Featured field in *Treatments*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatments.number_of_featured
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	number_of_featured: prismic.NumberField;
	
	/**
	 * All Treatment header field in *Treatments*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatments.all_treatment_header
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	all_treatment_header: prismic.KeyTextField;
	
	/**
	 * All Treatment body field in *Treatments*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatments.all_treatment_body
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	all_treatment_body: prismic.KeyTextField;
	
	/**
	 * Slice Zone field in *Treatments*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatments.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<TreatmentsDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Treatments*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: treatments.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Treatments*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: treatments.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Treatments*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: treatments.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Treatments document from Prismic
 *
 * - **API ID**: `treatments`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TreatmentsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<TreatmentsDocumentData>, "treatments", Lang>;

export type AllDocumentTypes = AuthorDocument | CaseStudiesDocument | ConditionDocument | ConditionCategoryDocument | ConditionsDocument | FaqDocument | FaqCategoryDocument | GuideDocument | HomeDocument | LegalDocument | MakeBookingDocument | NavigationBarDocument | NavigationElementDocument | NavigationElementSimpleDocument | NavigationItemDocument | NavigationMegaMenuItemDocument | OrthoticsDocument | PageDocument | PostCategoryDocument | PostTagsDocument | PostsDocument | ServicesDocument | SettingsDocument | TestimonialDocument | TreatmentDocument | TreatmentsDocument;

/**
 * Primary content in *CallToAction → Default → Primary*
 */
export interface CallToActionSliceDefaultPrimary {
	/**
	 * Heading field in *CallToAction → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Body field in *CallToAction → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *CallToAction → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Outline">>;
	
	/**
	 * Image field in *CallToAction → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Has Booking field in *CallToAction → Default → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: call_to_action.default.primary.has_booking
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	has_booking: prismic.BooleanField;
	
	/**
	 * Booking Label field in *CallToAction → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.booking_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	booking_label: prismic.KeyTextField;
}

/**
 * Default variation for CallToAction Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CallToActionSliceDefaultPrimary>, never>;

/**
 * Primary content in *CallToAction → Embed Video → Primary*
 */
export interface CallToActionSliceEmbedVideoPrimary {
	/**
	 * Heading field in *CallToAction → Embed Video → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.embedVideo.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *CallToAction → Embed Video → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.embedVideo.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *CallToAction → Embed Video → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.embedVideo.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Class Name field in *CallToAction → Embed Video → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.embedVideo.primary.class_name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	class_name: prismic.KeyTextField;
	
	/**
	 * Video field in *CallToAction → Embed Video → Primary*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.embedVideo.primary.video
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	video: prismic.EmbedField
}

/**
 * Embed Video variation for CallToAction Slice
 *
 * - **API ID**: `embedVideo`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSliceEmbedVideo = prismic.SharedSliceVariation<"embedVideo", Simplify<CallToActionSliceEmbedVideoPrimary>, never>;

/**
 * Primary content in *CallToAction → cta-two-columns → Primary*
 */
export interface CallToActionSliceCtaTwoColumnsPrimary {
	/**
	 * Heading field in *CallToAction → cta-two-columns → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.ctaTwoColumns.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Body field in *CallToAction → cta-two-columns → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.ctaTwoColumns.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *CallToAction → cta-two-columns → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.ctaTwoColumns.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Outline">>;
	
	/**
	 * Image field in *CallToAction → cta-two-columns → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.ctaTwoColumns.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Has Booking field in *CallToAction → cta-two-columns → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: call_to_action.ctaTwoColumns.primary.has_booking
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	has_booking: prismic.BooleanField;
	
	/**
	 * Booking Label field in *CallToAction → cta-two-columns → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.ctaTwoColumns.primary.booking_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	booking_label: prismic.KeyTextField;
}

/**
 * cta-two-columns variation for CallToAction Slice
 *
 * - **API ID**: `ctaTwoColumns`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSliceCtaTwoColumns = prismic.SharedSliceVariation<"ctaTwoColumns", Simplify<CallToActionSliceCtaTwoColumnsPrimary>, never>;

/**
 * Slice variation for *CallToAction*
 */
type CallToActionSliceVariation = CallToActionSliceDefault | CallToActionSliceEmbedVideo | CallToActionSliceCtaTwoColumns

/**
 * CallToAction Shared Slice
 *
 * - **API ID**: `call_to_action`
 * - **Description**: CallToAction
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSlice = prismic.SharedSlice<"call_to_action", CallToActionSliceVariation>;

/**
 * Primary content in *CaseStudies → Default → Primary*
 */
export interface CaseStudiesSliceDefaultPrimary {
	/**
	 * Heading field in *CaseStudies → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Link field in *CaseStudies → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.default.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Length field in *CaseStudies → Default → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.default.primary.length
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	length: prismic.NumberField;
}

/**
 * Default variation for CaseStudies Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CaseStudiesSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CaseStudiesSliceDefaultPrimary>, never>;

/**
 * Primary content in *CaseStudies → Bento → Primary*
 */
export interface CaseStudiesSliceBentoPrimary {
	/**
	 * Heading field in *CaseStudies → Bento → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.bento.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Link field in *CaseStudies → Bento → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: case_studies.bento.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Bento variation for CaseStudies Slice
 *
 * - **API ID**: `bento`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CaseStudiesSliceBento = prismic.SharedSliceVariation<"bento", Simplify<CaseStudiesSliceBentoPrimary>, never>;

/**
 * Slice variation for *CaseStudies*
 */
type CaseStudiesSliceVariation = CaseStudiesSliceDefault | CaseStudiesSliceBento

/**
 * CaseStudies Shared Slice
 *
 * - **API ID**: `case_studies`
 * - **Description**: CaseStudies
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CaseStudiesSlice = prismic.SharedSlice<"case_studies", CaseStudiesSliceVariation>;

/**
 * Item in *ContactFormSection → Default → Primary → Items*
 */
export interface ContactFormSectionSliceDefaultPrimaryItemsItem {
	/**
	 * Label field in *ContactFormSection → Default → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form_section.default.primary.items[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Value field in *ContactFormSection → Default → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form_section.default.primary.items[].value
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	value: prismic.KeyTextField;
}

/**
 * Item in *ContactFormSection → Booking Form → Primary → Items*
 */
export interface ContactFormSectionSliceBookingFormPrimaryItemsItem {
	/**
	 * Label field in *ContactFormSection → Booking Form → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form_section.bookingForm.primary.items[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Value field in *ContactFormSection → Booking Form → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form_section.bookingForm.primary.items[].value
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	value: prismic.KeyTextField;
}

/**
 * Primary content in *ContactFormSection → Default → Primary*
 */
export interface ContactFormSectionSliceDefaultPrimary {
	/**
	 * Heading field in *ContactFormSection → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form_section.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Items field in *ContactFormSection → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form_section.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<ContactFormSectionSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for ContactFormSection Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactFormSectionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ContactFormSectionSliceDefaultPrimary>, never>;

/**
 * Primary content in *ContactFormSection → Booking Form → Primary*
 */
export interface ContactFormSectionSliceBookingFormPrimary {
	/**
	 * Heading field in *ContactFormSection → Booking Form → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form_section.bookingForm.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Items field in *ContactFormSection → Booking Form → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form_section.bookingForm.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<ContactFormSectionSliceBookingFormPrimaryItemsItem>>;
}

/**
 * Booking Form variation for ContactFormSection Slice
 *
 * - **API ID**: `bookingForm`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactFormSectionSliceBookingForm = prismic.SharedSliceVariation<"bookingForm", Simplify<ContactFormSectionSliceBookingFormPrimary>, never>;

/**
 * Slice variation for *ContactFormSection*
 */
type ContactFormSectionSliceVariation = ContactFormSectionSliceDefault | ContactFormSectionSliceBookingForm

/**
 * ContactFormSection Shared Slice
 *
 * - **API ID**: `contact_form_section`
 * - **Description**: ContactFormSection
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactFormSectionSlice = prismic.SharedSlice<"contact_form_section", ContactFormSectionSliceVariation>;

/**
 * Item in *Faqs → Default → Primary → FAQs*
 */
export interface FaqsSliceDefaultPrimaryFaqsItem {
	/**
	 * FAQ field in *Faqs → Default → Primary → FAQs*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.default.primary.faqs[].faq
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	faq: ContentRelationshipFieldWithData<[{"id":"faq","fields":["body","heading"]}]>;
}

/**
 * Primary content in *Faqs → Default → Primary*
 */
export interface FaqsSliceDefaultPrimary {
	/**
	 * Heading field in *Faqs → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * FAQs field in *Faqs → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.default.primary.faqs[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	faqs: prismic.GroupField<Simplify<FaqsSliceDefaultPrimaryFaqsItem>>;
	
	/**
	 * Has Call to Action field in *Faqs → Default → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: faqs.default.primary.has_cta
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	has_cta: prismic.BooleanField;
	
	/**
	 * Cta Heading field in *Faqs → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.default.primary.cta_heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	cta_heading: prismic.KeyTextField;
	
	/**
	 * Cta Body field in *Faqs → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.default.primary.cta_body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	cta_body: prismic.RichTextField;
	
	/**
	 * Cta Links field in *Faqs → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.default.primary.cta_links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta_links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Accent">>;
}

/**
 * Default variation for Faqs Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FaqsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FaqsSliceDefaultPrimary>, never>;

/**
 * Primary content in *Faqs → Column Collapsible  → Primary*
 */
export interface FaqsSliceColumnCollapsiblePrimary {
	/**
	 * Heading field in *Faqs → Column Collapsible  → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.columnCollapsible.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Subtitle field in *Faqs → Column Collapsible  → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.columnCollapsible.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subtitle: prismic.KeyTextField;
	
	/**
	 * Category field in *Faqs → Column Collapsible  → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.columnCollapsible.primary.category
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"id":"faq_category","fields":["name"]}]>;
	
	/**
	 * Color field in *Faqs → Column Collapsible  → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: default
	 * - **API ID Path**: faqs.columnCollapsible.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"default" | "Primary" | "Secondary" | "Accent", "filled">;
}

/**
 * Column Collapsible  variation for Faqs Slice
 *
 * - **API ID**: `columnCollapsible`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FaqsSliceColumnCollapsible = prismic.SharedSliceVariation<"columnCollapsible", Simplify<FaqsSliceColumnCollapsiblePrimary>, never>;

/**
 * Slice variation for *Faqs*
 */
type FaqsSliceVariation = FaqsSliceDefault | FaqsSliceColumnCollapsible

/**
 * Faqs Shared Slice
 *
 * - **API ID**: `faqs`
 * - **Description**: Faqs
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FaqsSlice = prismic.SharedSlice<"faqs", FaqsSliceVariation>;

/**
 * Primary content in *Hero → Default → Primary*
 */
export interface HeroSliceDefaultPrimary {
	/**
	 * Heading field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Subheading field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.subheading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subheading: prismic.KeyTextField;
	
	/**
	 * Lead field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.lead
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	lead: prismic.RichTextField;
	
	/**
	 * Links field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Outline">>;
	
	/**
	 * Image field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Default variation for Hero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HeroSliceDefaultPrimary>, never>;

/**
 * Primary content in *Hero → Simple → Primary*
 */
export interface HeroSliceSimplePrimary {
	/**
	 * Label field in *Hero → Simple → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.simple.primary.label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Heading field in *Hero → Simple → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.simple.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Subheading field in *Hero → Simple → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.simple.primary.subheading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subheading: prismic.KeyTextField;
	
	/**
	 * Wave type field in *Hero → Simple → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: default
	 * - **API ID Path**: hero.simple.primary.wave_type
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	wave_type: prismic.SelectField<"default" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8", "filled">;
}

/**
 * Simple variation for Hero Slice
 *
 * - **API ID**: `simple`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceSimple = prismic.SharedSliceVariation<"simple", Simplify<HeroSliceSimplePrimary>, never>;

/**
 * Primary content in *Hero → Master → Primary*
 */
export interface HeroSliceHeroMasterPrimary {
	/**
	 * Heading field in *Hero → Master → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.heroMaster.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Lead field in *Hero → Master → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.heroMaster.primary.lead
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	lead: prismic.RichTextField;
	
	/**
	 * Has booking field in *Hero → Master → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: hero.heroMaster.primary.has_booking
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	has_booking: prismic.BooleanField;
	
	/**
	 * Links field in *Hero → Master → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.heroMaster.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Outline">>;
	
	/**
	 * Image field in *Hero → Master → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.heroMaster.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Google Rating field in *Hero → Master → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.heroMaster.primary.google_rating
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	google_rating: prismic.ImageField<never>;
	
	/**
	 * Google Widget  field in *Hero → Master → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.heroMaster.primary.google_widget
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	google_widget: prismic.KeyTextField;
}

/**
 * Master variation for Hero Slice
 *
 * - **API ID**: `heroMaster`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceHeroMaster = prismic.SharedSliceVariation<"heroMaster", Simplify<HeroSliceHeroMasterPrimary>, never>;

/**
 * Slice variation for *Hero*
 */
type HeroSliceVariation = HeroSliceDefault | HeroSliceSimple | HeroSliceHeroMaster

/**
 * Hero Shared Slice
 *
 * - **API ID**: `hero`
 * - **Description**: Hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSlice = prismic.SharedSlice<"hero", HeroSliceVariation>;

/**
 * Item in *FeatureTickerList → Default → Primary → Items*
 */
export interface IconNavListSliceDefaultPrimaryItemsItem {
	/**
	 * Icon field in *FeatureTickerList → Default → Primary → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: icon_nav_list.default.primary.items[].icon
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	icon: prismic.ImageField<never>;
	
	/**
	 * Label field in *FeatureTickerList → Default → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: icon_nav_list.default.primary.items[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Link field in *FeatureTickerList → Default → Primary → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: icon_nav_list.default.primary.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *FeatureTickerList → Logo ticker → Primary → Items*
 */
export interface IconNavListSliceLogoTickerPrimaryItemsItem {
	/**
	 * Icon field in *FeatureTickerList → Logo ticker → Primary → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: icon_nav_list.logoTicker.primary.items[].icon
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	icon: prismic.ImageField<never>;
	
	/**
	 * Label field in *FeatureTickerList → Logo ticker → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: icon_nav_list.logoTicker.primary.items[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Link field in *FeatureTickerList → Logo ticker → Primary → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: icon_nav_list.logoTicker.primary.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Primary content in *FeatureTickerList → Default → Primary*
 */
export interface IconNavListSliceDefaultPrimary {
	/**
	 * Items field in *FeatureTickerList → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: icon_nav_list.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<IconNavListSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for FeatureTickerList Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default horizontal icon navigation list.
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type IconNavListSliceDefault = prismic.SharedSliceVariation<"default", Simplify<IconNavListSliceDefaultPrimary>, never>;

/**
 * Primary content in *FeatureTickerList → Logo ticker → Primary*
 */
export interface IconNavListSliceLogoTickerPrimary {
	/**
	 * Items field in *FeatureTickerList → Logo ticker → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: icon_nav_list.logoTicker.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<IconNavListSliceLogoTickerPrimaryItemsItem>>;
	
	/**
	 * Color field in *FeatureTickerList → Logo ticker → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: icon_nav_list.logoTicker.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"default" | "Primary" | "Secondary" | "Accent">;
}

/**
 * Logo ticker variation for FeatureTickerList Slice
 *
 * - **API ID**: `logoTicker`
 * - **Description**: Default horizontal icon navigation list.
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type IconNavListSliceLogoTicker = prismic.SharedSliceVariation<"logoTicker", Simplify<IconNavListSliceLogoTickerPrimary>, never>;

/**
 * Slice variation for *FeatureTickerList*
 */
type IconNavListSliceVariation = IconNavListSliceDefault | IconNavListSliceLogoTicker

/**
 * FeatureTickerList Shared Slice
 *
 * - **API ID**: `icon_nav_list`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type IconNavListSlice = prismic.SharedSlice<"icon_nav_list", IconNavListSliceVariation>;

/**
 * Item in *List → Pricing Table → Primary → Services*
 */
export interface ListSlicePricingTablePrimaryServicesItem {
	/**
	 * Service field in *List → Pricing Table → Primary → Services*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.pricingTable.primary.services[].service
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	service: prismic.ContentRelationshipField<"services">;
}

/**
 * Item in *List → Bento → Primary → Items*
 */
export interface ListSliceBentoPrimaryItemsItem {
	/**
	 * Columns field in *List → Bento → Primary → Items*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.bento.primary.items[].columns
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	columns: prismic.SelectField<"1" | "2" | "3" | "4" | "5" | "6">;
	
	/**
	 * Card Height field in *List → Bento → Primary → Items*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: small
	 * - **API ID Path**: list.bento.primary.items[].card_height
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	card_height: prismic.SelectField<"small" | "large", "filled">;
	
	/**
	 * Card type field in *List → Bento → Primary → Items*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.bento.primary.items[].card_type
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	card_type: prismic.SelectField<"1" | "2">;
	
	/**
	 * Color field in *List → Bento → Primary → Items*
	 *
	 * - **Field Type**: Color
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.bento.primary.items[].color
	 * - **Documentation**: https://prismic.io/docs/fields/color
	 */
	color: prismic.ColorField;
	
	/**
	 * Image field in *List → Bento → Primary → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.bento.primary.items[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image Position field in *List → Bento → Primary → Items*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.bento.primary.items[].image_position
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	image_position: prismic.SelectField<"top" | "bottom">;
	
	/**
	 * Heading field in *List → Bento → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.bento.primary.items[].heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *List → Bento → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.bento.primary.items[].lead
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Link field in *List → Bento → Primary → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.bento.primary.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *List → Conditions → Primary → Tags*
 */
export interface ListSliceConditionsPrimaryTagsItem {
	/**
	 * Tag field in *List → Conditions → Primary → Tags*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.conditions.primary.tags[].tag
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	tag: ContentRelationshipFieldWithData<[{"id":"post_tags","fields":["name"]}]>;
}

/**
 * Item in *List → Treatments - Select → Primary → Tags*
 */
export interface ListSliceTreatmentsSelectPrimaryTagsItem {
	/**
	 * Tag field in *List → Treatments - Select → Primary → Tags*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.treatmentsSelect.primary.tags[].tag
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	tag: ContentRelationshipFieldWithData<[{"id":"post_tags","fields":["name"]}]>;
}

/**
 * Primary content in *List → Blog → Primary*
 */
export interface ListSliceDefaultPrimary {
	/**
	 * Heading field in *List → Blog → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *List → Blog → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.default.primary.lead
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Link field in *List → Blog → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.default.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Blog variation for List Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ListSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ListSliceDefaultPrimary>, never>;

/**
 * Primary content in *List → Pricing Table → Primary*
 */
export interface ListSlicePricingTablePrimary {
	/**
	 * Heading field in *List → Pricing Table → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.pricingTable.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *List → Pricing Table → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.pricingTable.primary.lead
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Link field in *List → Pricing Table → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.pricingTable.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Services field in *List → Pricing Table → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.pricingTable.primary.services[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	services: prismic.GroupField<Simplify<ListSlicePricingTablePrimaryServicesItem>>;
}

/**
 * Pricing Table variation for List Slice
 *
 * - **API ID**: `pricingTable`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ListSlicePricingTable = prismic.SharedSliceVariation<"pricingTable", Simplify<ListSlicePricingTablePrimary>, never>;

/**
 * Primary content in *List → Bento → Primary*
 */
export interface ListSliceBentoPrimary {
	/**
	 * Heading field in *List → Bento → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.bento.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *List → Bento → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.bento.primary.lead
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Items field in *List → Bento → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.bento.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<ListSliceBentoPrimaryItemsItem>>;
}

/**
 * Bento variation for List Slice
 *
 * - **API ID**: `bento`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ListSliceBento = prismic.SharedSliceVariation<"bento", Simplify<ListSliceBentoPrimary>, never>;

/**
 * Primary content in *List → Guides → Primary*
 */
export interface ListSliceGuidesPrimary {
	/**
	 * Heading field in *List → Guides → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.guides.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *List → Guides → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.guides.primary.lead
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Link field in *List → Guides → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.guides.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Guides variation for List Slice
 *
 * - **API ID**: `guides`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ListSliceGuides = prismic.SharedSliceVariation<"guides", Simplify<ListSliceGuidesPrimary>, never>;

/**
 * Primary content in *List → Orthotics → Primary*
 */
export interface ListSliceOrthoticsPrimary {
	/**
	 * Heading field in *List → Orthotics → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.orthotics.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *List → Orthotics → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.orthotics.primary.lead
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Link field in *List → Orthotics → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.orthotics.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Orthotics variation for List Slice
 *
 * - **API ID**: `orthotics`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ListSliceOrthotics = prismic.SharedSliceVariation<"orthotics", Simplify<ListSliceOrthoticsPrimary>, never>;

/**
 * Primary content in *List → Conditions → Primary*
 */
export interface ListSliceConditionsPrimary {
	/**
	 * Heading field in *List → Conditions → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.conditions.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *List → Conditions → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.conditions.primary.lead
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Category field in *List → Conditions → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.conditions.primary.category
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"id":"condition_category","fields":["name"]}]>;
	
	/**
	 * Tags field in *List → Conditions → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.conditions.primary.tags[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	tags: prismic.GroupField<Simplify<ListSliceConditionsPrimaryTagsItem>>;
	
	/**
	 * Footer Header field in *List → Conditions → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.conditions.primary.footer_header
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	footer_header: prismic.KeyTextField;
	
	/**
	 * Footer body field in *List → Conditions → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.conditions.primary.footer_body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	footer_body: prismic.KeyTextField;
	
	/**
	 * Links field in *List → Conditions → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.conditions.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Accent" | "Link">>;
}

/**
 * Conditions variation for List Slice
 *
 * - **API ID**: `conditions`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ListSliceConditions = prismic.SharedSliceVariation<"conditions", Simplify<ListSliceConditionsPrimary>, never>;

/**
 * Primary content in *List → Treatments - Select → Primary*
 */
export interface ListSliceTreatmentsSelectPrimary {
	/**
	 * Heading field in *List → Treatments - Select → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.treatmentsSelect.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *List → Treatments - Select → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.treatmentsSelect.primary.lead
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Category field in *List → Treatments - Select → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.treatmentsSelect.primary.category
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"id":"condition_category","fields":["name"]}]>;
	
	/**
	 * Tags field in *List → Treatments - Select → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.treatmentsSelect.primary.tags[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	tags: prismic.GroupField<Simplify<ListSliceTreatmentsSelectPrimaryTagsItem>>;
	
	/**
	 * Footer Header field in *List → Treatments - Select → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.treatmentsSelect.primary.footer_header
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	footer_header: prismic.KeyTextField;
	
	/**
	 * Footer body field in *List → Treatments - Select → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.treatmentsSelect.primary.footer_body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	footer_body: prismic.KeyTextField;
	
	/**
	 * Links field in *List → Treatments - Select → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: list.treatmentsSelect.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Accent" | "Link">>;
}

/**
 * Treatments - Select variation for List Slice
 *
 * - **API ID**: `treatmentsSelect`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ListSliceTreatmentsSelect = prismic.SharedSliceVariation<"treatmentsSelect", Simplify<ListSliceTreatmentsSelectPrimary>, never>;

/**
 * Slice variation for *List*
 */
type ListSliceVariation = ListSliceDefault | ListSlicePricingTable | ListSliceBento | ListSliceGuides | ListSliceOrthotics | ListSliceConditions | ListSliceTreatmentsSelect

/**
 * List Shared Slice
 *
 * - **API ID**: `list`
 * - **Description**: List
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ListSlice = prismic.SharedSlice<"list", ListSliceVariation>;

/**
 * Item in *LocationMapCallout → Map with Callout Right → Primary → Address Lines*
 */
export interface LocationMapCalloutSliceMapWithCalloutRightPrimaryAddressLinesItem {
	/**
	 * Line field in *LocationMapCallout → Map with Callout Right → Primary → Address Lines*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location_map_callout.map_with_callout_right.primary.address_lines[].line
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	line: prismic.KeyTextField;
}

/**
 * Item in *LocationMapCallout → Map with Callout Right → Primary → Map Markers*
 */
export interface LocationMapCalloutSliceMapWithCalloutRightPrimaryMapMarkersItem {
	/**
	 * Name field in *LocationMapCallout → Map with Callout Right → Primary → Map Markers*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location_map_callout.map_with_callout_right.primary.map_markers[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Marker Location field in *LocationMapCallout → Map with Callout Right → Primary → Map Markers*
	 *
	 * - **Field Type**: GeoPoint
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location_map_callout.map_with_callout_right.primary.map_markers[].marker_location
	 * - **Documentation**: https://prismic.io/docs/fields/geopoint
	 */
	marker_location: prismic.GeoPointField;
}

/**
 * Primary content in *LocationMapCallout → Map with Callout Right → Primary*
 */
export interface LocationMapCalloutSliceMapWithCalloutRightPrimary {
	/**
	 * Heading field in *LocationMapCallout → Map with Callout Right → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location_map_callout.map_with_callout_right.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Address Lines field in *LocationMapCallout → Map with Callout Right → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location_map_callout.map_with_callout_right.primary.address_lines[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	address_lines: prismic.GroupField<Simplify<LocationMapCalloutSliceMapWithCalloutRightPrimaryAddressLinesItem>>;
	
	/**
	 * Button Link field in *LocationMapCallout → Map with Callout Right → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location_map_callout.map_with_callout_right.primary.button_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Map Center field in *LocationMapCallout → Map with Callout Right → Primary*
	 *
	 * - **Field Type**: GeoPoint
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location_map_callout.map_with_callout_right.primary.map_center
	 * - **Documentation**: https://prismic.io/docs/fields/geopoint
	 */
	map_center: prismic.GeoPointField;
	
	/**
	 * Zoom field in *LocationMapCallout → Map with Callout Right → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location_map_callout.map_with_callout_right.primary.zoom
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	zoom: prismic.NumberField;
	
	/**
	 * Map Markers field in *LocationMapCallout → Map with Callout Right → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location_map_callout.map_with_callout_right.primary.map_markers[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	map_markers: prismic.GroupField<Simplify<LocationMapCalloutSliceMapWithCalloutRightPrimaryMapMarkersItem>>;
}

/**
 * Map with Callout Right variation for LocationMapCallout Slice
 *
 * - **API ID**: `map_with_callout_right`
 * - **Description**: Map background with a right-aligned callout showing heading, address, and a button.
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type LocationMapCalloutSliceMapWithCalloutRight = prismic.SharedSliceVariation<"map_with_callout_right", Simplify<LocationMapCalloutSliceMapWithCalloutRightPrimary>, never>;

/**
 * Slice variation for *LocationMapCallout*
 */
type LocationMapCalloutSliceVariation = LocationMapCalloutSliceMapWithCalloutRight

/**
 * LocationMapCallout Shared Slice
 *
 * - **API ID**: `location_map_callout`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type LocationMapCalloutSlice = prismic.SharedSlice<"location_map_callout", LocationMapCalloutSliceVariation>;

/**
 * Primary content in *MediaSection → Default → Primary*
 */
export interface MediaSectionSliceDefaultPrimary {
	/**
	 * Image field in *MediaSection → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: media_section.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Color field in *MediaSection → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: default
	 * - **API ID Path**: media_section.default.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"default" | "Primary" | "Accent", "filled">;
}

/**
 * Default variation for MediaSection Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MediaSectionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<MediaSectionSliceDefaultPrimary>, never>;

/**
 * Primary content in *MediaSection → Full Width Image → Primary*
 */
export interface MediaSectionSliceFullWidthImagePrimary {
	/**
	 * Image field in *MediaSection → Full Width Image → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: media_section.fullWidthImage.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Full Width Image variation for MediaSection Slice
 *
 * - **API ID**: `fullWidthImage`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MediaSectionSliceFullWidthImage = prismic.SharedSliceVariation<"fullWidthImage", Simplify<MediaSectionSliceFullWidthImagePrimary>, never>;

/**
 * Primary content in *MediaSection → Section Video → Primary*
 */
export interface MediaSectionSliceSectionVideoPrimary {
	/**
	 * Poster field in *MediaSection → Section Video → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: media_section.sectionVideo.primary.poster
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	poster: prismic.ImageField<never>;
	
	/**
	 * Video field in *MediaSection → Section Video → Primary*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: media_section.sectionVideo.primary.video
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	video: prismic.EmbedField
}

/**
 * Section Video variation for MediaSection Slice
 *
 * - **API ID**: `sectionVideo`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MediaSectionSliceSectionVideo = prismic.SharedSliceVariation<"sectionVideo", Simplify<MediaSectionSliceSectionVideoPrimary>, never>;

/**
 * Slice variation for *MediaSection*
 */
type MediaSectionSliceVariation = MediaSectionSliceDefault | MediaSectionSliceFullWidthImage | MediaSectionSliceSectionVideo

/**
 * MediaSection Shared Slice
 *
 * - **API ID**: `media_section`
 * - **Description**: MediaSection
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MediaSectionSlice = prismic.SharedSlice<"media_section", MediaSectionSliceVariation>;

/**
 * Item in *Megamenu → Image Button Row → Primary → Links*
 */
export interface MegamenuSliceImageButtonRowPrimaryLinksItem {
	/**
	 * Image field in *Megamenu → Image Button Row → Primary → Links*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.imageButtonRow.primary.links[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Link field in *Megamenu → Image Button Row → Primary → Links*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.imageButtonRow.primary.links[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Description field in *Megamenu → Image Button Row → Primary → Links*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.imageButtonRow.primary.links[].description
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
}

/**
 * Item in *Megamenu → Mega Context → Primary → Context*
 */
export interface MegamenuSliceMegaContextPrimaryContextItem {
	/**
	 * Item field in *Megamenu → Mega Context → Primary → Context*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.megaContext.primary.context[].item
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	item: ContentRelationshipFieldWithData<[{"id":"navigation_item","fields":[{"id":"links","fields":[{"id":"service","customtypes":[{"id":"services","fields":["heading","lead","thumb"]}]},{"id":"treatment","customtypes":[{"id":"treatment","fields":["heading","lead","thumb"]}]},{"id":"othotic","customtypes":[{"id":"orthotics","fields":["heading","lead","thumb"]}]}]}]}]>;
}

/**
 * Primary content in *Megamenu → Default → Primary*
 */
export interface MegamenuSliceDefaultPrimary {
	/**
	 * Columns field in *Megamenu → Default → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.default.primary.columns
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	columns: prismic.NumberField;
}

/**
 * Default variation for Megamenu Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MegamenuSliceDefault = prismic.SharedSliceVariation<"default", Simplify<MegamenuSliceDefaultPrimary>, never>;

/**
 * Primary content in *Megamenu → Mega video → Primary*
 */
export interface MegamenuSliceMegaVideoPrimary {
	/**
	 * Header field in *Megamenu → Mega video → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.megaVideo.primary.header
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	header: prismic.KeyTextField;
	
	/**
	 * Video field in *Megamenu → Mega video → Primary*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.megaVideo.primary.video
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	video: prismic.EmbedField
	
	/**
	 * Description field in *Megamenu → Mega video → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.megaVideo.primary.description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Link field in *Megamenu → Mega video → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.megaVideo.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Accent" | "Link">;
}

/**
 * Mega video variation for Megamenu Slice
 *
 * - **API ID**: `megaVideo`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MegamenuSliceMegaVideo = prismic.SharedSliceVariation<"megaVideo", Simplify<MegamenuSliceMegaVideoPrimary>, never>;

/**
 * Primary content in *Megamenu → Image Button Row → Primary*
 */
export interface MegamenuSliceImageButtonRowPrimary {
	/**
	 * Links field in *Megamenu → Image Button Row → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.imageButtonRow.primary.links[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	links: prismic.GroupField<Simplify<MegamenuSliceImageButtonRowPrimaryLinksItem>>;
}

/**
 * Image Button Row variation for Megamenu Slice
 *
 * - **API ID**: `imageButtonRow`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MegamenuSliceImageButtonRow = prismic.SharedSliceVariation<"imageButtonRow", Simplify<MegamenuSliceImageButtonRowPrimary>, never>;

/**
 * Primary content in *Megamenu → Blog → Primary*
 */
export interface MegamenuSliceBlogPrimary {
	/**
	 * Columns field in *Megamenu → Blog → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.blog.primary.columns
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	columns: prismic.NumberField;
}

/**
 * Blog variation for Megamenu Slice
 *
 * - **API ID**: `blog`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MegamenuSliceBlog = prismic.SharedSliceVariation<"blog", Simplify<MegamenuSliceBlogPrimary>, never>;

/**
 * Primary content in *Megamenu → Mega Context → Primary*
 */
export interface MegamenuSliceMegaContextPrimary {
	/**
	 * Context field in *Megamenu → Mega Context → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: megamenu.megaContext.primary.context[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	context: prismic.GroupField<Simplify<MegamenuSliceMegaContextPrimaryContextItem>>;
}

/**
 * Mega Context variation for Megamenu Slice
 *
 * - **API ID**: `megaContext`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MegamenuSliceMegaContext = prismic.SharedSliceVariation<"megaContext", Simplify<MegamenuSliceMegaContextPrimary>, never>;

/**
 * Slice variation for *Megamenu*
 */
type MegamenuSliceVariation = MegamenuSliceDefault | MegamenuSliceMegaVideo | MegamenuSliceImageButtonRow | MegamenuSliceBlog | MegamenuSliceMegaContext

/**
 * Megamenu Shared Slice
 *
 * - **API ID**: `megamenu`
 * - **Description**: Megamenu
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MegamenuSlice = prismic.SharedSlice<"megamenu", MegamenuSliceVariation>;

/**
 * Primary content in *Reviews → Default → Primary*
 */
export interface ReviewsSliceDefaultPrimary {
	/**
	 * Heading field in *Reviews → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Share Link field in *Reviews → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.default.primary.share_link
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	share_link: prismic.KeyTextField;
}

/**
 * Default variation for Reviews Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ReviewsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ReviewsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Reviews*
 */
type ReviewsSliceVariation = ReviewsSliceDefault

/**
 * Reviews Shared Slice
 *
 * - **API ID**: `reviews`
 * - **Description**: Reviews
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ReviewsSlice = prismic.SharedSlice<"reviews", ReviewsSliceVariation>;

/**
 * Item in *Section → Content with Image column list → Primary → List*
 */
export interface SectionSliceContentWithImageColumnListPrimaryListItem {
	/**
	 * Heading field in *Section → Content with Image column list → Primary → List*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageColumnList.primary.list[].heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *Section → Content with Image column list → Primary → List*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageColumnList.primary.list[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Image field in *Section → Content with Image column list → Primary → List*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageColumnList.primary.list[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Color field in *Section → Content with Image column list → Primary → List*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageColumnList.primary.list[].color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"default" | "Accent" | "Primary">;
}

/**
 * Item in *Section → Content two column Icon list → Primary → Items*
 */
export interface SectionSliceContentTwoColumnIconListPrimaryItemsItem {
	/**
	 * Icon field in *Section → Content two column Icon list → Primary → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentTwoColumnIconList.primary.items[].icon
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	icon: prismic.ImageField<never>;
	
	/**
	 * Heading field in *Section → Content two column Icon list → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentTwoColumnIconList.primary.items[].heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *Section → Content two column Icon list → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentTwoColumnIconList.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
}

/**
 * Item in *Section → Content Column list → Primary → List*
 */
export interface SectionSliceContentColumnListPrimaryListItem {
	/**
	 * Heading field in *Section → Content Column list → Primary → List*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentColumnList.primary.list[].heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *Section → Content Column list → Primary → List*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentColumnList.primary.list[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Color field in *Section → Content Column list → Primary → List*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentColumnList.primary.list[].color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"default" | "Accent" | "Primary">;
}

/**
 * Primary content in *Section → Default → Primary*
 */
export interface SectionSliceDefaultPrimary {
	/**
	 * Heading field in *Section → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *Section → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Animated field in *Section → Default → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: section.default.primary.animated
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	animated: prismic.BooleanField;
}

/**
 * Default variation for Section Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<SectionSliceDefaultPrimary>, never>;

/**
 * Primary content in *Section → Content with Lead & Buttons → Primary*
 */
export interface SectionSliceContentWithLeadButtonsPrimary {
	/**
	 * Heading field in *Section → Content with Lead & Buttons → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithLeadButtons.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Subheading field in *Section → Content with Lead & Buttons → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithLeadButtons.primary.subheading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subheading: prismic.RichTextField;
	
	/**
	 * Body field in *Section → Content with Lead & Buttons → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithLeadButtons.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Section → Content with Lead & Buttons → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithLeadButtons.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Outline">>;
	
	/**
	 * Has Booking field in *Section → Content with Lead & Buttons → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: section.contentWithLeadButtons.primary.has_booking
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	has_booking: prismic.BooleanField;
	
	/**
	 * Booking Label field in *Section → Content with Lead & Buttons → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithLeadButtons.primary.booking_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	booking_label: prismic.KeyTextField;
}

/**
 * Content with Lead & Buttons variation for Section Slice
 *
 * - **API ID**: `contentWithLeadButtons`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceContentWithLeadButtons = prismic.SharedSliceVariation<"contentWithLeadButtons", Simplify<SectionSliceContentWithLeadButtonsPrimary>, never>;

/**
 * Primary content in *Section → Content with Image Column → Primary*
 */
export interface SectionSliceContentWithImageColumnPrimary {
	/**
	 * Heading field in *Section → Content with Image Column → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageColumn.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *Section → Content with Image Column → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageColumn.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Animated field in *Section → Content with Image Column → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: section.contentWithImageColumn.primary.animated
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	animated: prismic.BooleanField;
	
	/**
	 * Image field in *Section → Content with Image Column → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageColumn.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Color field in *Section → Content with Image Column → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageColumn.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"default" | "Accent" | "Primary">;
}

/**
 * Content with Image Column variation for Section Slice
 *
 * - **API ID**: `contentWithImageColumn`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceContentWithImageColumn = prismic.SharedSliceVariation<"contentWithImageColumn", Simplify<SectionSliceContentWithImageColumnPrimary>, never>;

/**
 * Primary content in *Section → Content with Image column list → Primary*
 */
export interface SectionSliceContentWithImageColumnListPrimary {
	/**
	 * Heading field in *Section → Content with Image column list → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageColumnList.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * List field in *Section → Content with Image column list → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageColumnList.primary.list[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	list: prismic.GroupField<Simplify<SectionSliceContentWithImageColumnListPrimaryListItem>>;
}

/**
 * Content with Image column list variation for Section Slice
 *
 * - **API ID**: `contentWithImageColumnList`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceContentWithImageColumnList = prismic.SharedSliceVariation<"contentWithImageColumnList", Simplify<SectionSliceContentWithImageColumnListPrimary>, never>;

/**
 * Primary content in *Section → Content with Image Full  → Primary*
 */
export interface SectionSliceContentWithImageFullPrimary {
	/**
	 * Heading field in *Section → Content with Image Full  → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageFull.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *Section → Content with Image Full  → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageFull.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Image field in *Section → Content with Image Full  → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageFull.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Color field in *Section → Content with Image Full  → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageFull.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"default" | "Primary" | "Accent">;
}

/**
 * Content with Image Full  variation for Section Slice
 *
 * - **API ID**: `contentWithImageFull`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceContentWithImageFull = prismic.SharedSliceVariation<"contentWithImageFull", Simplify<SectionSliceContentWithImageFullPrimary>, never>;

/**
 * Primary content in *Section → Content image float text → Primary*
 */
export interface SectionSliceContentImageFloatTextPrimary {
	/**
	 * Image field in *Section → Content image float text → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageFloatText.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Heading field in *Section → Content image float text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageFloatText.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Body field in *Section → Content image float text → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageFloatText.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Section → Content image float text → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageFloatText.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Outline">>;
	
	/**
	 * Has Booking field in *Section → Content image float text → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: section.contentImageFloatText.primary.has_booking
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	has_booking: prismic.BooleanField;
	
	/**
	 * Booking Label field in *Section → Content image float text → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageFloatText.primary.booking_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	booking_label: prismic.KeyTextField;
	
	/**
	 * Animated field in *Section → Content image float text → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: section.contentImageFloatText.primary.animated
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	animated: prismic.BooleanField;
}

/**
 * Content image float text variation for Section Slice
 *
 * - **API ID**: `contentImageFloatText`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceContentImageFloatText = prismic.SharedSliceVariation<"contentImageFloatText", Simplify<SectionSliceContentImageFloatTextPrimary>, never>;

/**
 * Primary content in *Section → Content image float right → Primary*
 */
export interface SectionSliceContentImageFloatRightPrimary {
	/**
	 * Image field in *Section → Content image float right → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageFloatRight.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Heading field in *Section → Content image float right → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageFloatRight.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Body field in *Section → Content image float right → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageFloatRight.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Section → Content image float right → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageFloatRight.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Outline">>;
	
	/**
	 * Has Booking field in *Section → Content image float right → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: section.contentImageFloatRight.primary.has_booking
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	has_booking: prismic.BooleanField;
	
	/**
	 * Booking Label field in *Section → Content image float right → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageFloatRight.primary.booking_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	booking_label: prismic.KeyTextField;
	
	/**
	 * Animated field in *Section → Content image float right → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: section.contentImageFloatRight.primary.animated
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	animated: prismic.BooleanField;
}

/**
 * Content image float right variation for Section Slice
 *
 * - **API ID**: `contentImageFloatRight`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceContentImageFloatRight = prismic.SharedSliceVariation<"contentImageFloatRight", Simplify<SectionSliceContentImageFloatRightPrimary>, never>;

/**
 * Primary content in *Section → Content-Image-two-columns → Primary*
 */
export interface SectionSliceContentImageTwoColumnsPrimary {
	/**
	 * Heading field in *Section → Content-Image-two-columns → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageTwoColumns.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *Section → Content-Image-two-columns → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageTwoColumns.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Image field in *Section → Content-Image-two-columns → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageTwoColumns.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Color field in *Section → Content-Image-two-columns → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentImageTwoColumns.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"default" | "Primary" | "Accent">;
}

/**
 * Content-Image-two-columns variation for Section Slice
 *
 * - **API ID**: `contentImageTwoColumns`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceContentImageTwoColumns = prismic.SharedSliceVariation<"contentImageTwoColumns", Simplify<SectionSliceContentImageTwoColumnsPrimary>, never>;

/**
 * Primary content in *Section → Content two column Icon list → Primary*
 */
export interface SectionSliceContentTwoColumnIconListPrimary {
	/**
	 * Heading field in *Section → Content two column Icon list → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentTwoColumnIconList.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Animated field in *Section → Content two column Icon list → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: section.contentTwoColumnIconList.primary.animated
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	animated: prismic.BooleanField;
	
	/**
	 * Image field in *Section → Content two column Icon list → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentTwoColumnIconList.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Color field in *Section → Content two column Icon list → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentTwoColumnIconList.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"default" | "Accent" | "Primary">;
	
	/**
	 * Items field in *Section → Content two column Icon list → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentTwoColumnIconList.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<SectionSliceContentTwoColumnIconListPrimaryItemsItem>>;
}

/**
 * Content two column Icon list variation for Section Slice
 *
 * - **API ID**: `contentTwoColumnIconList`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceContentTwoColumnIconList = prismic.SharedSliceVariation<"contentTwoColumnIconList", Simplify<SectionSliceContentTwoColumnIconListPrimary>, never>;

/**
 * Primary content in *Section → Content no image column → Primary*
 */
export interface SectionSliceContentNoImageColumnPrimary {
	/**
	 * Heading field in *Section → Content no image column → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentNoImageColumn.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *Section → Content no image column → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentNoImageColumn.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Animated field in *Section → Content no image column → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: section.contentNoImageColumn.primary.animated
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	animated: prismic.BooleanField;
	
	/**
	 * Color field in *Section → Content no image column → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentNoImageColumn.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"default" | "Accent" | "Primary">;
}

/**
 * Content no image column variation for Section Slice
 *
 * - **API ID**: `contentNoImageColumn`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceContentNoImageColumn = prismic.SharedSliceVariation<"contentNoImageColumn", Simplify<SectionSliceContentNoImageColumnPrimary>, never>;

/**
 * Primary content in *Section → Content With Image left right → Primary*
 */
export interface SectionSliceContentWithImageLeftRightPrimary {
	/**
	 * Heading field in *Section → Content With Image left right → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageLeftRight.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Body field in *Section → Content With Image left right → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageLeftRight.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Animated field in *Section → Content With Image left right → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: section.contentWithImageLeftRight.primary.animated
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	animated: prismic.BooleanField;
	
	/**
	 * Image field in *Section → Content With Image left right → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageLeftRight.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image Position field in *Section → Content With Image left right → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageLeftRight.primary.image_position
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	image_position: prismic.SelectField<"Left" | "Right">;
	
	/**
	 * Color field in *Section → Content With Image left right → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageLeftRight.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"default" | "Accent" | "Primary">;
	
	/**
	 * Has Booking field in *Section → Content With Image left right → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: section.contentWithImageLeftRight.primary.has_booking
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	has_booking: prismic.BooleanField;
	
	/**
	 * Booking Label field in *Section → Content With Image left right → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageLeftRight.primary.booking_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	booking_label: prismic.KeyTextField;
	
	/**
	 * Links field in *Section → Content With Image left right → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentWithImageLeftRight.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Accent" | "Outline" | "Link">>;
}

/**
 * Content With Image left right variation for Section Slice
 *
 * - **API ID**: `contentWithImageLeftRight`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceContentWithImageLeftRight = prismic.SharedSliceVariation<"contentWithImageLeftRight", Simplify<SectionSliceContentWithImageLeftRightPrimary>, never>;

/**
 * Primary content in *Section → Content Column list → Primary*
 */
export interface SectionSliceContentColumnListPrimary {
	/**
	 * Heading field in *Section → Content Column list → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentColumnList.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * List field in *Section → Content Column list → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section.contentColumnList.primary.list[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	list: prismic.GroupField<Simplify<SectionSliceContentColumnListPrimaryListItem>>;
}

/**
 * Content Column list variation for Section Slice
 *
 * - **API ID**: `contentColumnList`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSliceContentColumnList = prismic.SharedSliceVariation<"contentColumnList", Simplify<SectionSliceContentColumnListPrimary>, never>;

/**
 * Slice variation for *Section*
 */
type SectionSliceVariation = SectionSliceDefault | SectionSliceContentWithLeadButtons | SectionSliceContentWithImageColumn | SectionSliceContentWithImageColumnList | SectionSliceContentWithImageFull | SectionSliceContentImageFloatText | SectionSliceContentImageFloatRight | SectionSliceContentImageTwoColumns | SectionSliceContentTwoColumnIconList | SectionSliceContentNoImageColumn | SectionSliceContentWithImageLeftRight | SectionSliceContentColumnList

/**
 * Section Shared Slice
 *
 * - **API ID**: `section`
 * - **Description**: Section
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionSlice = prismic.SharedSlice<"section", SectionSliceVariation>;

/**
 * Item in *SoleDeconstruct → Default → Primary → Items*
 */
export interface SoleDeconstructSliceDefaultPrimaryItemsItem {
	/**
	 * Image field in *SoleDeconstruct → Default → Primary → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sole_deconstruct.default.primary.items[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Indicator field in *SoleDeconstruct → Default → Primary → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sole_deconstruct.default.primary.items[].indicator
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	indicator: prismic.ImageField<never>;
	
	/**
	 * Title field in *SoleDeconstruct → Default → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sole_deconstruct.default.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Excerpt field in *SoleDeconstruct → Default → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sole_deconstruct.default.primary.items[].excerpt
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	excerpt: prismic.KeyTextField;
	
	/**
	 * Body field in *SoleDeconstruct → Default → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sole_deconstruct.default.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
}

/**
 * Primary content in *SoleDeconstruct → Default → Primary*
 */
export interface SoleDeconstructSliceDefaultPrimary {
	/**
	 * Items field in *SoleDeconstruct → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sole_deconstruct.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<SoleDeconstructSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for SoleDeconstruct Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SoleDeconstructSliceDefault = prismic.SharedSliceVariation<"default", Simplify<SoleDeconstructSliceDefaultPrimary>, never>;

/**
 * Slice variation for *SoleDeconstruct*
 */
type SoleDeconstructSliceVariation = SoleDeconstructSliceDefault

/**
 * SoleDeconstruct Shared Slice
 *
 * - **API ID**: `sole_deconstruct`
 * - **Description**: SoleDeconstruct
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SoleDeconstructSlice = prismic.SharedSlice<"sole_deconstruct", SoleDeconstructSliceVariation>;

/**
 * Item in *TeamCarousel → Default → Primary → Team Members*
 */
export interface TeamCarouselSliceDefaultPrimaryMembersItem {
	/**
	 * Photo field in *TeamCarousel → Default → Primary → Team Members*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_carousel.default.primary.members[].photo
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	photo: prismic.ImageField<never>;
	
	/**
	 * Video field in *TeamCarousel → Default → Primary → Team Members*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_carousel.default.primary.members[].video
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	video: prismic.EmbedField
	
	/**
	 * Bio field in *TeamCarousel → Default → Primary → Team Members*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_carousel.default.primary.members[].bio
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	bio: prismic.RichTextField;
	
	/**
	 * Name field in *TeamCarousel → Default → Primary → Team Members*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_carousel.default.primary.members[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Title field in *TeamCarousel → Default → Primary → Team Members*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_carousel.default.primary.members[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
}

/**
 * Primary content in *TeamCarousel → Default → Primary*
 */
export interface TeamCarouselSliceDefaultPrimary {
	/**
	 * Heading field in *TeamCarousel → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_carousel.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *TeamCarousel → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_carousel.default.primary.lead
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Team Members field in *TeamCarousel → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_carousel.default.primary.members[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	members: prismic.GroupField<Simplify<TeamCarouselSliceDefaultPrimaryMembersItem>>;
}

/**
 * Default variation for TeamCarousel Slice
 *
 * - **API ID**: `default`
 * - **Description**: Displays a carousel with each slide featuring a team member's photo, name, title, description, and an optional play button for media.
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TeamCarouselSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TeamCarouselSliceDefaultPrimary>, never>;

/**
 * Slice variation for *TeamCarousel*
 */
type TeamCarouselSliceVariation = TeamCarouselSliceDefault

/**
 * TeamCarousel Shared Slice
 *
 * - **API ID**: `team_carousel`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TeamCarouselSlice = prismic.SharedSlice<"team_carousel", TeamCarouselSliceVariation>;

/**
 * Primary content in *Testimonial → Default → Primary*
 */
export interface TestimonialSliceDefaultPrimary {
	/**
	 * Image field in *Testimonial → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Name field in *Testimonial → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.default.primary.name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Position field in *Testimonial → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.default.primary.position
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	position: prismic.KeyTextField;
	
	/**
	 * Body field in *Testimonial → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
}

/**
 * Default variation for Testimonial Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TestimonialSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TestimonialSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Testimonial*
 */
type TestimonialSliceVariation = TestimonialSliceDefault

/**
 * Testimonial Shared Slice
 *
 * - **API ID**: `testimonial`
 * - **Description**: Testimonial
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TestimonialSlice = prismic.SharedSlice<"testimonial", TestimonialSliceVariation>;

/**
 * Primary content in *Testimonials → Default → Primary*
 */
export interface TestimonialsSliceDefaultPrimary {
	/**
	 * Heading field in *Testimonials → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonials.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Length field in *Testimonials → Default → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonials.default.primary.length
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	length: prismic.NumberField;
}

/**
 * Default variation for Testimonials Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TestimonialsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TestimonialsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Testimonials*
 */
type TestimonialsSliceVariation = TestimonialsSliceDefault

/**
 * Testimonials Shared Slice
 *
 * - **API ID**: `testimonials`
 * - **Description**: Testimonials
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TestimonialsSlice = prismic.SharedSlice<"testimonials", TestimonialsSliceVariation>;

/**
 * Item in *Timeline → default → Primary → Events*
 */
export interface TimelineSliceVerticalWithImagesPrimaryEventsItem {
	/**
	 * Image field in *Timeline → default → Primary → Events*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: timeline.vertical_with_images.primary.events[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Year field in *Timeline → default → Primary → Events*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: timeline.vertical_with_images.primary.events[].year
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	year: prismic.NumberField;
	
	/**
	 * Description field in *Timeline → default → Primary → Events*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: timeline.vertical_with_images.primary.events[].description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
}

/**
 * Primary content in *Timeline → default → Primary*
 */
export interface TimelineSliceVerticalWithImagesPrimary {
	/**
	 * Heading field in *Timeline → default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: timeline.vertical_with_images.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Lead field in *Timeline → default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: timeline.vertical_with_images.primary.lead
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead: prismic.KeyTextField;
	
	/**
	 * Events field in *Timeline → default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: timeline.vertical_with_images.primary.events[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	events: prismic.GroupField<Simplify<TimelineSliceVerticalWithImagesPrimaryEventsItem>>;
}

/**
 * default variation for Timeline Slice
 *
 * - **API ID**: `vertical_with_images`
 * - **Description**: A vertical timeline with alternating events, each containing an image, year, and description. Title and optional introduction at the top.
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TimelineSliceVerticalWithImages = prismic.SharedSliceVariation<"vertical_with_images", Simplify<TimelineSliceVerticalWithImagesPrimary>, never>;

/**
 * Slice variation for *Timeline*
 */
type TimelineSliceVariation = TimelineSliceVerticalWithImages

/**
 * Timeline Shared Slice
 *
 * - **API ID**: `timeline`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TimelineSlice = prismic.SharedSlice<"timeline", TimelineSliceVariation>;

/**
 * Item in *VerticalStepsWithImages → Default → Primary → Steps*
 */
export interface VerticalStepsWithImagesSliceDefaultPrimaryStepsItem {
	/**
	 * Step Label field in *VerticalStepsWithImages → Default → Primary → Steps*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.default.primary.steps[].step_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	step_label: prismic.KeyTextField;
	
	/**
	 * Title field in *VerticalStepsWithImages → Default → Primary → Steps*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.default.primary.steps[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Description field in *VerticalStepsWithImages → Default → Primary → Steps*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.default.primary.steps[].description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Image field in *VerticalStepsWithImages → Default → Primary → Steps*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.default.primary.steps[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Item in *VerticalStepsWithImages → Video Vertical Stepper → Primary → Steps*
 */
export interface VerticalStepsWithImagesSliceVideoVerticalStepperPrimaryStepsItem {
	/**
	 * Title field in *VerticalStepsWithImages → Video Vertical Stepper → Primary → Steps*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.videoVerticalStepper.primary.steps[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Description field in *VerticalStepsWithImages → Video Vertical Stepper → Primary → Steps*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.videoVerticalStepper.primary.steps[].description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Image field in *VerticalStepsWithImages → Video Vertical Stepper → Primary → Steps*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.videoVerticalStepper.primary.steps[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Video field in *VerticalStepsWithImages → Video Vertical Stepper → Primary → Steps*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.videoVerticalStepper.primary.steps[].video
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	video: prismic.LinkToMediaField<prismic.FieldState, never>;
	
	/**
	 * Links field in *VerticalStepsWithImages → Video Vertical Stepper → Primary → Steps*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.videoVerticalStepper.primary.steps[].links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary" | "Outline">>;
	
	/**
	 * Alignment field in *VerticalStepsWithImages → Video Vertical Stepper → Primary → Steps*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.videoVerticalStepper.primary.steps[].alignment
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	alignment: prismic.SelectField<"Left" | "Right">;
}

/**
 * Primary content in *VerticalStepsWithImages → Default → Primary*
 */
export interface VerticalStepsWithImagesSliceDefaultPrimary {
	/**
	 * Steps field in *VerticalStepsWithImages → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.default.primary.steps[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	steps: prismic.GroupField<Simplify<VerticalStepsWithImagesSliceDefaultPrimaryStepsItem>>;
	
	/**
	 * Section Padding field in *VerticalStepsWithImages → Default → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: vertical_steps_with_images.default.primary.section_padding
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	section_padding: prismic.BooleanField;
}

/**
 * Default variation for VerticalStepsWithImages Slice
 *
 * - **API ID**: `default`
 * - **Description**: Standard vertical process flow with steps, descriptions, and images placed beside each step.
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type VerticalStepsWithImagesSliceDefault = prismic.SharedSliceVariation<"default", Simplify<VerticalStepsWithImagesSliceDefaultPrimary>, never>;

/**
 * Primary content in *VerticalStepsWithImages → Video Vertical Stepper → Primary*
 */
export interface VerticalStepsWithImagesSliceVideoVerticalStepperPrimary {
	/**
	 * Intro Body field in *VerticalStepsWithImages → Video Vertical Stepper → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.videoVerticalStepper.primary.intro_body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro_body: prismic.RichTextField;
	
	/**
	 * Intro Image field in *VerticalStepsWithImages → Video Vertical Stepper → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.videoVerticalStepper.primary.intro_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	intro_image: prismic.ImageField<never>;
	
	/**
	 * Steps field in *VerticalStepsWithImages → Video Vertical Stepper → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: vertical_steps_with_images.videoVerticalStepper.primary.steps[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	steps: prismic.GroupField<Simplify<VerticalStepsWithImagesSliceVideoVerticalStepperPrimaryStepsItem>>;
}

/**
 * Video Vertical Stepper variation for VerticalStepsWithImages Slice
 *
 * - **API ID**: `videoVerticalStepper`
 * - **Description**: Standard vertical process flow with steps, descriptions, and images placed beside each step.
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type VerticalStepsWithImagesSliceVideoVerticalStepper = prismic.SharedSliceVariation<"videoVerticalStepper", Simplify<VerticalStepsWithImagesSliceVideoVerticalStepperPrimary>, never>;

/**
 * Slice variation for *VerticalStepsWithImages*
 */
type VerticalStepsWithImagesSliceVariation = VerticalStepsWithImagesSliceDefault | VerticalStepsWithImagesSliceVideoVerticalStepper

/**
 * VerticalStepsWithImages Shared Slice
 *
 * - **API ID**: `vertical_steps_with_images`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type VerticalStepsWithImagesSlice = prismic.SharedSlice<"vertical_steps_with_images", VerticalStepsWithImagesSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			AuthorDocument,
			AuthorDocumentData,
			CaseStudiesDocument,
			CaseStudiesDocumentData,
			CaseStudiesDocumentDataTagsItem,
			CaseStudiesDocumentDataSlicesSlice,
			ConditionDocument,
			ConditionDocumentData,
			ConditionDocumentDataTagsItem,
			ConditionDocumentDataSlicesSlice,
			ConditionCategoryDocument,
			ConditionCategoryDocumentData,
			ConditionsDocument,
			ConditionsDocumentData,
			ConditionsDocumentDataSlicesSlice,
			ConditionsDocumentDataSocialCardsItem,
			FaqDocument,
			FaqDocumentData,
			FaqCategoryDocument,
			FaqCategoryDocumentData,
			GuideDocument,
			GuideDocumentData,
			GuideDocumentDataTagsItem,
			GuideDocumentDataSlicesSlice,
			GuideDocumentDataKeywordsItem,
			HomeDocument,
			HomeDocumentData,
			HomeDocumentDataSlicesSlice,
			LegalDocument,
			LegalDocumentData,
			LegalDocumentDataSlicesSlice,
			MakeBookingDocument,
			MakeBookingDocumentData,
			MakeBookingDocumentDataAppointmentTypeItem,
			MakeBookingDocumentDataCallToActionsItem,
			NavigationBarDocument,
			NavigationBarDocumentData,
			NavigationBarDocumentDataNavigationItemsItem,
			NavigationElementDocument,
			NavigationElementDocumentData,
			NavigationElementDocumentDataSubsItem,
			NavigationElementSimpleDocument,
			NavigationElementSimpleDocumentData,
			NavigationItemDocument,
			NavigationItemDocumentData,
			NavigationItemDocumentDataLinksItem,
			NavigationMegaMenuItemDocument,
			NavigationMegaMenuItemDocumentData,
			NavigationMegaMenuItemDocumentDataSubsItem,
			NavigationMegaMenuItemDocumentDataSlicesSlice,
			OrthoticsDocument,
			OrthoticsDocumentData,
			OrthoticsDocumentDataSlicesSlice,
			PageDocument,
			PageDocumentData,
			PageDocumentDataSlicesSlice,
			PostCategoryDocument,
			PostCategoryDocumentData,
			PostTagsDocument,
			PostTagsDocumentData,
			PostsDocument,
			PostsDocumentData,
			PostsDocumentDataTagsItem,
			PostsDocumentDataSlicesSlice,
			PostsDocumentDataKeywordsItem,
			ServicesDocument,
			ServicesDocumentData,
			ServicesDocumentDataSlicesSlice,
			SettingsDocument,
			SettingsDocumentData,
			SettingsDocumentDataSecondaryNavigationItem,
			SettingsDocumentDataSocialMediaItem,
			SettingsDocumentDataContactFormEnquiriesItem,
			TestimonialDocument,
			TestimonialDocumentData,
			TestimonialDocumentDataSlicesSlice,
			TreatmentDocument,
			TreatmentDocumentData,
			TreatmentDocumentDataSlicesSlice,
			TreatmentsDocument,
			TreatmentsDocumentData,
			TreatmentsDocumentDataSlicesSlice,
			AllDocumentTypes,
			CallToActionSlice,
			CallToActionSliceDefaultPrimary,
			CallToActionSliceEmbedVideoPrimary,
			CallToActionSliceCtaTwoColumnsPrimary,
			CallToActionSliceVariation,
			CallToActionSliceDefault,
			CallToActionSliceEmbedVideo,
			CallToActionSliceCtaTwoColumns,
			CaseStudiesSlice,
			CaseStudiesSliceDefaultPrimary,
			CaseStudiesSliceBentoPrimary,
			CaseStudiesSliceVariation,
			CaseStudiesSliceDefault,
			CaseStudiesSliceBento,
			ContactFormSectionSlice,
			ContactFormSectionSliceDefaultPrimaryItemsItem,
			ContactFormSectionSliceDefaultPrimary,
			ContactFormSectionSliceBookingFormPrimaryItemsItem,
			ContactFormSectionSliceBookingFormPrimary,
			ContactFormSectionSliceVariation,
			ContactFormSectionSliceDefault,
			ContactFormSectionSliceBookingForm,
			FaqsSlice,
			FaqsSliceDefaultPrimaryFaqsItem,
			FaqsSliceDefaultPrimary,
			FaqsSliceColumnCollapsiblePrimary,
			FaqsSliceVariation,
			FaqsSliceDefault,
			FaqsSliceColumnCollapsible,
			HeroSlice,
			HeroSliceDefaultPrimary,
			HeroSliceSimplePrimary,
			HeroSliceHeroMasterPrimary,
			HeroSliceVariation,
			HeroSliceDefault,
			HeroSliceSimple,
			HeroSliceHeroMaster,
			IconNavListSlice,
			IconNavListSliceDefaultPrimaryItemsItem,
			IconNavListSliceDefaultPrimary,
			IconNavListSliceLogoTickerPrimaryItemsItem,
			IconNavListSliceLogoTickerPrimary,
			IconNavListSliceVariation,
			IconNavListSliceDefault,
			IconNavListSliceLogoTicker,
			ListSlice,
			ListSliceDefaultPrimary,
			ListSlicePricingTablePrimaryServicesItem,
			ListSlicePricingTablePrimary,
			ListSliceBentoPrimaryItemsItem,
			ListSliceBentoPrimary,
			ListSliceGuidesPrimary,
			ListSliceOrthoticsPrimary,
			ListSliceConditionsPrimaryTagsItem,
			ListSliceConditionsPrimary,
			ListSliceTreatmentsSelectPrimaryTagsItem,
			ListSliceTreatmentsSelectPrimary,
			ListSliceVariation,
			ListSliceDefault,
			ListSlicePricingTable,
			ListSliceBento,
			ListSliceGuides,
			ListSliceOrthotics,
			ListSliceConditions,
			ListSliceTreatmentsSelect,
			LocationMapCalloutSlice,
			LocationMapCalloutSliceMapWithCalloutRightPrimaryAddressLinesItem,
			LocationMapCalloutSliceMapWithCalloutRightPrimaryMapMarkersItem,
			LocationMapCalloutSliceMapWithCalloutRightPrimary,
			LocationMapCalloutSliceVariation,
			LocationMapCalloutSliceMapWithCalloutRight,
			MediaSectionSlice,
			MediaSectionSliceDefaultPrimary,
			MediaSectionSliceFullWidthImagePrimary,
			MediaSectionSliceSectionVideoPrimary,
			MediaSectionSliceVariation,
			MediaSectionSliceDefault,
			MediaSectionSliceFullWidthImage,
			MediaSectionSliceSectionVideo,
			MegamenuSlice,
			MegamenuSliceDefaultPrimary,
			MegamenuSliceMegaVideoPrimary,
			MegamenuSliceImageButtonRowPrimaryLinksItem,
			MegamenuSliceImageButtonRowPrimary,
			MegamenuSliceBlogPrimary,
			MegamenuSliceMegaContextPrimaryContextItem,
			MegamenuSliceMegaContextPrimary,
			MegamenuSliceVariation,
			MegamenuSliceDefault,
			MegamenuSliceMegaVideo,
			MegamenuSliceImageButtonRow,
			MegamenuSliceBlog,
			MegamenuSliceMegaContext,
			ReviewsSlice,
			ReviewsSliceDefaultPrimary,
			ReviewsSliceVariation,
			ReviewsSliceDefault,
			SectionSlice,
			SectionSliceDefaultPrimary,
			SectionSliceContentWithLeadButtonsPrimary,
			SectionSliceContentWithImageColumnPrimary,
			SectionSliceContentWithImageColumnListPrimaryListItem,
			SectionSliceContentWithImageColumnListPrimary,
			SectionSliceContentWithImageFullPrimary,
			SectionSliceContentImageFloatTextPrimary,
			SectionSliceContentImageFloatRightPrimary,
			SectionSliceContentImageTwoColumnsPrimary,
			SectionSliceContentTwoColumnIconListPrimaryItemsItem,
			SectionSliceContentTwoColumnIconListPrimary,
			SectionSliceContentNoImageColumnPrimary,
			SectionSliceContentWithImageLeftRightPrimary,
			SectionSliceContentColumnListPrimaryListItem,
			SectionSliceContentColumnListPrimary,
			SectionSliceVariation,
			SectionSliceDefault,
			SectionSliceContentWithLeadButtons,
			SectionSliceContentWithImageColumn,
			SectionSliceContentWithImageColumnList,
			SectionSliceContentWithImageFull,
			SectionSliceContentImageFloatText,
			SectionSliceContentImageFloatRight,
			SectionSliceContentImageTwoColumns,
			SectionSliceContentTwoColumnIconList,
			SectionSliceContentNoImageColumn,
			SectionSliceContentWithImageLeftRight,
			SectionSliceContentColumnList,
			SoleDeconstructSlice,
			SoleDeconstructSliceDefaultPrimaryItemsItem,
			SoleDeconstructSliceDefaultPrimary,
			SoleDeconstructSliceVariation,
			SoleDeconstructSliceDefault,
			TeamCarouselSlice,
			TeamCarouselSliceDefaultPrimaryMembersItem,
			TeamCarouselSliceDefaultPrimary,
			TeamCarouselSliceVariation,
			TeamCarouselSliceDefault,
			TestimonialSlice,
			TestimonialSliceDefaultPrimary,
			TestimonialSliceVariation,
			TestimonialSliceDefault,
			TestimonialsSlice,
			TestimonialsSliceDefaultPrimary,
			TestimonialsSliceVariation,
			TestimonialsSliceDefault,
			TimelineSlice,
			TimelineSliceVerticalWithImagesPrimaryEventsItem,
			TimelineSliceVerticalWithImagesPrimary,
			TimelineSliceVariation,
			TimelineSliceVerticalWithImages,
			VerticalStepsWithImagesSlice,
			VerticalStepsWithImagesSliceDefaultPrimaryStepsItem,
			VerticalStepsWithImagesSliceDefaultPrimary,
			VerticalStepsWithImagesSliceVideoVerticalStepperPrimaryStepsItem,
			VerticalStepsWithImagesSliceVideoVerticalStepperPrimary,
			VerticalStepsWithImagesSliceVariation,
			VerticalStepsWithImagesSliceDefault,
			VerticalStepsWithImagesSliceVideoVerticalStepper
		}
	}
}