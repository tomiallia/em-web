// Activar cuando estén listas las fotos del local.
const CONFIG = {
  nuestroEspacio: { enabled: false },
};
document.querySelectorAll('[data-feature="nuestroEspacio"]').forEach((seccion) => {
  seccion.hidden = !CONFIG.nuestroEspacio.enabled;
});
