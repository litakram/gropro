const translations: Record<string, Record<string, string>> = {
  en: {
    // Header
    'app.title': 'GROPRO',
    'app.subtitle': 'B2B Wholesale Orders',
    'header.search': 'Search products...',
    'header.admin': 'Admin',
    'header.cart': 'Cart',

    // Categories
    'category.all': 'All',
    'category.beverages': 'Beverages',
    'category.dairy': 'Dairy',
    'category.snacks': 'Snacks',
    'category.canned': 'Canned',
    'category.cleaning': 'Cleaning',
    'category.grains': 'Grains',
    'category.oils': 'Oils',
    'category.frozen': 'Frozen',
    'category.bakery': 'Bakery',
    'category.condiments': 'Condiments',

    // Product
    'product.addToCart': 'Add to Cart',
    'product.inCart': 'In Cart',
    'product.unit': 'Unit',
    'product.noResults': 'No products found',

    // Cart
    'cart.title': 'Your Cart',
    'cart.empty': 'Your cart is empty',
    'cart.emptyMessage': 'Browse our products and add items to your cart.',
    'cart.total': 'Total',
    'cart.clearCart': 'Clear Cart',
    'cart.confirmWhatsApp': 'Confirm Order via WhatsApp',
    'cart.items': 'items',
    'cart.remove': 'Remove',

    // Admin
    'admin.title': 'Admin Dashboard',
    'admin.login': 'Admin Login',
    'admin.pinPlaceholder': 'Enter PIN',
    'admin.loginButton': 'Login',
    'admin.logout': 'Logout',
    'admin.wrongPin': 'Incorrect PIN. Try again.',
    'admin.locked': 'Too many attempts. Locked out.',
    'admin.backToStore': 'Back to Store',
    'admin.products': 'Products',
    'admin.promotions': 'Promotions',

    // Admin Product Form
    'admin.addProduct': 'Add Product',
    'admin.editProduct': 'Edit Product',
    'admin.deleteProduct': 'Delete Product',
    'admin.productName': 'Name (English)',
    'admin.productNameAr': 'Name (Arabic)',
    'admin.productNameFr': 'Name (French)',
    'admin.productBrand': 'Brand',
    'admin.productCategory': 'Category',
    'admin.productPrice': 'Price (MAD)',
    'admin.productUnit': 'Unit Size',
    'admin.productImage': 'Image URL',
    'admin.productDescription': 'Description',
    'admin.save': 'Save',
    'admin.cancel': 'Cancel',
    'admin.confirmDelete': 'Are you sure you want to delete this?',
    'admin.camera': 'Take Photo',

    // Admin Promotion Form
    'admin.addPromotion': 'Add Promotion',
    'admin.editPromotion': 'Edit Promotion',
    'admin.deletePromotion': 'Delete Promotion',
    'admin.promoTitle': 'Title',
    'admin.promoSubtitle': 'Subtitle',
    'admin.promoTag': 'Tag',
    'admin.promoImage': 'Image URL',
    'admin.promoTheme': 'Color Theme',

    // Themes
    'theme.blueOcean': 'Blue Ocean',
    'theme.sunsetOrange': 'Sunset Orange',
    'theme.forestGreen': 'Forest Green',
    'theme.berryPurple': 'Berry Purple',
    'theme.midnight': 'Midnight',

    // Misc
    'currency': 'MAD',
    'whatsapp.orderTitle': 'New Order - GROPRO',
  },
  ar: {
    // Header
    'app.title': 'جرو برو',
    'app.subtitle': 'طلبات الجملة',
    'header.search': 'ابحث عن منتجات...',
    'header.admin': 'الإدارة',
    'header.cart': 'السلة',

    // Categories
    'category.all': 'الكل',
    'category.beverages': 'مشروبات',
    'category.dairy': 'ألبان',
    'category.snacks': 'وجبات خفيفة',
    'category.canned': 'معلبات',
    'category.cleaning': 'تنظيف',
    'category.grains': 'حبوب',
    'category.oils': 'زيوت',
    'category.frozen': 'مجمدات',
    'category.bakery': 'مخبوزات',
    'category.condiments': 'توابل',

    // Product
    'product.addToCart': 'أضف للسلة',
    'product.inCart': 'في السلة',
    'product.unit': 'الوحدة',
    'product.noResults': 'لا توجد منتجات',

    // Cart
    'cart.title': 'سلتك',
    'cart.empty': 'سلتك فارغة',
    'cart.emptyMessage': 'تصفح منتجاتنا وأضف عناصر إلى سلتك.',
    'cart.total': 'المجموع',
    'cart.clearCart': 'إفراغ السلة',
    'cart.confirmWhatsApp': 'تأكيد الطلب عبر واتساب',
    'cart.items': 'عناصر',
    'cart.remove': 'إزالة',

    // Admin
    'admin.title': 'لوحة التحكم',
    'admin.login': 'دخول الإدارة',
    'admin.pinPlaceholder': 'أدخل رمز PIN',
    'admin.loginButton': 'دخول',
    'admin.logout': 'خروج',
    'admin.wrongPin': 'رمز PIN غير صحيح. حاول مرة أخرى.',
    'admin.locked': 'محاولات كثيرة. تم القفل.',
    'admin.backToStore': 'العودة للمتجر',
    'admin.products': 'المنتجات',
    'admin.promotions': 'العروض',

    // Admin Product Form
    'admin.addProduct': 'إضافة منتج',
    'admin.editProduct': 'تعديل منتج',
    'admin.deleteProduct': 'حذف منتج',
    'admin.productName': 'الاسم (إنجليزي)',
    'admin.productNameAr': 'الاسم (عربي)',
    'admin.productNameFr': 'الاسم (فرنسي)',
    'admin.productBrand': 'العلامة التجارية',
    'admin.productCategory': 'الفئة',
    'admin.productPrice': 'السعر (درهم)',
    'admin.productUnit': 'حجم الوحدة',
    'admin.productImage': 'رابط الصورة',
    'admin.productDescription': 'الوصف',
    'admin.save': 'حفظ',
    'admin.cancel': 'إلغاء',
    'admin.confirmDelete': 'هل أنت متأكد من الحذف؟',
    'admin.camera': 'التقاط صورة',

    // Admin Promotion Form
    'admin.addPromotion': 'إضافة عرض',
    'admin.editPromotion': 'تعديل عرض',
    'admin.deletePromotion': 'حذف عرض',
    'admin.promoTitle': 'العنوان',
    'admin.promoSubtitle': 'العنوان الفرعي',
    'admin.promoTag': 'الوسم',
    'admin.promoImage': 'رابط الصورة',
    'admin.promoTheme': 'نمط اللون',

    // Themes
    'theme.blueOcean': 'أزرق محيطي',
    'theme.sunsetOrange': 'برتقالي غروب',
    'theme.forestGreen': 'أخضر غابة',
    'theme.berryPurple': 'بنفسجي توت',
    'theme.midnight': 'منتصف الليل',

    // Misc
    'currency': 'درهم',
    'whatsapp.orderTitle': 'طلب جديد - جرو برو',
  },
  fr: {
    // Header
    'app.title': 'GROPRO',
    'app.subtitle': 'Commandes en gros B2B',
    'header.search': 'Rechercher des produits...',
    'header.admin': 'Admin',
    'header.cart': 'Panier',

    // Categories
    'category.all': 'Tout',
    'category.beverages': 'Boissons',
    'category.dairy': 'Produits laitiers',
    'category.snacks': 'Snacks',
    'category.canned': 'Conserves',
    'category.cleaning': 'Nettoyage',
    'category.grains': 'Céréales',
    'category.oils': 'Huiles',
    'category.frozen': 'Surgelés',
    'category.bakery': 'Boulangerie',
    'category.condiments': 'Condiments',

    // Product
    'product.addToCart': 'Ajouter au panier',
    'product.inCart': 'Dans le panier',
    'product.unit': 'Unité',
    'product.noResults': 'Aucun produit trouvé',

    // Cart
    'cart.title': 'Votre panier',
    'cart.empty': 'Votre panier est vide',
    'cart.emptyMessage': 'Parcourez nos produits et ajoutez des articles.',
    'cart.total': 'Total',
    'cart.clearCart': 'Vider le panier',
    'cart.confirmWhatsApp': 'Confirmer la commande via WhatsApp',
    'cart.items': 'articles',
    'cart.remove': 'Retirer',

    // Admin
    'admin.title': 'Tableau de bord',
    'admin.login': 'Connexion Admin',
    'admin.pinPlaceholder': 'Entrez le PIN',
    'admin.loginButton': 'Connexion',
    'admin.logout': 'Déconnexion',
    'admin.wrongPin': 'PIN incorrect. Réessayez.',
    'admin.locked': 'Trop de tentatives. Verrouillé.',
    'admin.backToStore': 'Retour au magasin',
    'admin.products': 'Produits',
    'admin.promotions': 'Promotions',

    // Admin Product Form
    'admin.addProduct': 'Ajouter un produit',
    'admin.editProduct': 'Modifier le produit',
    'admin.deleteProduct': 'Supprimer le produit',
    'admin.productName': 'Nom (Anglais)',
    'admin.productNameAr': 'Nom (Arabe)',
    'admin.productNameFr': 'Nom (Français)',
    'admin.productBrand': 'Marque',
    'admin.productCategory': 'Catégorie',
    'admin.productPrice': 'Prix (MAD)',
    'admin.productUnit': 'Taille de l\'unité',
    'admin.productImage': 'URL de l\'image',
    'admin.productDescription': 'Description',
    'admin.save': 'Enregistrer',
    'admin.cancel': 'Annuler',
    'admin.confirmDelete': 'Êtes-vous sûr de vouloir supprimer ?',
    'admin.camera': 'Prendre une photo',

    // Admin Promotion Form
    'admin.addPromotion': 'Ajouter une promotion',
    'admin.editPromotion': 'Modifier la promotion',
    'admin.deletePromotion': 'Supprimer la promotion',
    'admin.promoTitle': 'Titre',
    'admin.promoSubtitle': 'Sous-titre',
    'admin.promoTag': 'Tag',
    'admin.promoImage': 'URL de l\'image',
    'admin.promoTheme': 'Thème de couleur',

    // Themes
    'theme.blueOcean': 'Océan bleu',
    'theme.sunsetOrange': 'Orange coucher',
    'theme.forestGreen': 'Vert forêt',
    'theme.berryPurple': 'Violet baie',
    'theme.midnight': 'Minuit',

    // Misc
    'currency': 'MAD',
    'whatsapp.orderTitle': 'Nouvelle commande - GROPRO',
  },
}

export default translations
