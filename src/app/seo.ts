import { Service } from '@angular/core';
import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';


@Service()
export class Seo {
    private title = inject(Title);
  private meta = inject(Meta);
  private document = inject(DOCUMENT);

  updateSEO(
    pageTitle: string,
    description: string,
    url: string,
    image?: string
  ): void {

    this.title.setTitle(pageTitle);

    this.meta.updateTag({
      name: 'description',
      content: description
    });

    this.meta.updateTag({
      property: 'og:title',
      content: pageTitle
    });

    this.meta.updateTag({
      property: 'og:description',
      content: description
    });

    this.meta.updateTag({
      property: 'og:url',
      content: url
    });

    this.meta.updateTag({
      property: 'og:type',
      content: 'website'
    });

    if (image) {
      this.meta.updateTag({
        property: 'og:image',
        content: image
      });
    }

    // Canonical URL
    let canonical = this.document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }

    canonical.href = url;
  }
}
