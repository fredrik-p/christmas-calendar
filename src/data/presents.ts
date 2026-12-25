export type PresentVariant = 'red' | 'green' | 'gold';

export type Present = {
  id: string;
  variant: PresentVariant;
  /** Path to a file in the `public` folder. */
  image: string;
  /** Describes the image for screen readers. */
  imageAlt: string;
  /** `contain` shows the whole image. `cover` fills the frame and crops the edges. */
  imageFit: 'contain' | 'cover';
  text: string;
};

// Change the image, imageAlt and text of each present here.
export const presents: Present[] = [
  {
    id: 'present-1',
    variant: 'red',
    image: '/presents/present-1.png',
    imageAlt: 'En sko från Salomon i brunt, grått och beige',
    imageFit: 'contain',
    text: 'Skobidrag',
  },
  {
    id: 'present-2',
    variant: 'green',
    image: '/presents/present-2.png',
    imageAlt: 'En randig mössa från Marimekko i blått, rosa och beige',
    imageFit: 'contain',
    text: 'Mössa',
  },
  {
    id: 'present-3',
    variant: 'gold',
    image: '/presents/present-3.jpg',
    imageAlt: 'Porträtt av en person med ljust hår bakom svart tyll',
    imageFit: 'cover',
    text: 'Eee Gee at Vega',
  },
];
