(function (global) {
  'use strict';

  // Configura aquí el número real de WhatsApp de Cerdonio's (código país + número, sin '+' ni espacios)
  const CONFIG = {
    brandName: "CERDONIO'S",
    tagline: {
      es: 'Tu chicharronería favorita',
      en: 'Your favorite chicharronería'
    },
    casonaLine: {
      es: 'Patio, sillar y tradición arequipeña',
      en: 'Courtyard, sillar stone & Arequipa tradition'
    },
    location: {
      es: 'Arequipa, Perú · En nuestra casona tradicional',
      en: 'Arequipa, Peru · Inside our traditional casona'
    },
    whatsappPhone: '51999999999',
    logoStickerImg: 'assets/logo-sticker.webp'
  };

  const UI = {
    es: {
      allFilter: 'Toda la Carta',
      tapHint: 'Ver detalle',
      dragHint: 'Mueve o arrastra cada plato en 3D · Toca para ver descripción',
      basketLabel: 'Canasta',
      basketTitle: 'Tu canasta',
      basketEmpty: 'Tu canasta está vacía.\nToca + en cualquier plato o porción para armar tu pedido.',
      addToBasket: 'Agregar a la canasta',
      addedToast: (name) => `✓ Agregado: ${name}`,
      totalLabel: 'Total',
      clearBasket: 'Vaciar canasta',
      sendWaOrder: 'Hacer pedido por WhatsApp',
      notePlaceholder: 'N° de mesa, tu nombre o nota (opcional)',
      orderModes: { mesa: '🪑 En casona', llevar: '🛍️ Para llevar', delivery: '🛵 Delivery' },
      waOrderHeader: "Hola Cerdonio's, quisiera hacer este pedido:",
      waOrderModeLabel: 'Modalidad',
      waOrderNoteLabel: 'Detalle / Nota',
      waOrderTotalLabel: 'Total estimado',
      ingredientsTitle: 'Descripción e ingredientes',
      familyBadge: 'Familiar',
      portionsHint: 'Guarniciones y adicionales · Toca + para agregar',
      footerNote: 'Carta visual 3D · Precios en Soles (S/)'
    },
    en: {
      allFilter: 'Full Menu',
      tapHint: 'View details',
      dragHint: 'Tilt or drag any dish in 3D · Tap for ingredients',
      basketLabel: 'Basket',
      basketTitle: 'Your basket',
      basketEmpty: 'Your basket is empty.\nTap + on any dish or side to build your order.',
      addToBasket: 'Add to basket',
      addedToast: (name) => `✓ Added: ${name}`,
      totalLabel: 'Total',
      clearBasket: 'Clear basket',
      sendWaOrder: 'Order via WhatsApp',
      notePlaceholder: 'Table #, your name or note (optional)',
      orderModes: { mesa: '🪑 Dine-in', llevar: '🛍️ Takeout', delivery: '🛵 Delivery' },
      waOrderHeader: "Hello Cerdonio's, I would like to place this order:",
      waOrderModeLabel: 'Order type',
      waOrderNoteLabel: 'Details / Note',
      waOrderTotalLabel: 'Estimated total',
      ingredientsTitle: 'Description & ingredients',
      familyBadge: 'Family Feast',
      portionsHint: 'Sides & extras · Tap + to add',
      footerNote: '3D Visual Menu · Prices in Peruvian Soles (S/)'
    }
  };

  const SECTIONS = [
    {
      id: 'chicharrones',
      title: { es: 'CHICHARRONES', en: 'CHICHARRONES' },
      sub: { es: 'Chicharrones clásicos, especiales y plato familiar', en: 'Classic, house chicharrones & family feast' },
      items: [
        {
          id: 'chicharron-clasico',
          name: { es: 'Chicharrón Clásico', en: 'Classic Chicharrón' },
          desc: {
            es: 'Presas de cerdo, papas al horno, camote en bastones, canchita achicharronada y sarza criolla.',
            en: 'Crispy pork cuts, baked potatoes, sweet potato sticks, toasted corn (canchita) and sarza criolla.'
          },
          price: '20.00',
          img: 'assets/dishes/chicharron-clasico.webp'
        },
        {
          id: 'chicharron-andino',
          name: { es: 'Chicharrón Sabor Andino', en: 'Andean Flavor Chicharrón' },
          desc: {
            es: 'Panceta de cerdo, papas yema al horno, tunta revuelta, canchita achicharronada y sarza criolla.',
            en: 'Crispy pork belly, baked yellow potatoes, scrambled tunta, toasted corn and sarza criolla.'
          },
          price: '25.00',
          img: 'assets/dishes/chicharron-andino.webp'
        },
        {
          id: 'chicharron-aguacate',
          name: { es: 'Chicharrón con Aguacate', en: 'Chicharrón with Avocado' },
          desc: {
            es: 'Crocante panceta de cerdo, camote frito en bastones, canchita achicharronada, papa yema al horno, aguacate y sarza criolla.',
            en: 'Crispy pork belly, fried sweet potato sticks, toasted corn, baked yellow potato, fresh avocado and sarza criolla.'
          },
          price: '35.00',
          img: 'assets/dishes/chicharron-aguacate.webp'
        },
        {
          id: 'cerdonauta-arequipeno',
          name: { es: 'Cerdonauta Arequipeño', en: 'Arequipa Cerdonauta' },
          desc: {
            es: 'Crocante panceta de cerdo, camote frito en bastones, canchita achicharronada, pastel de papa, rocoto relleno, sarza criolla y ají de casa.',
            en: 'Crispy pork belly, fried sweet potato sticks, toasted corn, Arequipa potato gratin, stuffed rocoto pepper, sarza criolla and house chili sauce.'
          },
          price: '40.00',
          img: 'assets/dishes/cerdonauta-arequipeno.webp'
        },
        {
          id: 'canchicharron',
          name: { es: 'Canchicharrón', en: 'Canchicharrón (1 Kg)' },
          desc: {
            es: 'Un kilo de canchita achicharronada, con crujientes trozos de panceta y camotes fritos en bastones.',
            en: 'One kilo of toasted Peruvian corn with crispy pork belly bites and fried sweet potato sticks.'
          },
          price: '25.00',
          img: 'assets/dishes/canchicharron.webp'
        },
        {
          id: 'plato-familiar',
          name: { es: 'Plato familiar arequipeño', en: 'Arequipa Family Feast' },
          badgeType: 'family',
          desc: {
            es: 'Un festín diseñado para celebrar la mesa compartida:\n1.- Pastel de papa (Arequipeño, horneado al punto, cremoso y cubierto con queso gratinado) y/o papas yema al horno y camotes fritos en bastones.\n2.- Seis rocotos rellenos, de sabor intenso y relleno artesanal.\n3.- Panceta de cerdo (1.5 Kg.), piel crujiente y carne jugosa que evoca lo mejor de la tradición.\n4.- Bebida natural (1L.) refrescante.\n5.- Ají especial tipo ocopa, de textura suave y sabor profundo y sarza criolla.',
            en: 'A feast designed for the shared table:\n1. Creamy baked Arequipa potato gratin (pastel de papa) and/or baked yellow potatoes & fried sweet potato sticks.\n2. Six artisan stuffed rocoto peppers.\n3. Crispy pork belly (1.5 kg), crunchy skin and juicy meat.\n4. Refreshing natural drink (1L).\n5. Special ocopa-style chili sauce and sarza criolla.'
          },
          price: '150.00',
          img: 'assets/dishes/plato-familiar.webp'
        }
      ]
    },
    {
      id: 'cuy-costillas',
      title: { es: 'CUY Y COSTILLAS', en: 'CUY & RIBS' },
      sub: { es: 'Cuy chactado, costillas de cerdo y costillar de cordero', en: 'Cuy chactado, pork ribs & lamb ribs' },
      items: [
        {
          id: 'cuy-chactado',
          name: { es: 'Cuy Chactado', en: 'Crispy Cuy Chactado' },
          desc: {
            es: 'Crujiente y tierno cuy, tunta revuelta, pastel de papa, camotes fritos en bastones, canchita achicharronada, ají de casa y sarza criolla.',
            en: 'Crispy and tender traditional fried guinea pig, scrambled tunta, potato gratin, sweet potato sticks, toasted corn, house chili sauce and sarza criolla.'
          },
          price: '70.00',
          img: 'assets/dishes/cuy-chactado.webp'
        },
        {
          id: 'costillitas-bbq',
          name: { es: 'Costillitas de cerdo a la BBQ', en: 'BBQ Pork Belly Ribs' },
          desc: {
            es: 'Panceta de cerdo bañadas en salsa BBQ, camote frito en bastones, papa yema al horno y/o papas fritas, y ensalada de legumbres.',
            en: 'Pork belly glazed in BBQ sauce, sweet potato sticks, baked yellow potato and/or French fries, and vegetable salad.'
          },
          price: '35.00',
          img: 'assets/dishes/costillitas-bbq.webp'
        },
        {
          id: 'costillar-dorado',
          name: { es: 'Costillar Dorado', en: 'Golden Lamb Ribs' },
          desc: {
            es: 'Crocante costillar de cordero, camote frito en bastones, tunta revuelta, canchita achicharronada, pastel de papa, sarza criolla y ají de casa.',
            en: 'Crispy golden lamb ribs, sweet potato sticks, scrambled tunta, toasted corn, potato gratin, sarza criolla and house chili sauce.'
          },
          price: '40.00',
          img: 'assets/dishes/costillar-dorado.webp'
        }
      ]
    },
    {
      id: 'pollo-alitas',
      title: { es: 'POLLO Y ALITAS', en: 'CHICKEN & WINGS' },
      sub: { es: 'Pollo a la plancha, broaster y alitas en salsa', en: 'Grilled & broaster chicken and glazed wings' },
      items: [
        {
          id: 'pollo-plancha',
          name: { es: 'Pollo a la plancha', en: 'Grilled Chicken Fillet' },
          desc: {
            es: 'Filete de pollo, papa yema al horno y/o papas fritas, bastones de camotes fritos, ensalada de legumbres y ají de casa.',
            en: 'Grilled chicken breast fillet, baked yellow potato and/or French fries, fried sweet potato sticks, vegetable salad and house chili sauce.'
          },
          price: '25.00',
          img: 'assets/dishes/pollo-plancha.webp'
        },
        {
          id: 'pollo-broaster',
          name: { es: 'Pollo Broaster', en: 'Broaster Chicken' },
          desc: {
            es: 'Presas de pollo broaster, papas yema al horno y/o papas fritas, camote frito en bastones y ensalada de legumbres.',
            en: 'Crispy broaster chicken pieces, baked yellow potatoes and/or French fries, fried sweet potato sticks and vegetable salad.'
          },
          price: '25.00',
          img: 'assets/dishes/pollo-broaster.webp'
        },
        {
          id: 'alitas-bbq',
          name: { es: 'Alitas BBQ', en: 'BBQ Wings' },
          desc: {
            es: 'Alitas de pollo bañadas en salsa BBQ, papas yema al horno y/o papas fritas, y ensalada de legumbres.',
            en: 'Chicken wings glazed in BBQ sauce, baked yellow potatoes and/or French fries, and vegetable salad.'
          },
          price: '28.00',
          img: 'assets/dishes/alitas-bbq.webp'
        },
        {
          id: 'alitas-maracuya',
          name: { es: 'Alitas Maracuyá', en: 'Passion Fruit Wings' },
          desc: {
            es: 'Alitas de pollo bañadas en salsa de maracuyá, papa yema al horno y/o papas fritas y ensalada de legumbres.',
            en: 'Chicken wings glazed in passion fruit sauce, baked yellow potato and/or French fries, and vegetable salad.'
          },
          price: '28.00',
          img: 'assets/dishes/alitas-maracuya.webp'
        },
        {
          id: 'alitas-bufalo',
          name: { es: 'Alitas Búfalo', en: 'Spicy Buffalo Wings' },
          desc: {
            es: 'Alitas de pollo bañadas en salsa búfalo (picante), papa yema al horno y/o papas fritas y ensalada de legumbres.',
            en: 'Chicken wings tossed in spicy buffalo sauce, baked yellow potato and/or French fries, and vegetable salad.'
          },
          price: '28.00',
          img: 'assets/dishes/alitas-bufalo.webp'
        },
        {
          id: 'alitas-broaster',
          name: { es: 'Alitas Broaster', en: 'Broaster Wings' },
          desc: {
            es: 'Alitas de pollo broaster, papa yema al horno y/o papas fritas, ensalada de legumbres y ají de casa.',
            en: 'Crispy broaster chicken wings, baked yellow potato and/or French fries, vegetable salad and house chili sauce.'
          },
          price: '25.00',
          img: 'assets/dishes/alitas-broaster.webp'
        }
      ]
    }
  ];

  const PORTIONS = {
    id: 'porciones',
    title: { es: 'PORCIONES', en: 'SIDES & PORTIONS' },
    items: [
      { id: 'pastel-papa', name: { es: 'Pastel de papa', en: 'Arequipa Potato Gratin' }, price: '10.00' },
      { id: 'rocoto-relleno', name: { es: 'Rocoto relleno', en: 'Stuffed Rocoto Pepper' }, price: '5.00' },
      { id: 'tunta-revuelta', name: { es: 'Tunta revuelta', en: 'Scrambled Tunta' }, price: '5.00' },
      { id: 'camote-frito', name: { es: 'Camote frito en bastones', en: 'Sweet Potato Sticks' }, price: '5.00' },
      { id: 'papas-horno', name: { es: 'Papas al horno', en: 'Baked Potatoes' }, price: '5.00' },
      { id: 'ensalada-legumbres', name: { es: 'Ensalada de legumbres', en: 'Vegetable Salad' }, price: '5.00' },
      { id: 'sarza-criolla', name: { es: 'Sarza criolla', en: 'Sarza Criolla (Onion Relish)' }, price: '5.00' },
      { id: 'aguacate', name: { es: 'Aguacate', en: 'Fresh Avocado' }, price: '5.00' }
    ]
  };

  global.CERDONIOS_CLASSIC = { CONFIG, UI, SECTIONS, PORTIONS };
})(window);
