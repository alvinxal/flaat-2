export const projectsIndexQuery = `
  *[_type == "project" && (
    ($locale == "id" && defined(slugId.current)) ||
    ($locale == "en" && defined(slugEn.current) && defined(titleEn) && defined(bodyEn))
  )]
    | order(coalesce(year, "") desc, _createdAt desc)
    {
      _id,
      "title": select($locale == "en" => titleEn, titleId),
      "slug": select($locale == "en" => slugEn.current, slugId.current),
      "description": select($locale == "en" => descriptionEn, descriptionId),
      heroImage,
      heroAlt,
      "types": types[]->{title, "slug": slug.current},
      "services": services[]->title
    }
`;

export const projectsFilterTypesQuery = `
  *[_type == "projectType" && defined(slug.current)]
    | order(title asc)[0...3] {
      _id,
      title,
      "slug": slug.current
    }
`;

export const projectBySlugQuery = `
  *[_type == "project" && (
    ($locale == "id" && slugId.current == $slug) ||
    ($locale == "en" && slugEn.current == $slug)
  )][0] {
    _id,
    "title": select($locale == "en" => titleEn, titleId),
    "slug": select($locale == "en" => slugEn.current, slugId.current),
    "translations": {
      "id": select(defined(slugId.current) => slugId.current),
      "en": select(defined(slugEn.current) && defined(titleEn) && defined(bodyEn) => slugEn.current)
    },
    "description": select($locale == "en" => descriptionEn, descriptionId),
    year,
    client,
    timeline,
    liveUrl,
    heroImage,
    heroAlt,
    "types": types[]->{title, "slug": slug.current},
    "services": services[]->{title, "slug": slug.current},
    "body": select($locale == "en" => bodyEn, bodyId)
  }
`;

export const relatedProjectsBySlugQuery = `
  *[_type == "project" && (
    ($locale == "id" && defined(slugId.current) && slugId.current != $slug) ||
    ($locale == "en" && defined(slugEn.current) && defined(titleEn) && defined(bodyEn) && slugEn.current != $slug)
  )]
    | order(coalesce(year, "") desc, _createdAt desc)[0...2] {
      _id,
      "title": select($locale == "en" => titleEn, titleId),
      "slug": select($locale == "en" => slugEn.current, slugId.current),
      "description": select($locale == "en" => descriptionEn, descriptionId),
      heroImage,
      heroAlt,
      "types": types[]->title
    }
`;

export const projectSlugsQuery = `
  *[_type == "project" && defined(slugId.current)] {
    "id": slugId.current,
    "en": select(defined(slugEn.current) && defined(titleEn) && defined(bodyEn) => slugEn.current)
  }
`;

// A post is listed in a locale only when that locale's content is complete.
const postInLocale = `(
  ($locale == "id" && defined(slugId.current)) ||
  ($locale == "en" && defined(slugEn.current) && defined(titleEn) && defined(bodyEn))
)`;

export const postsIndexQuery = `
  *[_type == "post" && ${postInLocale} && defined(publishedAt) && publishedAt <= now()]
    | order(publishedAt desc)
    {
      _id,
      "title": select($locale == "en" => titleEn, titleId),
      "slug": select($locale == "en" => slugEn.current, slugId.current),
      "excerpt": select($locale == "en" => excerptEn, excerptId),
      publishedAt,
      mainImage,
      "imageAlt": mainImage.alt,
      "author": author->name,
      "categories": categories[]->{"title": title, "slug": slug.current}
    }
`;

export const postBySlugQuery = `
  *[_type == "post" && defined(publishedAt) && publishedAt <= now() && (
    ($locale == "id" && slugId.current == $slug) ||
    ($locale == "en" && slugEn.current == $slug && defined(titleEn) && defined(bodyEn))
  )][0] {
    _id,
    "title": select($locale == "en" => titleEn, titleId),
    "slug": select($locale == "en" => slugEn.current, slugId.current),
    "translations": {
      "id": select(defined(slugId.current) => slugId.current),
      "en": select(defined(slugEn.current) && defined(titleEn) && defined(bodyEn) => slugEn.current)
    },
    "excerpt": select($locale == "en" => excerptEn, excerptId),
    publishedAt,
    _updatedAt,
    mainImage,
    "imageAlt": mainImage.alt,
    "author": author->name,
    "categories": categories[]->{"title": title, "slug": slug.current},
    "body": select($locale == "en" => bodyEn, bodyId)
  }
`;

export const postSlugsQuery = `
  *[_type == "post" && defined(slugId.current) && defined(publishedAt) && publishedAt <= now()] {
    "id": slugId.current,
    "en": select(defined(slugEn.current) && defined(titleEn) && defined(bodyEn) => slugEn.current)
  }
`;

export const relatedPostsBySlugQuery = `
  *[_type == "post" && ${postInLocale} && defined(publishedAt) && publishedAt <= now() &&
    select($locale == "en" => slugEn.current, slugId.current) != $slug]
    | order(publishedAt desc)[0...2]
    {
      _id,
      "title": select($locale == "en" => titleEn, titleId),
      "slug": select($locale == "en" => slugEn.current, slugId.current),
      "excerpt": select($locale == "en" => excerptEn, excerptId),
      publishedAt,
      mainImage,
      "imageAlt": mainImage.alt,
      "categories": categories[]->title
    }
`;

export const sitemapPostsQuery = `
  *[_type == "post" && defined(slugId.current) && defined(publishedAt) && publishedAt <= now()] {
    "slugId": slugId.current,
    "slugEn": slugEn.current,
    "hasEn": defined(slugEn.current) && defined(titleEn) && defined(bodyEn),
    _updatedAt
  }
`;
