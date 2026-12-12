/* Recoloration de rendu : l'image source et sa silhouette restent inchangées.
   Les lignes de la matrice somment à 1 : les gris du métal sont conservés. */
export function brandFilters() {
  return `<svg class="logo-filter-defs" xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" focusable="false"><defs><filter id="exelium-champagne" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.08 0 0.92 0 0  0.16 0.80 0.04 0 0  0.78 0 0.22 0 0  0 0 0 1 0"/></filter></defs></svg>`;
}
