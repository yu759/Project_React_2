import React,{useMemo} from 'react';
function FilterControls({filters,setFilters,products}){
    //提取所有不重复的类别，用于下拉菜单
    const categories=useMemo(()=>{
        const uniqueCategories=new Set(products.map(p=>p.category));
        return ['所有',...Array.from(uniqueCategories)];
    },[products]);
    const handleFilterChange=(e)=>{
        setFilters(prev=>({
            ...prev,
            category:e.target.value,
        }));
    };
    const handleSortChange=(e)=>{
        setFilters(prev=>({
            ...prev,
            sortBy:e.target.value,
        }));
    };

    return(
        <div className="controls-flex-container">
            <div>
                <label>按类别过滤：</label>
                <select value={filters.category} onChange={handleFilterChange}>
                    {categories.map(cat=>(
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            <div>
                <label>排序方式：</label>
                <select value={filters.sortBy} onChange={handleSortChange}>
                    <option value="name">名称</option>
                    <option value="price">价格</option>
                </select>
            </div>
        </div>
    );
}
export default FilterControls;