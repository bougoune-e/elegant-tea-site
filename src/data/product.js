// src/data/product.js

const rawProducts = [
    { 
        id: 'prd-001', 
        name: 'Cookies', 
        price: '1000f', 
        image: 'Pictures/cookies.jpg',
        category: 'pastry',
        description: 'Délicieux cookies maison'
    },
    { 
        id: 'prd-002', 
        name: 'Gaufre au sucre', 
        price: '1200f', 
        image: 'Pictures/gauffre au sucre.jpg',
        category: 'pastry',
        description: 'Gaufre croustillante au sucre'
    },
    { 
        id: 'prd-003', 
        name: 'Gaufre au chocolat', 
        price: '1200f', 
        image: 'Pictures/gaufre au chocolat.jpg',
        category: 'pastry',
        description: 'Gaufre au chocolat belge'
    },
    { 
        id: 'prd-004', 
        name: 'Gaufres au miel', 
        price: '1200f', 
        image: 'Pictures/Gaufres au miel.jpg',
        category: 'pastry',
        description: 'Gaufres dorées au miel'
    },
    { 
        id: 'prd-005', 
        name: 'Jus de bissap', 
        price: '1000f', 
        image: 'Pictures/jus de bissap.jpg',
        category: 'juice',
        description: 'Jus de bissap rafraîchissant'
    },
    { 
        id: 'prd-006', 
        name: 'Jus de coco', 
        price: '1000f', 
        image: 'Pictures/jus de coco.jpg',
        category: 'juice',
        description: 'Jus de coco naturel'
    },
    { 
        id: 'prd-007', 
        name: 'Jus de gingembre', 
        price: '1000f', 
        image: 'Pictures/jus de gingembre.jpg',
        category: 'juice',
        description: 'Jus de gingembre énergisant'
    },
    { 
        id: 'prd-008', 
        name: 'Jus de pastèque', 
        price: '1000f', 
        image: 'Pictures/jus de pasteque.jpg',
        category: 'juice',
        description: 'Jus de pastèque rafraîchissant'
    },
    { 
        id: 'prd-009', 
        name: 'Smoothie a l\'avocat', 
        price: '1100f / 1200f', 
        image: 'Pictures/Smoothie -Avocat.jpg',
        category: 'smoothie',
        description: 'Smoothie crémeux a l\'avocat'
    },
    { 
        id: 'prd-010', 
        name: 'Smoothie a l\'ananas', 
        price: '1100f / 1200f', 
        image: 'Pictures/smoothie a lananas (2).jpg',
        category: 'smoothie',
        description: 'Smoothie tropical a l\'ananas'
    },
    { 
        id: 'prd-011', 
        name: 'Smoothie a l\'ananas', 
        price: '1100f / 1200f', 
        image: 'Pictures/smoothie a lananas (3).jpg',
        category: 'smoothie',
        description: 'Smoothie exotique a l\'ananas'
    },
    { 
        id: 'prd-012', 
        name: 'Smoothie a la mangue', 
        price: '1100f / 1200f', 
        image: 'Pictures/smoothie mangue.jpg',
        category: 'smoothie',
        description: 'Smoothie doux a la mangue'
    },
    { 
        id: 'prd-013', 
        name: 'Smoothie a la papaye', 
        price: '1100f / 1200f', 
        image: 'Pictures/smoothie papaye.jpg',
        category: 'smoothie',
        description: 'Smoothie vitaminé a la papaye'
    },
    { 
        id: 'prd-014', 
        name: 'Thé a la pêche', 
        price: '1000f', 
        image: 'Pictures/the a la peche.jpg',
        category: 'tea',
        description: 'Thé parfumé a la pêche'
    },
    { 
        id: 'prd-015', 
        name: 'Thé au lait aux haricots rouges', 
        price: '1000f / 1100f', 
        image: 'Pictures/the au lait aux haricots rouges.jpg',
        category: 'tea',
        description: 'Thé au lait crémeux aux haricots rouges'
    },
    { 
        id: 'prd-016', 
        name: 'Thé au lait aux jellys', 
        price: '1000f / 1100f', 
        image: 'Pictures/the au lait aux jellys.jpg',
        category: 'tea',
        description: 'Thé au lait avec perles de tapioca'
    },
    { 
        id: 'prd-017', 
        name: 'Thé au lait aux mélanges', 
        price: '1100f / 1200f', 
        image: 'Pictures/the au lait aux melanges.jpg',
        category: 'tea',
        description: 'Thé au lait avec mélange de fruits'
    },
    { 
        id: 'prd-018', 
        name: 'Thé au lait aux noisettes et sel de mer', 
        price: '1100f / 1200f', 
        image: 'Pictures/the au lait aux noisettes et sel de mer.jpg',
        category: 'tea',
        description: 'Thé au lait caramélisé aux noisettes'
    },
    { 
        id: 'prd-019', 
        name: 'Thé au lait aux perles', 
        price: '1000f / 1100f', 
        image: 'Pictures/the au lait aux perles.jpg',
        category: 'tea',
        description: 'Thé au lait avec perles de tapioca'
    },
    { 
        id: 'prd-020', 
        name: 'Thé au lait (classique)', 
        price: '900f / 1000f', 
        image: 'Pictures/the au lait.jpg',
        category: 'tea',
        description: 'Notre thé au lait signature'
    },
    { 
        id: 'prd-021', 
        name: 'Thé au raisin', 
        price: '1100f / 1200f', 
        image: 'Pictures/the au raisin.jpg',
        category: 'tea',
        description: 'Thé fruité au raisin'
    },
    { 
        id: 'prd-022', 
        name: 'Americano', 
        price: '1000f', 
        image: 'Pictures/americano.jpeg',
        category: 'coffee',
        description: 'Café américain classique'
    },
    { 
        id: 'prd-023', 
        name: 'Jus de citron au miel', 
        price: '700f', 
        image: 'Pictures/jus de citron au miel.jpeg',
        category: 'juice',
        description: 'Jus de citron frais au miel'
    },
    { 
        id: 'prd-024', 
        name: 'Latte', 
        price: '1500f', 
        image: 'Pictures/Latte.jpeg',
        category: 'coffee',
        description: 'Café latte crémeux'
    },
    { 
        id: 'prd-025', 
        name: 'Latte aux noisettes', 
        price: '1700f', 
        image: 'Pictures/latte aux noisettes.jpeg',
        category: 'coffee',
        description: 'Latte parfumé aux noisettes'
    },
    { 
        id: 'prd-026', 
        name: 'Latte menthe', 
        price: '1700f', 
        image: 'Pictures/latte menthe.jpeg',
        category: 'coffee',
        description: 'Latte rafraîchissant a la menthe'
    },
    { 
        id: 'prd-027', 
        name: 'Latte vanille', 
        price: '1700f', 
        image: 'Pictures/latte vanille.jpeg',
        category: 'coffee',
        description: 'Latte doux a la vanille'
    },
    { 
        id: 'prd-028', 
        name: 'Espresso', 
        price: '1500f', 
        image: 'Pictures/espresso.jpeg',
        category: 'coffee',
        description: 'Espresso intense'
    },
    { 
        id: 'prd-029', 
        name: 'Pilon 1', 
        price: '800f', 
        image: 'Pictures/pilon-1.jpg',
        category: 'specialty',
        description: 'Notre spécialité signature'
    },
    { 
        id: 'prd-030', 
        name: 'Pilon 2', 
        price: '1500f', 
        image: 'Pictures/pilon-2.jpg',
        category: 'specialty',
        description: 'Notre spécialité premium'
    },
];

export const products = rawProducts.map(product => {
    const match = product.price.match(/\d+/); // extrait le premier nombre
    const numericPrice = match ? parseFloat(match[0]) : 0;

    return {
        ...product,
        numericPrice,
        displayPrice: product.price
    };
});
