/* LISTA DE STOCK
   Editá este archivo para sumar, cambiar o quitar productos. Cada producto va entre llaves y separado por coma.

   Ejemplo detallado:
   {t:'Pastillas de freno delanteras', c:'pastillas', v:'Volkswagen Gol Trend 2008-2016', m:'Marca (opcional)', p:18500, e:'stock'},

   t = nombre del producto
   c = categoría: pastillas | cables | campanas | discos | otros
   v = detalle o autos para los que sirve (ej: 'Para algunos modelos' o 'Renault Clio 2010-2018')
   m = marca del repuesto (opcional)
   p = precio en pesos (opcional; si no lo ponés, no se muestra precio)
   e = estado: 'stock' (por defecto) | 'pronto' (próximamente) | 'agotado' (sin stock)

   Los productos con estado 'stock' tienen un botón "Consultar" que completa el formulario de contacto. */
const PRODUCTOS=[
 {t:'Pastillas de freno delanteras', c:'pastillas', v:'Para algunos modelos', e:'stock'},
 {t:'Pastillas de freno traseras', c:'pastillas', v:'Para algunos modelos', e:'stock'},
 {t:'Cables de freno de mano', c:'cables', v:'Pocas unidades', e:'stock'},
 /* Cuando lleguen, agregá por ejemplo:
 {t:'Discos de freno', c:'discos', v:'Se suman pronto', e:'pronto'},
 {t:'Campanas de freno', c:'campanas', v:'Se suman pronto', e:'pronto'}, */
];
