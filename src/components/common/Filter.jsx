import React from 'react';
import { Form, Select, Input, Button, Row, Col } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';

const { Option } = Select;

const Filter = ({ 
  categories = [], 
  onFilterChange, 
  onReset 
}) => {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    console.log('筛选条件:', values);
    if (onFilterChange) {
      onFilterChange(values);
    }
  };

  const handleReset = () => {
    form.resetFields();
    if (onReset) {
      onReset();
    }
  };

  return (
    <div style={{ 
      backgroundColor: '#f5f5f5', 
      padding: '16px', 
      borderRadius: '8px',
      marginBottom: '16px'
    }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
      >
        <Row gutter={16}>
          {/* 商品分类筛选 */}
          <Col xs={24} sm={12} md={8} lg={6}>
            <Form.Item name="category" label="商品分类">
              <Select placeholder="选择分类" allowClear>
                {categories.map(category => (
                  <Option key={category.id} value={category.id}>
                    {category.name}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>

          {/* 关键词搜索 */}
          <Col xs={24} sm={12} md={8} lg={6}>
            <Form.Item name="keyword" label="关键词搜索">
              <Input 
                placeholder="输入商品名称" 
                prefix={<SearchOutlined />}
              />
            </Form.Item>
          </Col>

          {/* 价格区间 */}
          <Col xs={24} sm={12} md={8} lg={6}>
            <Form.Item name="priceRange" label="价格区间">
              <Select placeholder="选择价格区间" allowClear>
                <Option value="0-50">0-50元</Option>
                <Option value="50-100">50-100元</Option>
                <Option value="100-200">100-200元</Option>
                <Option value="200-500">200-500元</Option>
                <Option value="500-1000">500-1000元</Option>
                <Option value="1000-2000">1000-2000元</Option>
                <Option value="2000-5000">2000-5000元</Option>
                <Option value="5000-10000">5000-10000元</Option>
                <Option value="10000-999999">10000元以上</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* 操作按钮 */}
          <Col xs={24} sm={12} md={8} lg={6}>
            <Form.Item label=" ">
              <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
                搜索
              </Button>
              <Button 
                onClick={handleReset} 
                style={{ marginLeft: 8 }}
                icon={<ReloadOutlined />}
              >
                重置
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default Filter;