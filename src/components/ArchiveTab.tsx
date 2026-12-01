import React from 'react';
import { CardsCarousel, CarouselCard } from './CardsCarousel';
export const ARCHIVE_ARTICLES: CarouselCard[] = [];
export const ArchiveTab: React.FC = () => <section className="w-full min-w-0">{ARCHIVE_ARTICLES.length ? <CardsCarousel cards={ARCHIVE_ARTICLES} centerControls={true} /> : <div className="bg-white border border-stone-200 rounded-xl p-10 text-center font-serif text-stone-600">Complete works will appear here as they are added.</div>}</section>;
