const thumbnails:Record<string,string>={'assets/zellner-portrait.webp':'assets/carousel/zellner.webp'};
export function carouselPortrait(src:string){const relative=src.startsWith(import.meta.env.BASE_URL)?src.slice(import.meta.env.BASE_URL.length).split('?')[0]:'';return thumbnails[relative]?import.meta.env.BASE_URL+thumbnails[relative]:src;}
