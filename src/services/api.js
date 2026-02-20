const BASE_URL = "https://panel.sanz.pe/items";

async function fetchAPI(endpoint) {
    const res = await fetch(`${BASE_URL}/${endpoint}`);
    const data = await res.json();
    return data.data;
}

//post?limit=100&sort=-date_created
export function getPosts() {
    return fetchAPI("post?limit=100&sort=-date_created");
}

//post/{id}
export function getPostById(id) {
    return fetchAPI(`post/${id}`);
}

//post_category?limit=10&sort=-date_created
export function getPostCategories() {
    return fetchAPI("post_category?limit=10&sort=-date_created");
}


//post_post_tag
export function getTagsByPost(postId) {
    return fetchAPI(
        `post_post_tag?fields[]=post_tag_post_tag_id.*&filter[_and][0][post_post_id]=${postId}`
    );
}

//post_post_category
export function getCategoryByPost(postId) {
    return fetchAPI(
        `post_post_category?fields[]=post_category_post_category_id.*&filter[_and][0][post_post_id]=${postId}`
    );
}

//store_product?limit=10&sort=-date_created
export function getProducts() {
    return fetchAPI("store_product?limit=10&sort=-date_created");
}

//detalle producto
export function getProductById(id) {
    return fetchAPI(`store_product/${id}`);
}


//categorias de productos
export function getProductCategories() {
    return fetchAPI("store_product_category?limit=10&sort=-date_created");
}

//categorias por producto
export function getCategoryByProduct(productId) {
    return fetchAPI(
        `store_product_store_product_category?fields[]=store_product_category_store_product_category_id.*&filter[_and][0][store_product_store_product_id]=${productId}`
    );
}

//marcas
export function getBrands() {
    return fetchAPI("store_product_brand?limit=10&sort=-date_created");
}

//Detalle de marca

export function getBrandById(id) {
    return fetchAPI(`store_product_brand/${id}`);
}