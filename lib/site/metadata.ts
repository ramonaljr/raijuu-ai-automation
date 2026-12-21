import type { Metadata } from 'next';
import { SITE } from '@/lib/site/content';

export type PageMetadataOptions = {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
};

const SITE_NAME = 'Raijuu AI';
const DEFAULT_OG_IMAGE = '/opengraph-image';

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const baseUrl = SITE.url.replace(/\/$/, '');
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${baseUrl}${normalizedPath}`;
}

export function createPageMetadata(opts: PageMetadataOptions): Metadata {
  const {
    title,
    absoluteTitle = false,
    description,
    path,
    type = 'website',
    image = DEFAULT_OG_IMAGE,
    publishedTime,
    modifiedTime,
    noIndex = false,
  } = opts;

  const canonicalPath = path === '' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = toAbsoluteUrl(canonicalPath);
  const imageUrl = toAbsoluteUrl(image);
  const socialTitle =
    absoluteTitle || title.toLowerCase().includes('raijuu') ? title : `${title} | ${SITE_NAME}`;

  const ogBase = {
    title: socialTitle,
    description,
    url: canonicalUrl,
    siteName: SITE_NAME,
    locale: 'en_US',
    images: [
      {
        url: imageUrl,
        width: 1200,
        height: 630,
        alt: socialTitle,
      },
    ],
  };

  const openGraph: Metadata['openGraph'] =
    type === 'article'
      ? {
          ...ogBase,
          type: 'article',
          ...(publishedTime ? { publishedTime } : {}),
          ...(modifiedTime ? { modifiedTime } : {}),
        }
      : {
          ...ogBase,
          type: 'website',
        };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [imageUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  };
}
