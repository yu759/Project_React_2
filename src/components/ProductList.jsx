import React from 'react';
import ProductCard from './ProductCard';

function ProductList({products}){
    return(
        <div className="product-grid-container">
            {/*使用JS Array map渲染列表 */}
            {products.map(product=>(
                <ProductCard key={product.id} product={product}/>
            ))}
        </div>
    );
}
export default ProductList;