import React from 'react';

function ProductCard({product}){
    return(
        <div className="product-card">
            <h3 className="card-title">{product.name} </h3>
            <p className="card-category">分类：{product.category}</p>
            <p className="card-price">¥{product.price.toFixed(2)}</p>
            <button className="card-button">查看详情</button>
        </div>
    );
}
export default ProductCard;