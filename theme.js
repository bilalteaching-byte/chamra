// CHAMRA — shared Tailwind theme
// Include this AFTER the Tailwind CDN script on every page.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        cream:    '#F2E9DA', // page background — undyed hide
        paper:    '#FBF7EF', // card / panel background
        espresso: '#2A1C12', // darkest — footer, nav, deep text
        saddle:   '#7A4A24', // primary brand brown
        cognac:   '#A8703D', // secondary brown / hover
        rust:     '#BF4E1F', // CTA / accent
        charcoal: '#2B241F', // body text
        thread:   '#C9A86A', // stitching gold thread accent
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Outfit"', 'sans-serif'],
      },
    },
  },
};
