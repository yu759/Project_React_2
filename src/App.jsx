import React,{ useState,useMemo} from 'react';
import ProductList from './components/ProductList';
import FilterControls from './components/FilterControls';
import './index.css';

//模拟产品数据（使用JS对象数组）
const INiTIAL_PRODUCTS=[
  {id:1,name:'机械键盘',category:'电子产品',price:599.99},
  {id:2,name:'智能手表',category:'电子产品',price:12299.00},
  {id:3,name:'咖啡豆',category:'食品',price:89.40},
  {id:4,name:'瑜伽垫',category:'运动器械',price:39.80},
  {id:5,name:'运动T恤',category:'服装',price:39.90},
];

function APP(){
  const [products]=useState(INiTIAL_PRODUCTS);
  const[filters,setFilters]=useState({
    category:'所有',
    sortBy:'name',
  });
  const filteredAndSortedProducts=useMemo(()=>{
    let result=[...products];
    //1.过滤（使用JS AArray filter）
    if(filters.category!=='所有'){
      result=result.filter(p=>p.category===filters.category);
    }
    //2.排序（使用JS Array sort）
    result.sort((a,b)=>{
      if(filters.sortBy==='price'){
        return a.price-b.price;//按价格升序
      }
      //默认按名称字母排序
      return a.name.localeCompare(b.name);
    });
    return result;
  },[products,filters]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>产品筛选展示(Vite+React)</h1>
      </header>
      {/*控制组件，负责更新filters状态 */}
      <FilterControls
        filters={filters}
        setFilters={setFilters}
        products={INiTIAL_PRODUCTS}
      />
      {/*列表组件，展示计算后的结果*/}
      <ProductList products={filteredAndSortedProducts}/>

      <div className="stats">
        当前显示{filteredAndSortedProducts.length}个产品
      </div>
    </div>
  );
}

export default APP;