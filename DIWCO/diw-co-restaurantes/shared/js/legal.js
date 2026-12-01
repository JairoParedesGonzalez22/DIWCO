/* =====================================================================
   legal.js  ·  PÁGINA "SOBRE NOSOTROS Y LEGAL"
   ---------------------------------------------------------------------
   El botón "Configurar cookies" abre o cierra un pequeño panel; al
   guardar, se recuerda la elección (la misma que usa el aviso de Inicio).
   Orden de scripts:  jQuery → main.js → legal.js
   ===================================================================== */
$(function () {
  var $boton = $('#btn-cookies');
  var $panel = $('#panel-cookies');

  // Abrir / cerrar el panel
  $boton.on('click', function () {
    $panel.prop('hidden', !$panel.prop('hidden'));
    $boton.attr('aria-expanded', String(!$panel.prop('hidden')));
  });

  // Guardar preferencias
  $('#guardar-cookies').on('click', function () {
    DIW.guardar('diw-cookies', 'personalizado');
    $panel.prop('hidden', true);
    $('#cookies-ok').prop('hidden', false);
  });
});