const DATABASE_PATH = "./database/";

async function loadDatabase(file) {
    try {
        const response = await fetch(DATABASE_PATH + file);

        if (!response.ok) {
            throw new Error(`Ошибка загрузки ${file}`);
        }

        return await response.json();

    } catch (error) {
        console.error("Ошибка базы данных:", error);
        return [];
    }
}

export const Database = {

    // Получить все товары
    async getProducts() {
        return await loadDatabase("products.json");
    },

    // Получить все категории
    async getCategories() {
        return await loadDatabase("categories.json");
    },

    // Получить магазины
    async getStores() {
        return await loadDatabase("stores.json");
    },

    // Получить акции
    async getPromotions() {
        return await loadDatabase("promotions.json");
    },

    // Найти товар по ID
    async getProductById(id) {
        const products = await this.getProducts();

        return products.find(product => product.id === id) || null;
    },

    // Поиск товаров
    async searchProducts(query) {
        const products = await this.getProducts();

        const search = String(query || "")
            .trim()
            .toLowerCase();

        if (!search) return products;

        return products.filter(product => {
            const name = product.name?.toLowerCase() || "";
            const brand = product.brand?.toLowerCase() || "";
            const barcode = String(product.barcode || "");

            return (
                name.includes(search) ||
                brand.includes(search) ||
                barcode.includes(search)
            );
        });
    },

    // Фильтр по категории
    async getProductsByCategory(category) {
        const products = await this.getProducts();

        return products.filter(product =>
            product.category === category
        );
    },

    // Фильтр по бренду
    async getProductsByBrand(brand) {
        const products = await this.getProducts();

        return products.filter(product =>
            product.brand?.toLowerCase() === brand.toLowerCase()
        );
    },

    // Только товары со скидкой
    async getDiscountedProducts() {
        const products = await this.getProducts();

        return products.filter(product =>
            Number(product.discount) > 0
        );
    },

    // Получить бренды
    async getBrands() {
        const products = await this.getProducts();

        return [...new Set(
            products
                .map(product => product.brand)
                .filter(Boolean)
        )].sort();
    },

    // Получить количество товаров
    async getProductsCount() {
        const products = await this.getProducts();

        return products.length;
    },

    // Проверка штрихкода
    async searchByBarcode(barcode) {
        const products = await this.getProducts();

        return products.find(product =>
            String(product.barcode) === String(barcode)
        ) || null;
    }

};
