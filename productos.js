/* LISTA DE STOCK
   

   t = producto | c = categoría (pastillas, cables, campanas, discos, otros)
   v = autos para los que sirve | m = marca del repuesto (opcional) | p = precio (opcional)
   e = estado: 'stock' | 'pronto' | 'agotado' */
const PRODUCTOS=[
 /* Pastillas de freno (los 5 modelos más patentados) */
 {t:'Pastillas de freno delanteras', c:'pastillas', v:'Toyota Hilux', e:'stock'},
 {t:'Pastillas de freno delanteras', c:'pastillas', v:'Fiat Cronos', e:'stock'},
 {t:'Pastillas de freno delanteras', c:'pastillas', v:'Ford Ranger', e:'stock'},
 {t:'Pastillas de freno delanteras', c:'pastillas', v:'Peugeot 208', e:'stock'},
 {t:'Pastillas de freno delanteras', c:'pastillas', v:'Volkswagen Amarok', e:'stock'},

 /* Discos de freno (los 2 primeros del ranking) */
 {t:'Discos de freno delanteros', c:'discos', v:'Toyota Hilux', e:'stock'},
 {t:'Discos de freno delanteros', c:'discos', v:'Fiat Cronos', e:'stock'},

 /* Campanas de freno (traseras, para versiones con freno a tambor) */
 {t:'Campanas de freno traseras', c:'campanas', v:'Fiat Cronos', e:'stock'},
 {t:'Campanas de freno traseras', c:'campanas', v:'Peugeot 208', e:'stock'},
 {t:'Campanas de freno traseras', c:'campanas', v:'Toyota Hilux', e:'stock'},
];
