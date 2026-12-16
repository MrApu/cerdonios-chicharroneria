(function (global) {
  'use strict';

  // Configura aquí el número real de WhatsApp de Cerdonio's (código país + número, sin '+' ni espacios)
  const CONFIG = {
    brandName: "CERDONIO'S",
    tagline: {
      es: 'Tu chicharronería favorita · Sabor Characato',
      en: 'Your favorite chicharronería · Characato Flavor'
    },
    casonaLine: {
      es: 'Patio, sillar y tradición characata',
      en: 'Courtyard, sillar stone & Characato tradition'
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
      weekendBadge: 'Solo Sáb. y Dom.',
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
      weekendBadge: 'Sat & Sun Only',
      familyBadge: 'Family Feast',
      portionsHint: 'Sides & extras · Tap + to add',
      footerNote: '3D Visual Menu · Prices in Peruvian Soles (S/)'
    }
  };

  const SECTIONS = [
    {
      id: 'chicharrones',
      title: { es: 'TU CHICHARRONERÍA FAVORITA', en: 'YOUR FAVORITE CHICHARRONERÍA' },
      sub: { es: 'Chicharrones clásicos y costillas', en: 'Classic chicharrones & ribs' },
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
      id: 'corregidor',
      title: { es: "CERDONIO'S & CORREGIDOR", en: "CERDONIO'S & CORREGIDOR" },
      sub: { es: 'Especialidades de panceta crocante', en: 'Signature crispy pork belly styles' },
      items: [
        {
          id: 'chicharron-andino',
          name: { es: 'Chicharrón sabor Andino', en: 'Andean Flavor Chicharrón' },
          desc: {
            es: 'Panceta de cerdo, papas yema al horno, tunta revuelta, canchita achicharronada y sarza criolla.',
            en: 'Crispy pork belly, baked yellow potatoes, scrambled tunta, toasted corn and sarza criolla.'
          },
          price: '25.00',
          img: 'assets/dishes/chicharron-andino.webp'
        },
        {
          id: 'chicharron-arequipeno',
          name: { es: 'Chicharrón Arequipeño', en: 'Arequipa Chicharrón' },
          desc: {
            es: 'Crocante panceta de cerdo, camote frito en bastones, canchita achicharronada, papa yema al horno, sarza criolla y ají de casa.',
            en: 'Crispy pork belly, fried sweet potato sticks, toasted corn, baked yellow potato, sarza criolla and house chili sauce.'
          },
          price: '35.00',
          img: 'assets/dishes/chicharron-arequipeno.webp'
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
          id: 'q-chicharron',
          name: { es: "Q' Chicharrón", en: "Q' Chicharrón" },
          desc: {
            es: 'Crocante panceta de cerdo, camote frito en bastones, canchita achicharronada, papa yema al horno, bastones de queso, sarza criolla y ají de casa.',
            en: 'Crispy pork belly, fried sweet potato sticks, toasted corn, baked yellow potato, fried cheese sticks, sarza criolla and house chili sauce.'
          },
          price: '35.00',
          img: 'assets/dishes/q-chicharron.webp'
        }
      ]
    },
    {
      id: 'especiales',
      title: { es: 'SUAVE POR DENTRO · CRUJIENTE POR FUERA', en: 'TENDER INSIDE · CRISPY OUTSIDE' },
      sub: { es: 'Plato familiar, cuy y canchicharrón', en: 'Family feast, cuy chactado & canchicharrón' },
      items: [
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
        },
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
          id: 'canchicharron',
          name: { es: 'Canchicharrón', en: 'Canchicharrón (1 Kg)' },
          desc: {
            es: 'Un kilo de canchita achicharronada, con crujientes trozos de panceta y camotes fritos en bastones.',
            en: 'One kilo of toasted Peruvian corn with crispy pork belly bites and fried sweet potato sticks.'
          },
          price: '25.00',
          img: 'assets/dishes/canchicharron.webp'
        }
      ]
    },
    {
      id: 'alitas-pollos',
      title: { es: 'ALITAS & POLLOS', en: 'WINGS & CHICKEN' },
      sub: { es: 'Alitas en salsa, broaster y a la plancha', en: 'Glazed wings, broaster & grilled chicken' },
      items: [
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
          id: 'pollo-plancha',
          name: { es: 'Pollo a la plancha', en: 'Grilled Chicken Fillet' },
          desc: {
            es: 'Filete de pollo, papa yema al horno y/o papas fritas, bastones de camotes fritos, ensalada de legumbres y ají de casa.',
            en: 'Grilled chicken breast fillet, baked yellow potato and/or French fries, fried sweet potato sticks, vegetable salad and house chili sauce.'
          },
          price: '25.00',
          img: 'assets/dishes/pollo-plancha.webp'
        }
      ]
    },
    {
      id: 'finde',
      title: { es: 'SOLO SÁBADO Y DOMINGOS', en: 'SATURDAY & SUNDAY ONLY' },
      sub: { es: 'Platos tradicionales de fin de semana', en: 'Traditional weekend regional dishes' },
      items: [
        {
          id: 'chairito',
          name: { es: 'Chairito', en: 'Chairito' },
          badgeType: 'weekend',
          desc: {
            es: 'Plato tradicional, preparado con ingredientes carne de cordero, tripitas, chuño e insumos naturales de nuestra región.',
            en: 'Traditional regional dish prepared with lamb meat, crispy tripe, Andean chuño and natural local ingredients.'
          },
          price: '20.00',
          img: 'assets/dishes/chairito.webp'
        },
        {
          id: 'menestron',
          name: { es: 'Menestrón', en: 'Menestrón' },
          badgeType: 'weekend',
          desc: {
            es: 'Es un plato de fusión, tiene como ingredientes carne, yuca, zapallo, choclo e insumos naturales de nuestra región.',
            en: 'Fusion hearty soup prepared with beef, cassava, pumpkin, Andean corn and natural regional ingredients.'
          },
          price: '20.00',
          img: 'assets/dishes/menestron.webp'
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
