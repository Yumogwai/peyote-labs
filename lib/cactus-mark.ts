/**
 * Peyote mark, seen from above (24×24): a six-lobed rosette with radial ribs,
 * a wool tuft on each lobe and a pink bloom at the crown. Shared by the logo,
 * chat launcher and icons.
 */
export const CACTUS = {
  body: 'M7.8 4.73Q12 -0.9 16.2 4.73Q23.17 5.55 20.4 12Q23.17 18.45 16.2 19.27Q12 24.9 7.8 19.27Q0.83 18.45 3.6 12Q0.83 5.55 7.8 4.73Z',
  ribs: 'M12.96 9.05Q14.63 6.61 16.05 4.99M15.03 11.36Q17.99 11.58 20.1 12M14.07 14.3Q15.36 16.97 16.05 19.01M11.04 14.95Q9.37 17.39 7.95 19.01M8.97 12.64Q6.01 12.42 3.9 12M9.93 9.7Q8.64 7.03 7.95 4.99',
  tufts: [[12, 5.4], [17.7, 8.7], [17.7, 15.3], [12, 18.6], [6.3, 15.3], [6.3, 8.7]],
  petals: [-90, -18, 54, 126, 198],
  pop: '#ff2d8a',
  gold: '#e3b55c',
} as const
