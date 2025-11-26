import React from 'react';
import { Pagination as AntPagination } from 'antd';

const Pagination = ({ 
  current = 1, 
  pageSize = 12, 
  total = 0, 
  onChange, 
  onShowSizeChange 
}) => {
  return (
    <div style={{ 
      marginTop: '24px', 
      display: 'flex', 
      justifyContent: 'center' 
    }}>
      <AntPagination
        current={current}
        pageSize={pageSize}
        total={total}
        showSizeChanger
        showQuickJumper
        showTotal={(total, range) => 
          `第 ${range[0]}-${range[1]} 条，共 ${total} 条`
        }
        onChange={onChange}
        onShowSizeChange={onShowSizeChange}
      />
    </div>
  );
};

export default Pagination;